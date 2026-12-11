import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

interface Props {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

export default function AuthCard({ title, subtitle, children, footer }: Props) {
  return (
    <motion.div
      className="mx-auto w-full max-w-md py-4 sm:py-10"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="rounded-card border border-line bg-surface p-6 shadow-soft sm:p-8">
        <Link to="/" className="mx-auto flex h-11 w-11 items-center justify-center rounded-control bg-primary font-bold text-white">V</Link>
        <h1 className="mt-5 text-center text-2xl font-bold">{title}</h1>
        <p className="mt-1 text-center text-sm text-ink-muted">{subtitle}</p>
        <div className="mt-7">{children}</div>
      </div>
      <p className="mt-6 text-center text-sm text-ink-muted">{footer}</p>
    </motion.div>
  );
}
