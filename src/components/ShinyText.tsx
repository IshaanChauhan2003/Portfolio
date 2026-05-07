import { memo, type CSSProperties } from 'react';
import './ShinyText.css';

interface ShinyTextProps {
  text: string;
  speed?: number;
  delay?: number;
  color?: string;
  shineColor?: string;
  spread?: number;
  direction?: 'left' | 'right';
  yoyo?: boolean;
  pauseOnHover?: boolean;
  disabled?: boolean;
  className?: string;
}

type ShinyTextStyle = CSSProperties & Record<`--${string}`, string>;

const ShinyText = memo(({
  text,
  speed = 2,
  delay = 0,
  color = '#b5b5b5',
  shineColor = '#ffffff',
  spread = 120,
  direction = 'left',
  yoyo = false,
  pauseOnHover = false,
  disabled = false,
  className = ''
}: ShinyTextProps) => {
  const style: ShinyTextStyle = {
    '--shiny-speed': `${speed}s`,
    '--shiny-delay': `${delay}s`,
    '--shiny-color': color,
    '--shiny-shine-color': shineColor,
    '--shiny-spread': `${spread}px`
  };

  return (
    <span
      className={[
        'shiny-text',
        `direction-${direction}`,
        yoyo ? 'yoyo' : '',
        pauseOnHover ? 'pause-on-hover' : '',
        disabled ? 'disabled' : '',
        className
      ].filter(Boolean).join(' ')}
      style={style}
    >
      {text}
    </span>
  );
});

ShinyText.displayName = 'ShinyText';
export { ShinyText };
export default ShinyText;
