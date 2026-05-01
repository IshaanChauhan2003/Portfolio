export interface FileNode {
  name: string;
  type: 'file' | 'folder';
  path: string;
  children?: FileNode[];
  isOpen?: boolean;
  language?: string;
  icon?: string;
}

export interface OpenFile {
  path: string;
  name: string;
  content: React.ReactNode;
  isActive: boolean;
  language?: string;
}

export interface TerminalCommand {
  command: string;
  output: string | React.ReactNode;
  timestamp: Date;
}

export interface Project {
  name: string;
  description: string;
  link: string;
  technologies: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type FileLanguage = 
  | 'typescript'
  | 'tsx'
  | 'json'
  | 'markdown'
  | 'javascript'
  | 'css'
  | 'html'
  | 'plaintext';
