import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'neutral' | 'outline' | 'commerce';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-apple-blue focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-apple-blue hover:bg-apple-blue-hover text-white rounded-pill px-[21px] py-[11px] text-[17px] font-normal leading-normal',
    neutral: 'bg-[#1d1d1f] hover:bg-[#2c2c2e] text-white rounded-pill px-[21px] py-[11px] text-[17px] font-normal leading-normal',
    outline: 'bg-transparent border border-link-light text-link-light hover:underline rounded-pill px-[21px] py-[11px] text-[17px] font-normal',
    commerce: 'bg-apple-blue hover:bg-apple-blue-hover text-white rounded-md px-[15px] py-[8px] text-[14px] font-normal'
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
