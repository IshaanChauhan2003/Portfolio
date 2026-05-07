import { useState, useCallback, useEffect, type ReactNode } from 'react';
import { Monitor } from 'lucide-react';
import type { FileNode, OpenFile } from '@/types';
import { fileStructure, getFileByPath } from '@/data/fileStructure';
import { profile } from '@/data/resume';
import Sidebar from '@/components/sidebar/Sidebar';
import Editor from '@/components/editor/Editor';
import PortfolioWebsite from '@/components/portfolio/PortfolioWebsite';
import {
  IndexFile,
  CommandsFile,
  IshaanChauhanFile,
  ResumeFile,
  ProjectsFile,
  DetailsFile,
  ContactFormFile,
  ChessGameFile,
  DinoGameFile,
  BounceGameFile,
  AimGameFile
} from '@/components/files';

type ViewMode = 'editor' | 'website';

function App() {
  const [openFiles, setOpenFiles] = useState<OpenFile[]>([]);
  const [activeFilePath, setActiveFilePath] = useState<string | undefined>();
  const [folderStructure, setFolderStructure] = useState<FileNode[]>(fileStructure);
  const [viewMode, setViewMode] = useState<ViewMode>('editor');

  // Get file content based on path
  const getFileContent = (path: string): ReactNode => {
    switch (path) {
      case '/portfolio/home/Index.tsx':
        return <IndexFile onCommand={handleCommand} />;
      case '/portfolio/help/Commands.tsx':
        return <CommandsFile onCommandClick={handleCommand} />;
      case '/portfolio/about-me/IshaanChauhan.tsx':
        return <IshaanChauhanFile />;
      case '/portfolio/about-me/Resume.tsx':
        return <ResumeFile />;
      case '/portfolio/about-me/Projects.tsx':
        return <ProjectsFile />;
      case '/portfolio/contact-me/Details.tsx':
        return <DetailsFile />;
      case '/portfolio/contact-me/ContactForm.tsx':
        return <ContactFormFile />;
      case '/portfolio/games/Chess.tsx':
        return <ChessGameFile />;
      case '/portfolio/games/Dinosaur.tsx':
        return <DinoGameFile />;
      case '/portfolio/games/Bounce.tsx':
        return <BounceGameFile />;
      case '/portfolio/games/AimTrainer.tsx':
        return <AimGameFile />;
      default:
        return <div className="p-4 text-gray-400">File not found: {path}</div>;
    }
  };

  // Handle file click from sidebar
  const handleFileClick = useCallback((file: FileNode) => {
    setOpenFiles(prev => {
      const existingFile = prev.find(f => f.path === file.path);
      
      if (existingFile) {
        // File already open, just activate it
        return prev.map(f => ({
          ...f,
          isActive: f.path === file.path
        }));
      } else {
        // Open new file
        return [
          ...prev.map(f => ({ ...f, isActive: false })),
          {
            path: file.path,
            name: file.name,
            content: getFileContent(file.path),
            isActive: true,
            language: file.language
          }
        ];
      }
    });
    setActiveFilePath(file.path);
  }, []);

  // Handle tab click
  const handleTabClick = useCallback((path: string) => {
    setOpenFiles(prev =>
      prev.map(f => ({
        ...f,
        isActive: f.path === path
      }))
    );
    setActiveFilePath(path);
  }, []);

  // Handle tab close
  const handleTabClose = useCallback((path: string) => {
    setOpenFiles(prev => {
      const fileIndex = prev.findIndex(f => f.path === path);
      const newFiles = prev.filter(f => f.path !== path);
      
      // If we closed the active file, activate another one
      if (prev[fileIndex]?.isActive && newFiles.length > 0) {
        const newActiveIndex = Math.min(fileIndex, newFiles.length - 1);
        newFiles[newActiveIndex].isActive = true;
        setActiveFilePath(newFiles[newActiveIndex].path);
      } else if (newFiles.length === 0) {
        setActiveFilePath(undefined);
      }
      
      return newFiles;
    });
  }, []);

  // Handle folder toggle
  const handleToggleFolder = useCallback((path: string) => {
    setFolderStructure(prev => {
      const toggleNode = (nodes: FileNode[]): FileNode[] => {
        return nodes.map(node => {
          if (node.path === path) {
            return { ...node, isOpen: !node.isOpen };
          }
          if (node.children) {
            return { ...node, children: toggleNode(node.children) };
          }
          return node;
        });
      };
      return toggleNode(prev);
    });
  }, []);

  // Handle commands from Index.tsx or Commands.tsx
  const handleCommand = useCallback((command: string) => {
    const cmd = command.toLowerCase().trim();

    if (cmd === 'switch.mode()') {
      setViewMode(prev => (prev === 'editor' ? 'website' : 'editor'));
      return;
    }

    if (cmd === 'mode.website()' || cmd === 'switch.website()') {
      setViewMode('website');
      return;
    }

    if (cmd === 'mode.editor()' || cmd === 'switch.editor()') {
      setViewMode('editor');
      return;
    }

    if (cmd === 'github.open()') {
      window.open(profile.github, '_blank', 'noopener,noreferrer');
      return;
    }

    if (cmd === 'linkedin.open()') {
      window.open(profile.linkedin, '_blank', 'noopener,noreferrer');
      return;
    }

    if (cmd === 'email.send()') {
      window.location.href = `mailto:${profile.email}`;
      return;
    }
    
    // Map commands to file paths
    const commandMap: { [key: string]: string } = {
      'view.commands --all': '/portfolio/help/Commands.tsx',
      'view.commands': '/portfolio/help/Commands.tsx',
      'help': '/portfolio/help/Commands.tsx',
      'open.about()': '/portfolio/about-me/IshaanChauhan.tsx',
      'view.ishaan()': '/portfolio/about-me/IshaanChauhan.tsx',
      'open.projects()': '/portfolio/about-me/Projects.tsx',
      'view.projects()': '/portfolio/about-me/Projects.tsx',
      'open.resume()': '/portfolio/about-me/Resume.tsx',
      'view.resume()': '/portfolio/about-me/Resume.tsx',
      'open.contact()': '/portfolio/contact-me/Details.tsx',
      'view.details()': '/portfolio/contact-me/Details.tsx',
      'view.form()': '/portfolio/contact-me/ContactForm.tsx',
      'open.home()': '/portfolio/home/Index.tsx',
      'play.chess()': '/portfolio/games/Chess.tsx',
      'play.dino()': '/portfolio/games/Dinosaur.tsx',
      'play.bounce()': '/portfolio/games/Bounce.tsx',
      'play.aim()': '/portfolio/games/AimTrainer.tsx',
      'clear': 'clear',
      'exit': 'exit'
    };

    const targetPath = commandMap[cmd];
    
    if (targetPath === 'clear') {
      // Clear all tabs and reopen Index
      setOpenFiles([]);
      setActiveFilePath(undefined);
      setTimeout(() => {
        const indexFile = getFileByPath('/portfolio/home/Index.tsx', folderStructure);
        if (indexFile) {
          handleFileClick(indexFile);
        }
      }, 100);
    } else if (targetPath === 'exit') {
      setOpenFiles([]);
      setActiveFilePath(undefined);
    } else if (targetPath) {
      const file = getFileByPath(targetPath, folderStructure);
      if (file) {
        handleFileClick(file);
      }
    }
  }, [folderStructure, handleFileClick]);

  // Open Index.tsx by default on mount
  useEffect(() => {
    const indexFile = getFileByPath('/portfolio/home/Index.tsx', folderStructure);
    if (indexFile && openFiles.length === 0) {
      handleFileClick(indexFile);
    }
  }, []);

  if (viewMode === 'website') {
    return <PortfolioWebsite onSwitchToEditor={() => setViewMode('editor')} />;
  }

  return (
    <div className="h-screen w-screen flex overflow-hidden bg-[#1e1e1e] text-gray-300">
      {/* Title Bar */}
      <div className="fixed top-0 left-0 right-0 h-8 bg-[#3c3c3c] flex items-center justify-between px-2 z-50">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <span className="w-3 h-3 rounded-full bg-[#ff5f56]"></span>
            <span className="w-3 h-3 rounded-full bg-[#ffbd2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#27c93f]"></span>
          </div>
          <span className="text-xs text-gray-400 ml-2">Ishaan Chauhan - Portfolio</span>
        </div>
        <div className="flex items-center gap-4 text-xs text-gray-400">
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Go</span>
          <span>Run</span>
          <span>Terminal</span>
          <span>Help</span>
        </div>
        <div className="flex w-32 justify-end">
          <button
            onClick={() => setViewMode('website')}
            className="inline-flex h-6 items-center gap-1 rounded border border-[#565656] px-2 text-xs text-gray-300 transition-colors hover:border-[#858585] hover:bg-[#4a4a4a]"
            title="Switch to normal portfolio website"
          >
            <Monitor size={13} />
            Website
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex w-full h-full pt-8">
        {/* Sidebar - 25% */}
        <div className="w-[25%] h-full">
          <Sidebar
            fileStructure={folderStructure}
            onFileClick={handleFileClick}
            activeFilePath={activeFilePath}
            onToggleFolder={handleToggleFolder}
          />
        </div>

        {/* Editor - 75% */}
        <div className="w-[75%] h-full">
          <Editor
            openFiles={openFiles}
            onTabClick={handleTabClick}
            onTabClose={handleTabClose}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
