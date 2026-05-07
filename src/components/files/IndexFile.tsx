import { useState, useRef, useEffect, memo, type FormEvent } from 'react';
import { profile } from '@/data/resume';
import { CodeLine } from './CodeLine';

interface IndexFileProps {
  onCommand: (command: string) => void;
}

const IndexFile = memo(({ onCommand }: IndexFileProps) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim()) {
      setHistory([...history, input]);
      onCommand(input.trim());
      setInput('');
      setShowHint(false);
    }
  };

  const renderProperty = (content: string, suffix = '') => {
    const trimmedSuffix = suffix.trimEnd();
    const hasComma = trimmedSuffix.endsWith(',');
    const value = hasComma ? trimmedSuffix.slice(0, -1) : trimmedSuffix;

    return (
      <>
        <span className="syntax-variable">{content.split(':')[0]}</span>
        <span className="syntax-operator">:</span>
        <span className="syntax-string">{value}</span>
        {hasComma && <span className="text-gray-300">,</span>}
      </>
    );
  };

  const lines = [
    { type: 'comment', content: '// Welcome to Ishaan Chauhan\'s Portfolio' },
    { type: 'comment', content: '// Type commands to navigate or view content' },
    { type: 'blank', content: '' },
    { type: 'keyword', content: 'const', suffix: ' portfolio = {' },
    { type: 'property', content: '  name:', suffix: ` "${profile.name}",` },
    { type: 'property', content: '  role:', suffix: ` "${profile.title}",` },
    { type: 'property', content: '  stack:', suffix: ' "React.js, React Native, Node.js, MongoDB",' },
    { type: 'property', content: '  status:', suffix: ` "${profile.availability}",` },
    { type: 'property', content: '  location:', suffix: ` "${profile.location}"` },
    { type: 'close', content: '};' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '// Quick Navigation Commands:' },
    { type: 'comment', content: '// view.commands --all    - Show all available commands' },
    { type: 'comment', content: '// open.about()           - View about me' },
    { type: 'comment', content: '// open.projects()        - View my projects' },
    { type: 'comment', content: '// open.resume()          - View and download resume' },
    { type: 'comment', content: '// open.contact()         - Get in touch' },
    { type: 'comment', content: '// switch.mode()          - Toggle website/code editor UI' },
    { type: 'blank', content: '' },
  ];

  return (
    <div className="h-full overflow-auto font-mono text-sm">
      <div className="py-4">
        {lines.map((line, index) => (
          <CodeLine key={index} lineNumber={index + 1}>
            {line.type === 'comment' && <span className="syntax-comment">{line.content}</span>}
            {line.type === 'blank' && <span>{line.content}</span>}
            {line.type === 'keyword' && (
              <>
                <span className="syntax-keyword">const</span>
                <span className="text-gray-300"> portfolio = {'{'}</span>
              </>
            )}
            {line.type === 'property' && (
              renderProperty(line.content, line.suffix)
            )}
            {line.type === 'close' && <span className="text-gray-300">{line.content}</span>}
          </CodeLine>
        ))}

        {/* Terminal Input */}
        <CodeLine lineNumber={lines.length + 1}>
          <span className="syntax-comment">{'>'}</span>
          <form onSubmit={handleSubmit} className="inline-flex flex-1 ml-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="terminal-input flex-1 bg-transparent border-none outline-none text-gray-300"
              placeholder={showHint ? 'Type "view.commands --all" or "help"...' : ''}
              autoFocus
            />
          </form>
          <span className="cursor-blink inline-block w-2 h-4 bg-gray-400 ml-1 align-middle" />
        </CodeLine>

        {/* Command History */}
        {history.map((cmd, idx) => (
          <CodeLine key={`hist-${idx}`} lineNumber={lines.length + 2 + idx}>
            <span className="syntax-comment">{'>'}</span>
            <span className="ml-2 text-gray-300">{cmd}</span>
          </CodeLine>
        ))}

        {/* Empty lines for scrolling */}
        {[...Array(10)].map((_, idx) => (
          <CodeLine key={`empty-${idx}`} lineNumber={lines.length + history.length + 2 + idx}>
            <span />
          </CodeLine>
        ))}
      </div>
    </div>
  );
});

IndexFile.displayName = 'IndexFile';

export default IndexFile;
