import { memo } from 'react';
import { profile, projects } from '@/data/resume';
import { CodeLine } from './CodeLine';

type Line = {
  type: 'comment' | 'blank' | 'keyword' | 'property' | 'object' | 'close' | 'function' | 'export';
  content: string;
  suffix?: string;
};

const formatArray = (items: readonly string[]) => `[${items.map((item) => `"${item}"`).join(', ')}]`;

const ProjectsFile = memo(() => {
  const lines: Line[] = [
    { type: 'comment', content: '// Projects - Ishaan Chauhan' },
    { type: 'comment', content: '// Recent professional and practical work' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '/* ==================== PROJECTS ==================== */' },
    { type: 'blank', content: '' },
  ];

  projects.forEach((project, idx) => {
    lines.push({ type: 'comment', content: `// Project ${idx + 1}: ${project.name}` });
    lines.push({ type: 'keyword', content: 'const', suffix: ` ${project.variableName} = {` });
    lines.push({ type: 'property', content: '  name:', suffix: ` "${project.name}",` });
    lines.push({ type: 'property', content: '  category:', suffix: ` "${project.category}",` });
    lines.push({ type: 'property', content: '  description:', suffix: ` "${project.description}",` });
    lines.push({ type: 'property', content: '  technologies:', suffix: ` ${formatArray(project.technologies)}` });
    lines.push({ type: 'close', content: '};' });
    lines.push({ type: 'blank', content: '' });
  });

  lines.push(
    { type: 'comment', content: '/* ==================== PROFILE LINKS ==================== */' },
    { type: 'blank', content: '' },
    { type: 'function', content: `Visit.profile("${profile.github}")`, suffix: ' // GitHub' },
    { type: 'function', content: `Visit.profile("${profile.linkedin}")`, suffix: ' // LinkedIn' },
    { type: 'blank', content: '' },
    { type: 'export', content: 'export default Projects;' }
  );

  const renderProperty = (content: string, suffix = '') => {
    const trimmedSuffix = suffix.trimEnd();
    const hasComma = trimmedSuffix.endsWith(',');
    const value = hasComma ? trimmedSuffix.slice(0, -1) : trimmedSuffix;
    const url = value.replace(/["']/g, '').trim();

    return (
      <>
        <span className="syntax-variable">{content.split(':')[0]}</span>
        <span className="syntax-operator">:</span>
        {url.startsWith('http') ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="syntax-string hover:underline cursor-pointer"
          >
            {value}
          </a>
        ) : (
          <span className="syntax-string">{value}</span>
        )}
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
      case 'close':
        return <span className="text-gray-300">{line.content}</span>;
      case 'function': {
        const visitUrl = line.content.match(/"([^"]+)"/)?.[1];

        return (
          <>
            <span className="syntax-class">Visit</span>
            <span className="text-gray-300">.</span>
            <span className="syntax-function">profile</span>
            <span className="text-gray-300">(</span>
            {visitUrl ? (
              <a
                href={visitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="syntax-string hover:underline cursor-pointer"
              >
                "{visitUrl}"
              </a>
            ) : (
              <span className="syntax-string">"link"</span>
            )}
            <span className="text-gray-300">)</span>
            <span className="syntax-comment ml-4">{line.suffix}</span>
          </>
        );
      }
      case 'export':
        return (
          <>
            <span className="syntax-keyword">export default</span>
            <span className="syntax-class"> Projects</span>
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

ProjectsFile.displayName = 'ProjectsFile';

export default ProjectsFile;
