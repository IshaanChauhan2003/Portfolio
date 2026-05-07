import { useCallback, useMemo, memo } from 'react';
import type { OpenFile } from '@/types';
import TabBar from './TabBar';

interface EditorProps {
  openFiles: OpenFile[];
  onTabClick: (path: string) => void;
  onTabClose: (path: string) => void;
}

const Editor = memo(({ openFiles, onTabClick, onTabClose }: EditorProps) => {
  const activeFile = useMemo(() => openFiles.find(f => f.isActive), [openFiles]);

  return (
    <div className="flex flex-col h-full bg-[#1e1e1e]">
      {/* Tab Bar */}
      <TabBar 
        openFiles={openFiles} 
        onTabClick={onTabClick} 
        onTabClose={onTabClose} 
      />

      {/* Editor Content */}
      <div className="flex-1 overflow-hidden">
        {activeFile ? (
          <div className="h-full fade-in">
            {activeFile.content}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-gray-500">
            <div className="text-6xl mb-4 opacity-20">
              {'</>'}
            </div>
            <p className="text-lg">Select a file to view its contents</p>
            <p className="text-sm mt-2 opacity-60">
              Use the file explorer on the left or type commands in the terminal
            </p>
            <div className="mt-8 flex gap-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                <span>Show All Commands</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                <span>View Projects</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-purple-500"></span>
                <span>Open About</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Status Bar */}
      <div className="h-6 bg-[#007acc] flex items-center px-2 text-white text-xs">
        <div className="flex items-center gap-4">
          {activeFile ? (
            <>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-white"></span>
                {activeFile.language?.toUpperCase() || 'TXT'}
              </span>
              <span>{activeFile.name}</span>
              <span className="opacity-75">UTF-8</span>
            </>
          ) : (
            <span>Ready</span>
          )}
        </div>
        <div className="flex-1"></div>
        <div className="flex items-center gap-4">
          <span>Ln {activeFile ? '1' : '0'}, Col {activeFile ? '1' : '0'}</span>
          <span>Spaces: 2</span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-400"></span>
            Prettier
          </span>
        </div>
      </div>
    </div>
  );
});

Editor.displayName = 'Editor';

export { Editor };
export default Editor;
