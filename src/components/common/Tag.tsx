import React from 'react';

interface TagProps {
  children: React.ReactNode;
  variant?: 'style' | 'material';
}

export function Tag({ children, variant = 'style' }: TagProps) {
  const baseClasses =
    'inline-block px-3 py-1 rounded-full text-xs font-medium transition-smooth';

  const variantClasses = {
    style: 'bg-stone-100 text-charcoal',
    material: 'bg-stone-300 text-charcoal',
  };

  return <span className={`${baseClasses} ${variantClasses[variant]}`}>{children}</span>;
}
