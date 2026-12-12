import { Eye, EyeOff } from 'lucide-react';
import { useState, type InputHTMLAttributes } from 'react';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export default function PasswordField({ label, error, name, id, className = '', ...rest }: Props) {
  const fieldId = id ?? name;
  const [show, setShow] = useState(false);
  return (
    <label htmlFor={fieldId} className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      <div className="relative">
        <input {...rest} id={fieldId} name={name} type={show ? 'text' : 'password'} className={`input pr-11 ${error ? 'border-primary' : ''} ${className}`} aria-invalid={Boolean(error)} />
        <button type="button" onClick={() => setShow(!show)} className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-ink-muted" aria-label={show ? 'Hide password' : 'Show password'}>
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      {error && <span className="mt-1 block text-xs text-primary">{error}</span>}
    </label>
  );
}
