import { useState, useCallback, memo } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';
import type { FileNode } from '@/types';
import FileIcon from '@/components/FileIcon';

interface FileExplorerProps {
  structure: FileNode[];
  onFileClick: (file: FileNode) => void;
  activeFilePath?: string;
  onToggleFolder: (path: string) => void;
}

interface TreeItemProps {
  node: FileNode;
  level: number;
  onFileClick: (file: FileNode) => void;
  activeFilePath?: string;
  onToggleFolder: (path: string) => void;
}

const TreeItem = memo(({ 
  node, 
  level, 
  onFileClick, 
  activeFilePath,
  onToggleFolder 
}: TreeItemProps) => {
  const [isExpanded, setIsExpanded] = useState(node.isOpen || false);
  const isActive = activeFilePath === node.path;
  const paddingLeft = level * 12 + 8;

  const handleClick = useCallback(() => {
    if (node.type === 'folder') {
      setIsExpanded(prev => !prev);
      onToggleFolder(node.path);
    } else {
      onFileClick(node);
    }
  }, [node, onToggleFolder, onFileClick]);

  const handleChevronClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsExpanded(prev => !prev);
    onToggleFolder(node.path);
  }, [node.path, onToggleFolder]);

  return (
    <div>
      <div
        className={`tree-item flex items-center gap-1 py-1 pr-2 text-sm transition-colors ${
          isActive ? 'active' : ''
        }`}
        style={{ paddingLeft: `${paddingLeft}px` }}
        onClick={handleClick}
      >
        {node.type === 'folder' && (
          <span 
            className="flex items-center justify-center w-4 h-4 text-gray-500 hover:text-gray-300"
            onClick={handleChevronClick}
          >
            {isExpanded ? (
              <ChevronDown size={14} />
            ) : (
              <ChevronRight size={14} />
            )}
          </span>
        )}
        {node.type === 'file' && <span className="w-4" />}
        
        <FileIcon 
          icon={node.icon} 
          isOpen={isExpanded}
          size={16}
        />
        
        <span className={`ml-1 ${isActive ? 'text-white' : 'text-gray-300'}`}>
          {node.name}
        </span>
      </div>
      
      {node.type === 'folder' && isExpanded && node.children && (
        <div>
          {node.children.map((child) => (
            <TreeItem
              key={child.path}
              node={child}
              level={level + 1}
              onFileClick={onFileClick}
              activeFilePath={activeFilePath}
              onToggleFolder={onToggleFolder}
            />
          ))}
        </div>
      )}
    </div>
  );
});

TreeItem.displayName = 'TreeItem';

const FileExplorer = memo(({
  structure, 
  onFileClick, 
  activeFilePath,
  onToggleFolder
}: FileExplorerProps) => {
  return (
    <div className="h-full overflow-auto">
      <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
        Explorer
      </div>
      <div className="pb-4">
        {structure.map((node) => (
          <TreeItem
            key={node.path}
            node={node}
            level={0}
            onFileClick={onFileClick}
            activeFilePath={activeFilePath}
            onToggleFolder={onToggleFolder}
          />
        ))}
      </div>
    </div>
  );
});

FileExplorer.displayName = 'FileExplorer';
export { FileExplorer };
export default FileExplorer;
