import { memo } from 'react';
import { CodeLine } from './CodeLine';

interface CommandsFileProps {
  onCommandClick?: (command: string) => void;
}

const CommandsFile = memo(({ onCommandClick }: CommandsFileProps) => {
  const lines = [
    { type: 'comment', content: '// Available Commands - Portfolio Navigation' },
    { type: 'comment', content: '// Click on any command or type it in the terminal' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '/* ==================== NAVIGATION COMMANDS ==================== */' },
    { type: 'blank', content: '' },
    { type: 'keyword', content: 'open.about()', suffix: '          // View personal information, education & skills' },
    { type: 'keyword', content: 'open.projects()', suffix: '       // View all projects with descriptions' },
    { type: 'keyword', content: 'open.resume()', suffix: '         // View and download resume' },
    { type: 'keyword', content: 'open.contact()', suffix: '        // View contact details and form' },
    { type: 'keyword', content: 'open.home()', suffix: '           // Return to home/index page' },
    { type: 'keyword', content: 'switch.mode()', suffix: '         // Toggle code editor and website UI' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '/* ==================== FILE COMMANDS ==================== */' },
    { type: 'blank', content: '' },
    { type: 'keyword', content: 'view.commands --all', suffix: '   // Show this commands list' },
    { type: 'keyword', content: 'view.ishaan()', suffix: '         // Open IshaanChauhan.tsx' },
    { type: 'keyword', content: 'view.projects()', suffix: '       // Open Projects.tsx' },
    { type: 'keyword', content: 'view.resume()', suffix: '         // Open Resume.tsx' },
    { type: 'keyword', content: 'view.details()', suffix: '        // Open contact details' },
    { type: 'keyword', content: 'view.form()', suffix: '           // Open contact form' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '/* ==================== UTILITY COMMANDS ==================== */' },
    { type: 'blank', content: '' },
    { type: 'keyword', content: 'clear', suffix: '                 // Clear terminal history' },
    { type: 'keyword', content: 'mode.website()', suffix: '        // Switch to normal portfolio website' },
    { type: 'keyword', content: 'mode.editor()', suffix: '         // Switch back to code editor UI' },
    { type: 'keyword', content: 'help', suffix: '                  // Show help message' },
    { type: 'keyword', content: 'exit', suffix: '                  // Close all tabs' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '/* ==================== QUICK LINKS ==================== */' },
    { type: 'blank', content: '' },
    { type: 'keyword', content: 'github.open()', suffix: '         // Open GitHub profile' },
    { type: 'keyword', content: 'linkedin.open()', suffix: '       // Open LinkedIn profile' },
    { type: 'keyword', content: 'email.send()', suffix: '          // Send an email' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '// Example usage:' },
    { type: 'comment', content: '// > open.projects()' },
    { type: 'comment', content: '// > view.resume()' },
    { type: 'blank', content: '' },
    { type: 'export', content: 'export default Commands;' },
  ];

  const handleCommandClick = (content: string) => {
    const command = content.split('//')[0].trim();
    if (onCommandClick && command) {
      onCommandClick(command);
    }
  };

  return (
    <div className="h-full overflow-auto font-mono text-sm">
      <div className="py-4">
        {lines.map((line, index) => (
          <CodeLine key={index} lineNumber={index + 1}>
            {line.type === 'comment' && <span className="syntax-comment">{line.content}</span>}
            {line.type === 'blank' && <span>{line.content}</span>}
            {line.type === 'keyword' && (
              <>
                <span 
                  className="syntax-function cursor-pointer hover:underline"
                  onClick={() => handleCommandClick(line.content)}
                >
                  {line.content.split('//')[0].trim()}
                </span>
                <span className="syntax-comment ml-4">{line.suffix}</span>
              </>
            )}
            {line.type === 'export' && (
              <>
                <span className="syntax-keyword">export default</span>
                <span className="syntax-class ml-2">Commands</span>
                <span className="text-gray-300">;</span>
              </>
            )}
          </CodeLine>
        ))}
        
        {/* Empty lines for scrolling */}
        {[...Array(5)].map((_, idx) => (
          <CodeLine key={`empty-${idx}`} lineNumber={lines.length + 1 + idx}>
            <span />
          </CodeLine>
        ))}
      </div>
    </div>
  );
});

CommandsFile.displayName = 'CommandsFile';

export default CommandsFile;
