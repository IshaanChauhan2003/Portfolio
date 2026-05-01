import React from 'react';

interface CodeLineProps {
  lineNumber: number;
  children: React.ReactNode;
  className?: string;
}

const CodeLine: React.FC<CodeLineProps> = ({ lineNumber, children, className = '' }) => {
  return (
    <div className={`flex hover:bg-[#2a2d2e] ${className}`}>
      <span className="line-number text-right select-none">{lineNumber}</span>
      <span className="flex-1 pl-4 whitespace-pre">{children}</span>
    </div>
  );
};

export default CodeLine;
