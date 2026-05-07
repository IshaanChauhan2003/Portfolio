import { memo } from 'react';
import { 
  Folder, 
  FolderOpen, 
  FolderRoot, 
  FileCode, 
  FileJson, 
  FileType, 
  FileText,
  File,
  Braces,
  Terminal
} from 'lucide-react';

interface FileIconProps {
  icon?: string;
  isOpen?: boolean;
  size?: number;
  className?: string;
}

const FileIcon = memo(({ 
  icon = 'file', 
  isOpen = false, 
  size = 16,
  className = ''
}: FileIconProps) => {
  const iconProps = { size, className };

  switch (icon) {
    case 'folder-root':
      return <FolderRoot {...iconProps} className={`${className} text-blue-400`} />;
    case 'folder':
      return isOpen 
        ? <FolderOpen {...iconProps} className={`${className} text-blue-300`} />
        : <Folder {...iconProps} className={`${className} text-blue-300`} />;
    case 'react':
      return <FileCode {...iconProps} className={`${className} text-cyan-400`} />;
    case 'typescript':
      return <FileCode {...iconProps} className={`${className} text-blue-500`} />;
    case 'javascript':
      return <FileCode {...iconProps} className={`${className} text-yellow-400`} />;
    case 'json':
      return <FileJson {...iconProps} className={`${className} text-yellow-500`} />;
    case 'css':
      return <FileType {...iconProps} className={`${className} text-blue-400`} />;
    case 'html':
      return <FileType {...iconProps} className={`${className} text-orange-400`} />;
    case 'markdown':
      return <FileText {...iconProps} className={`${className} text-blue-300`} />;
    case 'terminal':
      return <Terminal {...iconProps} className={`${className} text-green-400`} />;
    case 'code':
      return <Braces {...iconProps} className={`${className} text-purple-400`} />;
    default:
      return <File {...iconProps} className={`${className} text-gray-400`} />;
  }
});

FileIcon.displayName = 'FileIcon';
export { FileIcon };
export default FileIcon;
