import React from 'react';

interface HangoutLogoProps {
  className?: string;
  size?: number;
}

export const HangoutLogo: React.FC<HangoutLogoProps> = ({ 
  className = 'w-10 h-10', 
  size 
}) => {
  const inlineStyle = size ? { width: size, height: size } : undefined;

  return (
    <div 
      className={`inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={inlineStyle}
      aria-label="Hangout GH Logo"
    >
      <img
        src="/hangout-gh-logo.svg"
        alt="Hangout GH Official Emblem"
        className="w-full h-full object-contain filter drop-shadow-sm"
        loading="eager"
      />
    </div>
  );
};
