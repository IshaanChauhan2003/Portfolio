import { memo, type ReactNode } from 'react';

interface CodeLineProps {
  lineNumber: number;
  children: ReactNode;
  className?: string;
}

export const CodeLine = memo(({ lineNumber, children, className = '' }: CodeLineProps) => {
  return (
    <div className={`flex hover:bg-[#2a2d2e] ${className}`}>
      <span className="line-number text-right select-none text-[#858585] text-sm min-w-[50px] pr-4">{lineNumber}</span>
      <span className="flex-1 pl-4 whitespace-pre text-sm">{children}</span>
    </div>
  );
});

CodeLine.displayName = 'CodeLine';

export default CodeLine;
