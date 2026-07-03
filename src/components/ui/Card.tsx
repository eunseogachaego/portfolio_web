import React from 'react';

interface CardProps {
  children: React.ReactNode;
  theme?: 'light' | 'dark' | 'fog';
  className?: string;
}

export function Card({ children, theme = 'light', className = '' }: CardProps) {
  const themes = {
    light: 'bg-surface-light text-text-light-bg shadow-card',
    fog: 'bg-canvas-light text-text-light-bg',
    dark: 'bg-canvas-dark text-text-dark-bg'
  };

  return (
    <div className={`rounded-card p-7 ${themes[theme]} ${className}`}>
      {children}
    </div>
  );
}
