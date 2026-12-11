import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'lg';

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-hover disabled:bg-ink-muted/40',
  secondary: 'border border-line bg-surface text-ink hover:bg-background disabled:text-ink-muted',
  ghost: 'text-ink hover:bg-ink/5',
};

const sizes: Record<Size, string> = {
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
};

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  full?: boolean;
}

// Class string for <Link> elements that should look like buttons.
export function buttonClass(variant: Variant = 'primary', size: Size = 'md', full = false) {
  return [
    'inline-flex items-center justify-center gap-2 rounded-control font-medium transition-colors',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-not-allowed',
    variants[variant],
    sizes[size],
    full ? 'w-full' : '',
  ].join(' ');
}

export default function Button({ variant = 'primary', size = 'md', full = false, className = '', ...rest }: Props) {
  return <button className={`${buttonClass(variant, size, full)} ${className}`} {...rest} />;
}
