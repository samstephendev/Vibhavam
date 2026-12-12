import type { TextareaHTMLAttributes } from 'react';

interface Props extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export default function TextareaField({ label, error, id, className = '', ...rest }: Props) {
  const fieldId = id ?? rest.name;
  return (
    <label htmlFor={fieldId} className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      <textarea id={fieldId} rows={4} className={`input h-auto py-2.5 ${error ? 'border-primary' : ''}`} aria-invalid={Boolean(error)} {...rest} />
      {error && <span className="mt-1 block text-xs text-primary">{error}</span>}
    </label>
  );
}
