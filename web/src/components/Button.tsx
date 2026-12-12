import type { ButtonHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'dark' | 'outline';

const styles: Record<Variant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-hover',
  dark: 'bg-secondary text-white hover:bg-black dark:bg-ink dark:text-background dark:hover:bg-ink/90',
  outline: 'border border-line bg-surface text-ink hover:border-ink',
};

const base =
  'inline-flex h-11 items-center justify-center gap-2 rounded-control px-5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  to?: string;
}

export default function Button({ variant = 'primary', to, className = '', ...rest }: Props) {
  const cls = `${base} ${styles[variant]} ${className}`;
  if (to) return <Link to={to} className={cls}>{rest.children}</Link>;
  return <button className={cls} {...rest} />;
}
