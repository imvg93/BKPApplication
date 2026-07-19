import React from 'react';

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const baseClasses =
    'font-sans font-medium transition-smooth rounded-none border-0 cursor-pointer';

  const variantClasses = {
    primary: 'bg-charcoal text-ivory hover:bg-charcoal-700 btn-shine',
    secondary:
      'border border-charcoal text-charcoal bg-transparent hover:bg-stone-100',
    ghost: 'bg-transparent text-charcoal underline hover:text-taupe-600',
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
