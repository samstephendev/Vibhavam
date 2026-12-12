import type { SelectHTMLAttributes } from 'react';

interface Props extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  options: { value: string; label: string }[];
}

export default function SelectField({ label, error, options, id, className = '', ...rest }: Props) {
  const fieldId = id ?? rest.name;
  return (
    <label htmlFor={fieldId} className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      <select id={fieldId} className={`input ${error ? 'border-primary' : ''}`} aria-invalid={Boolean(error)} {...rest}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {error && <span className="mt-1 block text-xs text-primary">{error}</span>}
    </label>
  );
}
