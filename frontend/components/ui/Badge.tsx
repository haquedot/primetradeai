'use client';

import clsx from 'clsx';

interface BadgeProps {
  variant: 'blue' | 'slate' | 'green' | 'red' | 'yellow';
  label: string;
  size?: 'sm' | 'md';
}

export function Badge({ variant, label, size = 'sm' }: BadgeProps) {
  const styles = {
    blue: 'bg-blue-100 text-blue-700',
    slate: 'bg-slate-100 text-slate-700',
    green: 'bg-green-100 text-green-700',
    red: 'bg-red-100 text-red-700',
    yellow: 'bg-yellow-100 text-yellow-700',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center font-medium rounded-full',
        {
          'px-2 py-1 text-xs': size === 'sm',
          'px-3 py-1.5 text-sm': size === 'md',
        },
        styles[variant]
      )}
    >
      {label}
    </span>
  );
}
