import { memo } from 'react';
import { Download } from 'lucide-react';
import resumePdfUrl from '@/assets/Ishaan Resume.pdf';
import { education, experience, profile, projects, skills } from '@/data/resume';
import { CodeLine } from './CodeLine';

interface ResumeFileProps {
  onDownload?: () => void;
}

type Line = {
  type: 'comment' | 'blank' | 'keyword' | 'property' | 'object' | 'array' | 'close' | 'function' | 'export';
  content: string;
  suffix?: string;
};

const formatArray = (items: readonly string[]) => `[${items.map((item) => `"${item}"`).join(', ')}]`;

const ResumeFile = memo(({ onDownload }: ResumeFileProps) => {
  const handleDownload = () => {
    const link = document.createElement('a');

    link.href = resumePdfUrl;
    link.download = 'Ishaan_Chauhan_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (onDownload) onDownload();
  };

  const lines: Line[] = [
    { type: 'comment', content: '// Resume - Ishaan Chauhan' },
    { type: 'comment', content: `// ${profile.title}` },
    { type: 'blank', content: '' },
    { type: 'comment', content: '/* ==================== RESUME ==================== */' },
    { type: 'blank', content: '' },
    { type: 'keyword', content: 'const', suffix: ' resume = {' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '  // Personal Information' },
    { type: 'property', content: '  name:', suffix: ` "${profile.name}",` },
    { type: 'property', content: '  title:', suffix: ` "${profile.title}",` },
    { type: 'property', content: '  location:', suffix: ` "${profile.location}",` },
    { type: 'property', content: '  email:', suffix: ` "${profile.email}",` },
    { type: 'property', content: '  phone:', suffix: ` "${profile.phone}",` },
    { type: 'property', content: '  github:', suffix: ` "${profile.github}",` },
    { type: 'property', content: '  linkedin:', suffix: ` "${profile.linkedin}",` },
    { type: 'blank', content: '' },
    { type: 'comment', content: '  // Professional Summary' },
    {
      type: 'property',
      content: '  summary:',
      suffix: ' "Frontend and mobile developer experienced in React.js, React Native, Expo, Node.js, Express.js, MongoDB, and real-time integrations.",'
    },
    { type: 'blank', content: '' },
    { type: 'comment', content: '  // Education' },
    { type: 'property', content: '  education:', suffix: ' [' },
  ];

  education.forEach((item, index) => {
    lines.push({ type: 'object', content: '    {' });
    lines.push({ type: 'property', content: '      degree:', suffix: ` "${item.degree}",` });
    lines.push({ type: 'property', content: '      institution:', suffix: ` "${item.institution}",` });
    lines.push({ type: 'property', content: '      location:', suffix: ` "${item.location}",` });
    lines.push({ type: 'property', content: '      duration:', suffix: ` "${item.duration}"` });
    lines.push({ type: 'object', content: `    }${index < education.length - 1 ? ',' : ''}` });
  });

  lines.push(
    { type: 'property', content: '  ],' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '  // Skills' },
    { type: 'property', content: '  skills:', suffix: ' {' },
    { type: 'property', content: '    programmingLanguages:', suffix: ` ${formatArray(skills.programmingLanguages)},` },
    { type: 'property', content: '    frontendDevelopment:', suffix: ` ${formatArray(skills.frontendDevelopment)},` },
    { type: 'property', content: '    backendDevelopment:', suffix: ` ${formatArray(skills.backendDevelopment)},` },
    { type: 'property', content: '    toolsAndTechnologies:', suffix: ` ${formatArray(skills.toolsAndTechnologies)}` },
    { type: 'property', content: '  },' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '  // Experience' },
    { type: 'property', content: '  experience:', suffix: ' [' }
  );

  experience.forEach((item, index) => {
    lines.push({ type: 'object', content: '    {' });
    lines.push({ type: 'property', content: '      role:', suffix: ` "${item.role}",` });
    lines.push({ type: 'property', content: '      company:', suffix: ` "${item.company}",` });
    lines.push({ type: 'property', content: '      duration:', suffix: ` "${item.duration}",` });
    lines.push({ type: 'property', content: '      highlights:', suffix: ' [' });
    item.highlights.forEach((highlight, highlightIndex) => {
      const comma = highlightIndex < item.highlights.length - 1 ? ',' : '';
      lines.push({ type: 'array', content: `        "${highlight}"${comma}` });
    });
    lines.push({ type: 'property', content: '      ]' });
    lines.push({ type: 'object', content: `    }${index < experience.length - 1 ? ',' : ''}` });
  });

  lines.push(
    { type: 'property', content: '  ],' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '  // Projects' },
    { type: 'property', content: '  projects:', suffix: ' [' }
  );

  projects.forEach((project, index) => {
    lines.push({ type: 'object', content: '    {' });
    lines.push({ type: 'property', content: '      name:', suffix: ` "${project.name}",` });
    lines.push({ type: 'property', content: '      description:', suffix: ` "${project.description}",` });
    lines.push({ type: 'property', content: '      technologies:', suffix: ` ${formatArray(project.technologies)}` });
    lines.push({ type: 'object', content: `    }${index < projects.length - 1 ? ',' : ''}` });
  });

  lines.push(
    { type: 'property', content: '  ],' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '  // Download Link' },
    { type: 'property', content: '  download:', suffix: ' "Ishaan_Chauhan_Resume.pdf"' },
    { type: 'blank', content: '' },
    { type: 'close', content: '};' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '// Download Resume Function' },
    { type: 'keyword', content: 'const', suffix: ' downloadResume = () => {' },
    { type: 'function', content: '  downloadTextFile(resume.download);' },
    { type: 'close', content: '};' },
    { type: 'blank', content: '' },
    { type: 'export', content: 'export default resume;' }
  );

  const renderProperty = (content: string, suffix = '') => {
    if (!content.includes(':')) {
      return <span className="text-gray-300">{content}</span>;
    }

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

  const renderLine = (line: Line) => {
    switch (line.type) {
      case 'comment':
        return <span className="syntax-comment">{line.content}</span>;
      case 'blank':
        return <span>{line.content}</span>;
      case 'keyword':
        return (
          <>
            <span className="syntax-keyword">const</span>
            <span className="syntax-function">{line.suffix?.split('=')[0]}</span>
            <span className="syntax-operator">=</span>
            <span className="text-gray-300">{line.suffix?.split('=')[1]}</span>
          </>
        );
      case 'property':
        return renderProperty(line.content, line.suffix);
      case 'object':
      case 'array':
      case 'close':
        return <span className="text-gray-300">{line.content}</span>;
      case 'function':
        return (
          <>
            <span className="syntax-function">  downloadTextFile</span>
            <span className="text-gray-300">(resume.download);</span>
          </>
        );
      case 'export':
        return (
          <>
            <span className="syntax-keyword">export default</span>
            <span className="syntax-variable"> resume</span>
            <span className="text-gray-300">;</span>
          </>
        );
      default:
        return <span>{line.content}</span>;
    }
  };

  return (
    <div className="h-full overflow-auto font-mono text-sm">
      <div className="sticky top-0 z-10 bg-[#1e1e1e] border-b border-[#3e3e3e] p-4 flex items-center justify-between">
        <span className="text-gray-400 text-sm">Resume.tsx</span>
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 px-4 py-2 bg-[#0e639c] hover:bg-[#1177bb] text-white text-sm rounded transition-colors"
        >
          <Download size={16} />
          Download Resume
        </button>
      </div>

      <div className="py-4">
        {lines.map((line, index) => (
          <CodeLine key={index} lineNumber={index + 1}>
            {renderLine(line)}
          </CodeLine>
        ))}

        {[...Array(5)].map((_, idx) => (
          <CodeLine key={`empty-${idx}`} lineNumber={lines.length + 1 + idx}>
            <span />
          </CodeLine>
        ))}
      </div>
    </div>
  );
});

ResumeFile.displayName = 'ResumeFile';

export default ResumeFile;
