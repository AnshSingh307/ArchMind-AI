const API = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const r = await fetch(`${API}${path}`, init);
  if (!r.ok) { let detail = `Request failed (${r.status})`; try { const j = await r.json(); detail = j.detail || detail; } catch {} throw new Error(detail); }
  return r.json();
}
export type Project = {id:string;name:string;created_at:string;status:string;kind?:'idea'|'code';idea_description?:string;file_count:number;languages:Record<string,number>;frameworks:string[];node_count:number;edge_count:number;dependency_count:number;summary:string;architecture?:Architecture;architecture_mode?:string};
export type ArchNode = {id:string;label:string;type:string;description:string;files:string[];confidence:number;evidence:string};
export type ArchEdge = {id:string;source:string;target:string;label:string;relationship:string;evidence:string};
export type Architecture = {project_name:string;summary:string;technologies:string[];nodes:ArchNode[];edges:ArchEdge[]};
export const api = {
  list:()=>request<Project[]>('/api/projects'),
  project:(id:string)=>request<Project>(`/api/projects/${id}`),
  upload:async(file:File)=>{const f=new FormData();f.append('file',file);return request<{id:string;name:string;file_count:number}>('/api/projects/upload',{method:'POST',body:f});},
  createIdea:(name:string,description:string)=>request<Project>('/api/ideas',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,description})}),
  analyze:(id:string)=>request<Project>(`/api/projects/${id}/analyze`,{method:'POST'}),
  architecture:(id:string)=>request<Architecture>(`/api/projects/${id}/architecture`),
  files:(id:string)=>request<{path:string;language:string;size:number;readable:boolean}[]>(`/api/projects/${id}/files`),
  content:(id:string,path:string)=>request<{content:string;path:string}>(`/api/projects/${id}/files/content?path=${encodeURIComponent(path)}`),
  dependencies:(id:string)=>request<{declared:{name:string;version:string;source:string;category:string}[];internal:{source_file:string;target_file:string;import:string;category:string}[]}>(`/api/projects/${id}/dependencies`),
  chat:(id:string,message:string)=>request<{answer:string;mode:string;references:string[]}>(`/api/projects/${id}/chat`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message})}),
  remove:(id:string)=>request<{deleted:boolean}>(`/api/projects/${id}`,{method:'DELETE'}),
  settings:()=>request<{provider:string;ollama_base_url:string;ollama_model:string;openai_model:string;openai_key_configured:boolean;active_model:string;max_upload_mb:number;max_files:number}>('/api/settings'),
  saveSettings:(settings:{provider:string;ollama_base_url:string;ollama_model:string;openai_model:string})=>request<any>('/api/settings',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(settings)}),
  sampleUrl:()=>`${API}/api/sample.zip`
};
