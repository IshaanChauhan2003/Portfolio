import { useState, useRef, useEffect, memo, type ReactNode, type FormEvent } from 'react';
import { User, Mail, MessageSquare, FileText } from 'lucide-react';
import { CodeLine } from './CodeLine';

interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'textarea';
  placeholder: string;
  icon: ReactNode;
}

const ContactFormFile = memo(() => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const fields: FormField[] = [
    { name: 'name', label: 'name', type: 'text', placeholder: 'Enter your name', icon: <User size={14} /> },
    { name: 'email', label: 'email', type: 'email', placeholder: 'Enter your email', icon: <Mail size={14} /> },
    { name: 'subject', label: 'subject', type: 'text', placeholder: 'Enter subject', icon: <FileText size={14} /> },
    { name: 'message', label: 'message', type: 'textarea', placeholder: 'Enter your message', icon: <MessageSquare size={14} /> }
  ];

  useEffect(() => {
    inputRef.current?.focus();
  }, [step]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim()) return;

    setHistory([...history, `${fields[step].label}: ${input}`]);
    
    const currentField = fields[step].name as keyof typeof formData;
    setFormData({ ...formData, [currentField]: input });
    setInput('');

    if (step < fields.length - 1) {
      setStep(step + 1);
    } else {
      setIsSubmitted(true);
    }
  };

  const resetForm = () => {
    setStep(0);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitted(false);
    setHistory([]);
    setInput('');
  };

  const staticLines = [
    { type: 'comment', content: '// Contact Form - Get in Touch' },
    { type: 'comment', content: '// Fill out the form below to send a message' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '/* ==================== CONTACT FORM ==================== */' },
    { type: 'blank', content: '' },
    { type: 'keyword', content: 'const', suffix: ' ContactForm = () => {' },
    { type: 'property', content: '  const', suffix: ' [formData, setFormData] = useState({' },
    { type: 'property', content: '    name:', suffix: ' "",' },
    { type: 'property', content: '    email:', suffix: ' "",' },
    { type: 'property', content: '    subject:', suffix: ' "",' },
    { type: 'property', content: '    message:', suffix: ' ""' },
    { type: 'property', content: '  });' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '  // Handle form submission' },
    { type: 'keyword', content: '  const', suffix: ' handleSubmit = async (data) => {' },
    { type: 'function', content: '    await sendMessage(data);' },
    { type: 'function', content: '    showSuccess("Message sent successfully!");' },
    { type: 'close', content: '  };' },
    { type: 'blank', content: '' },
    { type: 'comment', content: '  // Form fields' },
    { type: 'keyword', content: '  const', suffix: ' fields = [' },
    { type: 'array', content: '    { name: "name", type: "text" },' },
    { type: 'array', content: '    { name: "email", type: "email" },' },
    { type: 'array', content: '    { name: "subject", type: "text" },' },
    { type: 'array', content: '    { name: "message", type: "textarea" }' },
    { type: 'property', content: '  ];' },
    { type: 'blank', content: '' },
    { type: 'keyword', content: '  return', suffix: ' (' },
    { type: 'property', content: '    <form onSubmit={handleSubmit}>' },
  ];

  const renderStaticLine = (line: typeof staticLines[0]) => {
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
        return (
          <>
            <span className="text-gray-300">{line.content}</span>
          </>
        );
      case 'array':
        return <span className="text-gray-300">{line.content}</span>;
      case 'close':
        return <span className="text-gray-300">{line.content}</span>;
      case 'function':
        return (
          <>
            <span className="text-gray-300">    </span>
            <span className="syntax-keyword">await</span>
            <span className="syntax-function"> sendMessage</span>
            <span className="text-gray-300">(data);</span>
          </>
        );
      default:
        return <span>{line.content}</span>;
    }
  };

  return (
    <div className="h-full overflow-auto font-mono text-sm">
      <div className="py-4">
        {/* Static code lines */}
        {staticLines.map((line, index) => (
          <CodeLine key={index} lineNumber={index + 1}>
            {renderStaticLine(line)}
          </CodeLine>
        ))}

        {/* Interactive Form Section */}
        {!isSubmitted ? (
          <>
            {/* Current Field Input */}
            <CodeLine lineNumber={staticLines.length + 1}>
              <span className="text-gray-300">      {'<'}</span>
              <span className="syntax-class">Input</span>
              <span className="text-gray-300">{' '}</span>
              <span className="syntax-variable">name</span>
              <span className="syntax-operator">=</span>
              <span className="syntax-string">"{fields[step].name}"</span>
              <span className="text-gray-300">{' />'}</span>
            </CodeLine>

            {/* Prompt */}
            <CodeLine lineNumber={staticLines.length + 2}>
              <span className="syntax-comment">{'// > Enter your'} {fields[step].label}:</span>
            </CodeLine>

            {/* Input Field */}
            <CodeLine lineNumber={staticLines.length + 3}>
              <span className="syntax-comment">{'>'}</span>
              <form onSubmit={handleSubmit} className="inline-flex flex-1 ml-2">
                {fields[step].type === 'textarea' ? (
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="terminal-input flex-1 bg-transparent border-none outline-none text-gray-300 resize-none"
                    placeholder={fields[step].placeholder}
                    rows={1}
                    autoFocus
                  />
                ) : (
                  <input
                    ref={inputRef}
                    type={fields[step].type}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="terminal-input flex-1 bg-transparent border-none outline-none text-gray-300"
                    placeholder={fields[step].placeholder}
                    autoFocus
                  />
                )}
              </form>
              <span className="cursor-blink inline-block w-2 h-4 bg-gray-400 ml-1 align-middle" />
            </CodeLine>

            {/* History */}
            {history.map((item, idx) => (
              <CodeLine key={`hist-${idx}`} lineNumber={staticLines.length + 4 + idx}>
                <span className="syntax-comment">{'// '}{item}</span>
              </CodeLine>
            ))}

            {/* Form Progress */}
            <CodeLine lineNumber={staticLines.length + 4 + history.length}>
              <span className="text-gray-300">    {'</form>'}</span>
            </CodeLine>
            <CodeLine lineNumber={staticLines.length + 5 + history.length}>
              <span className="text-gray-300">  );</span>
            </CodeLine>
            <CodeLine lineNumber={staticLines.length + 6 + history.length}>
              <span className="text-gray-300">{'};'}</span>
            </CodeLine>
          </>
        ) : (
          <>
            {/* Success Message */}
            <CodeLine lineNumber={staticLines.length + 1}>
              <span className="text-gray-300">      {'<'}</span>
              <span className="syntax-class">SuccessMessage</span>
              <span className="text-gray-300">{' />'}</span>
            </CodeLine>
            <CodeLine lineNumber={staticLines.length + 2}>
              <span className="syntax-comment">{'//'} ✅ Message sent successfully!</span>
            </CodeLine>
            <CodeLine lineNumber={staticLines.length + 3}>
              <span className="syntax-comment">{'//'} Thank you for reaching out, {formData.name}!</span>
            </CodeLine>
            <CodeLine lineNumber={staticLines.length + 4}>
              <span className="syntax-comment">{'//'} I will get back to you at {formData.email} soon.</span>
            </CodeLine>
            <CodeLine lineNumber={staticLines.length + 5}>
              <span className="text-gray-300">    {'</form>'}</span>
            </CodeLine>
            <CodeLine lineNumber={staticLines.length + 6}>
              <span className="text-gray-300">  );</span>
            </CodeLine>
            <CodeLine lineNumber={staticLines.length + 7}>
              <span className="text-gray-300">{'};'}</span>
            </CodeLine>
            <CodeLine lineNumber={staticLines.length + 8}>
              <span className="syntax-keyword">export default</span>
              <span className="syntax-class"> ContactForm</span>
              <span className="text-gray-300">;</span>
            </CodeLine>
            
            {/* Reset Button */}
            <div className="mt-4 px-4">
              <button
                onClick={resetForm}
                className="px-4 py-2 bg-[#0e639c] hover:bg-[#1177bb] text-white text-sm rounded transition-colors"
              >
                Send Another Message
              </button>
            </div>
          </>
        )}

        {/* Empty lines for scrolling */}
        {[...Array(5)].map((_, idx) => (
          <CodeLine key={`empty-${idx}`} lineNumber={staticLines.length + (isSubmitted ? 9 : 7) + history.length + idx}>
            <span />
          </CodeLine>
        ))}
      </div>
    </div>
  );
});

ContactFormFile.displayName = 'ContactFormFile';

export default ContactFormFile;
