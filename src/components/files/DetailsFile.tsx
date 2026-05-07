import { memo } from 'react';
import { profile } from '@/data/resume';
import { CodeLine } from './CodeLine';

const DetailsFile = memo(() => {
  const contactInfo = {
    email: profile.email,
    phone: profile.phone,
    location: profile.location,
    linkedin: profile.linkedin,
    github: profile.github
  };

  const lines = [
    { type: 'comment', content: '// Contact Details - Ishaan Chauhan' },
    { type: 'comment', content: '// Get in touch with me' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '/* ==================== CONTACT INFORMATION ==================== */' },
    { type: 'blank', content: '' },
    { type: 'keyword', content: 'const', suffix: ' contactDetails = {' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '  // Email' },
    { type: 'property', content: '  email:', suffix: ` "${contactInfo.email}",` },
    { type: 'blank', content: '' },
    { type: 'comment', content: '  // Phone' },
    { type: 'property', content: '  phone:', suffix: ` "${contactInfo.phone}",` },
    { type: 'blank', content: '' },
    { type: 'comment', content: '  // Location' },
    { type: 'property', content: '  location:', suffix: ` "${contactInfo.location}",` },
    { type: 'blank', content: '' },
    { type: 'comment', content: '  // Social Links' },
    { type: 'property', content: '  social:', suffix: ' {' },
    { type: 'property', content: '    linkedin:', suffix: ` "${contactInfo.linkedin}",` },
    { type: 'property', content: '    github:', suffix: ` "${contactInfo.github}"` },
    { type: 'property', content: '  }' },
    { type: 'blank', content: '' },
    { type: 'close', content: '};' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '/* ==================== CONTACT METHODS ==================== */' },
    { type: 'blank', content: '' },
    { type: 'keyword', content: 'const', suffix: ' contactMethods = [' },
    { type: 'array', content: '  {' },
    { type: 'array', content: '    method: "Email",' },
    { type: 'array', content: `    value: "${contactInfo.email}",` },
    { type: 'array', content: '    action: () => sendEmail()' },
    { type: 'array', content: '  },' },
    { type: 'array', content: '  {' },
    { type: 'array', content: '    method: "Phone",' },
    { type: 'array', content: `    value: "${contactInfo.phone}",` },
    { type: 'array', content: '    action: () => call()' },
    { type: 'array', content: '  },' },
    { type: 'array', content: '  {' },
    { type: 'array', content: '    method: "LinkedIn",' },
    { type: 'array', content: `    value: "${contactInfo.linkedin}",` },
    { type: 'array', content: '    action: () => openLink()' },
    { type: 'array', content: '  },' },
    { type: 'array', content: '  {' },
    { type: 'array', content: '    method: "GitHub",' },
    { type: 'array', content: `    value: "${contactInfo.github}",` },
    { type: 'array', content: '    action: () => openLink()' },
    { type: 'array', content: '  }' },
    { type: 'property', content: '];' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '/* ==================== QUICK ACTIONS ==================== */' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '//', suffix: ' Quick action functions' },
    { type: 'function', content: 'sendEmail()', suffix: '     // Open email client' },
    { type: 'function', content: 'call()', suffix: '          // Initiate phone call' },
    { type: 'function', content: 'openLinkedIn()', suffix: '  // Open LinkedIn profile' },
    { type: 'function', content: 'openGitHub()', suffix: '    // Open GitHub profile' },
    { type: 'blank', content: '' },
    { type: 'export', content: 'export default contactDetails;' },
  ];

  const renderLine = (line: typeof lines[0]) => {
    const isSocialLink = line.content.includes('linkedin:') || 
                         line.content.includes('github:');
    const trimmedSuffix = line.suffix?.trimEnd() ?? '';
    const hasComma = trimmedSuffix.endsWith(',');
    const value = hasComma ? trimmedSuffix.slice(0, -1) : trimmedSuffix;
    const url = value.replace(/["']/g, '').trim();

    switch (line.type) {
      case 'comment':
        if (line.content === '//') {
          return (
            <>
              <span className="syntax-comment">//</span>
              <span className="syntax-comment ml-2">{line.suffix}</span>
            </>
          );
        }
        return <span className="syntax-comment">{line.content}</span>;
      case 'blank':
        return <span>{line.content}</span>;
      case 'keyword':
        return (
          <>
            <span className="syntax-keyword">const</span>
            <span className="syntax-variable">{line.suffix?.split('=')[0]}</span>
            <span className="syntax-operator">=</span>
            <span className="text-gray-300">{line.suffix?.split('=')[1]}</span>
          </>
        );
      case 'property':
        if (!line.content.includes(':')) {
          return <span className="text-gray-300">{line.content}</span>;
        }

        if (isSocialLink && url && url.startsWith('http')) {
          return (
            <>
              <span className="syntax-variable">{line.content.split(':')[0]}</span>
              <span className="syntax-operator">:</span>
              <a 
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="syntax-string hover:underline cursor-pointer"
              >
                {value}
              </a>
              {hasComma && <span className="text-gray-300">,</span>}
            </>
          );
        }
        return (
          <>
            <span className="syntax-variable">{line.content.split(':')[0]}</span>
            <span className="syntax-operator">:</span>
            <span className="syntax-string">{value}</span>
            {hasComma && <span className="text-gray-300">,</span>}
          </>
        );
      case 'array':
        return <span className="text-gray-300">{line.content}</span>;
      case 'close':
        return <span className="text-gray-300">{line.content}</span>;
      case 'function':
        return (
          <>
            <span className="syntax-function cursor-pointer hover:underline">{line.content}</span>
            <span className="syntax-comment ml-4">{line.suffix}</span>
          </>
        );
      case 'export':
        return (
          <>
            <span className="syntax-keyword">export default</span>
            <span className="syntax-variable"> contactDetails</span>
            <span className="text-gray-300">;</span>
          </>
        );
      default:
        return <span>{line.content}</span>;
    }
  };

  return (
    <div className="h-full overflow-auto font-mono text-sm">
      <div className="py-4">
        {lines.map((line, index) => (
          <CodeLine key={index} lineNumber={index + 1}>
            {renderLine(line)}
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

DetailsFile.displayName = 'DetailsFile';

export default DetailsFile;
