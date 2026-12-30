import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'ArchiMind AI · Architecture Design', description: 'Turn a project idea into a visual architecture.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
