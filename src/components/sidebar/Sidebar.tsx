import { memo } from 'react';
import { Files, Search, Settings, User, GitBranch, Puzzle } from 'lucide-react';
import FileExplorer from './FileExplorer';
import type { FileNode } from '@/types';

interface SidebarProps {
  fileStructure: FileNode[];
  onFileClick: (file: FileNode) => void;
  activeFilePath?: string;
  onToggleFolder: (path: string) => void;
}

const Sidebar = memo(({ 
  fileStructure, 
  onFileClick, 
  activeFilePath,
  onToggleFolder
}: SidebarProps) => {
  return (
    <div className="flex h-full">
      {/* Activity Bar - Leftmost narrow strip */}
      <div className="w-12 bg-[#333333] flex flex-col items-center py-2 gap-1">
        <button className="w-12 h-12 flex items-center justify-center text-white border-l-2 border-white bg-[#252526]">
          <Files size={24} />
        </button>
        <button className="w-12 h-12 flex items-center justify-center text-[#858585] hover:text-white transition-colors">
          <Search size={24} />
        </button>
        <button className="w-12 h-12 flex items-center justify-center text-[#858585] hover:text-white transition-colors">
          <GitBranch size={24} />
        </button>
        <button className="w-12 h-12 flex items-center justify-center text-[#858585] hover:text-white transition-colors">
          <Puzzle size={24} />
        </button>
        
        <div className="flex-1" />
        
        <button className="w-12 h-12 flex items-center justify-center text-[#858585] hover:text-white transition-colors">
          <User size={24} />
        </button>
        <button className="w-12 h-12 flex items-center justify-center text-[#858585] hover:text-white transition-colors">
          <Settings size={24} />
        </button>
      </div>

      {/* File Explorer Panel */}
      <div className="flex-1 bg-[#252526] border-r border-[#3e3e3e]">
        <FileExplorer 
          structure={fileStructure}
          onFileClick={onFileClick}
          activeFilePath={activeFilePath}
          onToggleFolder={onToggleFolder}
        />
      </div>
    </div>
  );
});

Sidebar.displayName = 'Sidebar';
export { Sidebar };
export default Sidebar;
