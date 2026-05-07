import { memo } from 'react';
import { education, experience, profile, skills } from '@/data/resume';
import { CodeLine } from './CodeLine';

type Line = {
  type: 'comment' | 'blank' | 'import' | 'keyword' | 'property' | 'object' | 'array' | 'close' | 'export';
  content: string;
  suffix?: string;
};

const formatArray = (items: readonly string[]) => `[${items.map((item) => `"${item}"`).join(', ')}]`;

const IshaanChauhanFile = memo(() => {
  const lines: Line[] = [
    { type: 'comment', content: '// About Me - Ishaan Chauhan' },
    { type: 'comment', content: '// Frontend, mobile, and backend API experience' },
    { type: 'blank', content: '' },
    { type: 'import', content: 'import', suffix: ' { Developer } from "@/types";' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '/* ==================== PERSONAL INFORMATION ==================== */' },
    { type: 'blank', content: '' },
    { type: 'keyword', content: 'const', suffix: ' developer: Developer = {' },
    { type: 'property', content: '  name:', suffix: ` "${profile.name}",` },
    { type: 'property', content: '  title:', suffix: ` "${profile.title}",` },
    { type: 'property', content: '  focus:', suffix: ` "${profile.role}",` },
    { type: 'property', content: '  location:', suffix: ` "${profile.location}",` },
    { type: 'property', content: '  email:', suffix: ` "${profile.email}",` },
    { type: 'property', content: '  phone:', suffix: ` "${profile.phone}",` },
    { type: 'property', content: '  github:', suffix: ` "${profile.github}",` },
    { type: 'property', content: '  linkedin:', suffix: ` "${profile.linkedin}",` },
    { type: 'property', content: '  availability:', suffix: ` "${profile.availability}"` },
    { type: 'close', content: '};' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '/* ==================== EDUCATION ==================== */' },
    { type: 'blank', content: '' },
    { type: 'keyword', content: 'const', suffix: ' education = [' },
  ];

  education.forEach((item, index) => {
    lines.push({ type: 'object', content: '  {' });
    lines.push({ type: 'property', content: '    degree:', suffix: ` "${item.degree}",` });
    lines.push({ type: 'property', content: '    institution:', suffix: ` "${item.institution}",` });
    lines.push({ type: 'property', content: '    location:', suffix: ` "${item.location}",` });
    lines.push({ type: 'property', content: '    duration:', suffix: ` "${item.duration}"` });
    lines.push({ type: 'object', content: `  }${index < education.length - 1 ? ',' : ''}` });
  });

  lines.push(
    { type: 'close', content: '];' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '/* ==================== TECHNICAL SKILLS ==================== */' },
    { type: 'blank', content: '' },
    { type: 'keyword', content: 'const', suffix: ' skills = {' },
    { type: 'property', content: '  programmingLanguages:', suffix: ` ${formatArray(skills.programmingLanguages)},` },
    { type: 'property', content: '  frontendDevelopment:', suffix: ` ${formatArray(skills.frontendDevelopment)},` },
    { type: 'property', content: '  backendDevelopment:', suffix: ` ${formatArray(skills.backendDevelopment)},` },
    { type: 'property', content: '  toolsAndTechnologies:', suffix: ` ${formatArray(skills.toolsAndTechnologies)}` },
    { type: 'close', content: '};' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '/* ==================== EXPERIENCE ==================== */' },
    { type: 'blank', content: '' },
    { type: 'keyword', content: 'const', suffix: ' experience = [' }
  );

  experience.forEach((item, index) => {
    lines.push({ type: 'object', content: '  {' });
    lines.push({ type: 'property', content: '    role:', suffix: ` "${item.role}",` });
    lines.push({ type: 'property', content: '    company:', suffix: ` "${item.company}",` });
    lines.push({ type: 'property', content: '    duration:', suffix: ` "${item.duration}",` });
    lines.push({ type: 'property', content: '    highlights:', suffix: ' [' });
    item.highlights.forEach((highlight, highlightIndex) => {
      const comma = highlightIndex < item.highlights.length - 1 ? ',' : '';
      lines.push({ type: 'array', content: `      "${highlight}"${comma}` });
    });
    lines.push({ type: 'property', content: '    ]' });
    lines.push({ type: 'object', content: `  }${index < experience.length - 1 ? ',' : ''}` });
  });

  lines.push(
    { type: 'close', content: '];' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '/* ==================== ABOUT ==================== */' },
    { type: 'blank', content: '' },
    { type: 'keyword', content: 'const', suffix: ' about = {' },
    {
      type: 'property',
      content: '  bio:',
      suffix: ' "I build responsive web apps, mobile apps, admin panels, and backend API integrations.",'
    },
    {
      type: 'property',
      content: '  strengths:',
      suffix: ' ["React.js", "React Native", "Expo", "Node.js", "MongoDB", "Real-time features"],'
    },
    { type: 'property', content: '  currentEducation:', suffix: ' "MCA at Lovely Professional University"' },
    { type: 'close', content: '};' },
    { type: 'blank', content: '' },
    { type: 'export', content: 'export default developer;' }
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
      case 'import':
        return (
          <>
            <span className="syntax-keyword">import</span>
            <span className="text-gray-300"> {'{'} Developer {'}'} </span>
            <span className="syntax-keyword">from</span>
            <span className="syntax-string"> "@/types"</span>
            <span className="text-gray-300">;</span>
          </>
        );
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
        return renderProperty(line.content, line.suffix);
      case 'object':
      case 'array':
      case 'close':
        return <span className="text-gray-300">{line.content}</span>;
      case 'export':
        return (
          <>
            <span className="syntax-keyword">export default</span>
            <span className="syntax-variable"> developer</span>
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

        {[...Array(5)].map((_, idx) => (
          <CodeLine key={`empty-${idx}`} lineNumber={lines.length + 1 + idx}>
            <span />
          </CodeLine>
        ))}
      </div>
    </div>
  );
});

IshaanChauhanFile.displayName = 'IshaanChauhanFile';

export default IshaanChauhanFile;
