import { useCallback, memo } from 'react';
import { X } from 'lucide-react';
import type { OpenFile } from '@/types';
import FileIcon from '@/components/FileIcon';

interface TabBarProps {
  openFiles: OpenFile[];
  onTabClick: (path: string) => void;
  onTabClose: (path: string) => void;
}

const TabBar = memo(({ openFiles, onTabClick, onTabClose }: TabBarProps) => {
  if (openFiles.length === 0) return null;

  return (
    <div className="flex bg-[#2d2d2d] overflow-x-auto">
      {openFiles.map((file) => (
        <div
          key={file.path}
          className={`tab-item flex items-center gap-2 px-3 py-2 min-w-[120px] max-w-[200px] cursor-pointer group transition-colors ${
            file.isActive ? 'active' : 'hover:bg-[#2a2d2e]'
          }`}
          onClick={useCallback(() => onTabClick(file.path), [file.path, onTabClick])}
        >
          <FileIcon 
            icon={file.language === 'tsx' ? 'react' : 'code'}
            size={14}
          />
          <span className={`text-sm truncate flex-1 ${file.isActive ? 'text-white' : 'text-gray-400'}`}>
            {file.name}
          </span>
          <button
            className={`opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-[#3e3e3e] transition-all ${
              file.isActive ? 'opacity-100' : ''
            }`}
            onClick={useCallback((e: React.MouseEvent) => {
              e.stopPropagation();
              onTabClose(file.path);
            }, [file.path, onTabClose])}
          >
            <X size={12} className="text-gray-400 hover:text-white" />
          </button>
        </div>
      ))}
    </div>
  );
});

TabBar.displayName = 'TabBar';
export { TabBar };
export default TabBar;
