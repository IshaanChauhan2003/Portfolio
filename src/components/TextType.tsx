import { useEffect, useMemo, useState, memo, type CSSProperties } from 'react';
import './TextType.css';

interface TextTypeProps {
  text?: string | string[];
  texts?: string[];
  typingSpeed?: number;
  pauseDuration?: number;
  showCursor?: boolean;
  cursorCharacter?: string;
  deletingSpeed?: number;
  variableSpeedEnabled?: boolean;
  variableSpeedMin?: number;
  variableSpeedMax?: number;
  cursorBlinkDuration?: number;
  className?: string;
}

type TextTypeStyle = CSSProperties & Record<`--${string}`, string>;

const getNextDelay = (baseSpeed: number, variableEnabled: boolean, min: number, max: number) => {
  if (!variableEnabled) return baseSpeed;
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const TextType = memo(({
  text,
  texts,
  typingSpeed = 75,
  pauseDuration = 1500,
  showCursor = false,
  cursorCharacter = '_',
  deletingSpeed = 50,
  variableSpeedEnabled = false,
  variableSpeedMin = 60,
  variableSpeedMax = 120,
  cursorBlinkDuration = 0.5,
  className = ''
}: TextTypeProps) => {
  const phrases = useMemo(() => {
    if (texts?.length) return texts;
    if (Array.isArray(text)) return text;
    if (text) return [text];
    return [''];
  }, [text, texts]);

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visibleText, setVisibleText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!phrases.length) return;

    const currentPhrase = phrases[phraseIndex] ?? '';

    if (isPaused) {
      const pauseTimer = window.setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, pauseDuration);

      return () => window.clearTimeout(pauseTimer);
    }

    const nextDelay = isDeleting
      ? deletingSpeed
      : getNextDelay(typingSpeed, variableSpeedEnabled, variableSpeedMin, variableSpeedMax);

    const typeTimer = window.setTimeout(() => {
      if (isDeleting) {
        const nextText = currentPhrase.slice(0, Math.max(visibleText.length - 1, 0));
        setVisibleText(nextText);

        if (nextText.length === 0) {
          setIsDeleting(false);
          setPhraseIndex((current) => (current + 1) % phrases.length);
        }

        return;
      }

      const nextText = currentPhrase.slice(0, visibleText.length + 1);
      setVisibleText(nextText);

      if (nextText === currentPhrase) {
        setIsPaused(true);
      }
    }, nextDelay);

    return () => window.clearTimeout(typeTimer);
  }, [
    deletingSpeed,
    isDeleting,
    isPaused,
    pauseDuration,
    phraseIndex,
    phrases,
    typingSpeed,
    variableSpeedEnabled,
    variableSpeedMax,
    variableSpeedMin,
    visibleText
  ]);

  const style: TextTypeStyle = {
    '--cursor-blink-duration': `${cursorBlinkDuration}s`
  };

  return (
    <span className={`text-type ${className}`} style={style}>
      <span className="text-type-text">{visibleText}</span>
      {showCursor && <span className="text-type-cursor">{cursorCharacter}</span>}
    </span>
  );
});

TextType.displayName = 'TextType';
export { TextType };
export default TextType;
