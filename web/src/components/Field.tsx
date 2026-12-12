import type { InputHTMLAttributes } from 'react';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export default function Field({ label, error, id, className = '', ...rest }: Props) {
  const fieldId = id ?? rest.name;
  return (
    <label htmlFor={fieldId} className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      <input
        id={fieldId}
        className={`input ${error ? 'border-primary' : ''}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        {...rest}
      />
      {error && <span id={`${fieldId}-error`} className="mt-1 block text-xs text-primary">{error}</span>}
    </label>
  );
}
