# ArchiMind AI

**From project idea to architecture.**

ArchiMind AI is a local-first architecture design tool. Enter a project name (and optionally a short description) to generate a proposed architecture without uploading or granting access to any project files. An optional code-analysis mode accepts a ZIP for people who want to map an existing codebase.

## Look and feel

The interface uses a champagne-and-espresso palette with warm paper surfaces, espresso navigation, brass accents, and an optional espresso theme.

## What works

- Idea mode works from the project name and optional description alone. Configured Ollama/OpenAI can generate the proposal; otherwise a deterministic starter architecture is used. Every idea-mode component and connection is explicitly marked as inferred/proposed.
- Optional ZIP analysis enforces upload/file limits, rejects traversal and symlink entries, skips common generated/dependency directories, and never executes uploaded code.
- Static analysis detects source languages, selected frameworks, package declarations in `package.json`, `requirements.txt` and `pyproject.toml`, and source imports for Python, JavaScript/TypeScript, Java/Kotlin and C/C++.
- Architecture output is schema-validated. If Ollama or OpenAI is unavailable or returns invalid output, a deterministic architecture is generated from the scanned files. Static links and inferred component flows are labeled separately.
- React Flow supports node dragging, zoom, pan, minimap, fit view, node details, and component category filters.
- Code Explorer previews supported text files without executing them. Dependencies distinguish declared packages from resolved internal imports.
- Idea chat discusses the proposal and its assumptions. Code-analysis chat sends bounded metadata and a few short, relevant source excerpts after basic secret redaction. With no provider available, local responses explain the saved analysis.
- SQLite stores history and analysis metadata locally. Project archives are kept under `backend/data/projects` until deleted in the UI/API.
- The included sample project runs through the same ZIP upload and analysis endpoints as a user project.

## Requirements

- Python 3.10+
- Node.js 20.9+ and npm
- Optional: Ollama running locally with a model pulled, or an OpenAI API key

## Run locally

From the repository root, open two terminals.

### 1. Start the API

```powershell
py -3 -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r backend\requirements.txt
Copy-Item backend\.env.example backend\.env
python -m uvicorn app:app --app-dir backend --reload --host 127.0.0.1 --port 8000
```

The FastAPI docs are at <http://127.0.0.1:8000/docs>.

Set optional AI variables in the API process environment before starting it. These seed the provider settings on first run; values saved in the Settings page are then persisted locally. For example:

```powershell
$env:AI_PROVIDER = "ollama"
$env:OLLAMA_MODEL = "qwen2.5:7b"
```

For OpenAI, set `AI_PROVIDER=openai` and `OPENAI_API_KEY` in the backend environment. Secrets are not returned to the browser. The current Settings screen reports backend configuration as read-only; edit environment variables and restart the API to change it.

### 2. Start the web app

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open <http://127.0.0.1:3000>. Use **Try sample project** to run the included storefront project through the normal API workflow, or upload a ZIP from **New analysis**.

To run the API on another host, change `NEXT_PUBLIC_API_URL` in `.env.local` and set `CORS_ORIGINS` on the backend to the web app origin.

## API

- `GET /api/health` — service status
- `GET /api/settings` — safe provider configuration (never the API key)
- `GET /api/sample.zip` — generated sample project archive
- `POST /api/ideas` — create an architecture proposal from a project name and optional description
- `POST /api/projects/upload` — multipart ZIP upload and safe extraction
- `POST /api/projects/{id}/analyze` — scan and architecture generation
- `GET /api/projects` — saved analysis history
- `GET /api/projects/{id}` — project summary
- `GET /api/projects/{id}/architecture` — validated diagram graph
- `GET /api/projects/{id}/files` — project file index
- `GET /api/projects/{id}/files/content?path=...` — bounded text preview
- `GET /api/projects/{id}/dependencies` — declared packages and resolved internal imports
- `POST /api/projects/{id}/chat` — project-grounded question
- `DELETE /api/projects/{id}` — delete saved analysis and extracted files

## Analysis limits and evidence

This is static analysis. It does not build or execute the uploaded project, trace runtime data flows, audit vulnerabilities, resolve all language import forms, calculate a package lockfile dependency tree, or detect circular imports. Framework recognition and import resolution are intentionally bounded; unmatched imports may be external packages or unsupported internal syntax. AI-produced nodes and relationships are validated against the scan and their evidence is marked `inferred` where appropriate. The fallback is heuristic and labels guessed cross-layer flows as inferred.

Upload, extracted-size and file-count limits can be adjusted with `MAX_UPLOAD_MB`, `MAX_EXPANDED_MB` and `MAX_FILES`. The SQLite database and extracted projects live under `backend/data` by default; set `ARCHIMIND_DATA_DIR` to change that location.
