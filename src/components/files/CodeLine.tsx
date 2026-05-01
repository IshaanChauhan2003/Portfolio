import React from 'react';

interface CodeLineProps {
  lineNumber: number;
  children: React.ReactNode;
  className?: string;
}

export const CodeLine: React.FC<CodeLineProps> = ({ lineNumber, children, className = '' }) => {
  return (
    <div className={`flex hover:bg-[#2a2d2e] ${className}`}>
      <span className="line-number text-right select-none text-[#858585] text-sm min-w-[50px] pr-4">{lineNumber}</span>
      <span className="flex-1 pl-4 whitespace-pre text-sm">{children}</span>
    </div>
  );
};

export default CodeLine;
