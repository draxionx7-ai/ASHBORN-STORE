import React, { useEffect, useState } from 'react';

interface GlitchTitleProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'span';
  type?: '' | 'typewriter';
}

export const GlitchTitle: React.FC<GlitchTitleProps> = ({ text, className = '', as: Component = 'h1', type = 'typewriter' }) => {
  const [displayedText, setDisplayedText] = useState(type === 'typewriter' ? '' : text);

  useEffect(() => {
    if (type === 'typewriter') {
      let i = 0;
      setDisplayedText('');
      const interval = setInterval(() => {
        setDisplayedText(text.substring(0, i + 1));
        i++;
        if (i >= text.length) clearInterval(interval);
      }, 50);
      return () => clearInterval(interval);
    }
  }, [text, type]);

  if (type === '') {
    return (
      <Component className={`font-bold bg-clip-text text-transparent bg-gradient-to-r from-[var(--primary-color)] to-blue-500 ${className}`}>{text}</Component>
    );
  }

  return (
    <Component className={`font-bold bg-clip-text text-transparent bg-gradient-to-r from-[var(--primary-color)] to-blue-500 ${className}`}>
      {displayedText}
      
    </Component>
  );
};
