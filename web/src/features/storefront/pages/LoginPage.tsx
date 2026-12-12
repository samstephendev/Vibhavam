import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../../../components/Button';
import Field from '../../../components/Field';
import { homeFor, useAuth } from '../../../lib/auth';
import { isEmail } from '../../../lib/validate';
import AuthCard from '../components/AuthCard';
import PasswordField from '../components/PasswordField';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!isEmail(email) || !password) {
      setError('Enter your email and password.');
      return;
    }
    // Mock only: any password works. Real JWT login is wired in the auth step.
    const user = login(email);
    const next = params.get('next');
    // Only follow local paths, never another site.
    navigate(next && next.startsWith('/') && !next.startsWith('//') ? next : homeFor(user.role), { replace: true });
  }

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Sign in to track orders and save addresses."
      footer={<>New here? <Link to="/register" className="font-semibold text-primary hover:underline">Create an account</Link></>}
    >
      <form onSubmit={submit} noValidate className="space-y-4">
        <Field label="Email" name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <PasswordField label="Password" name="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="text-sm text-primary">{error}</p>}
        <Button type="submit" className="w-full">Sign in</Button>
      </form>
      <div className="mt-5 rounded-control bg-secondary-soft p-3 text-xs text-ink-muted">
        <p className="font-semibold text-ink">Preview accounts (any password)</p>
        <p className="mt-1">admin@vaibhavam.in · vendor@vaibhavam.in · priya@example.com</p>
      </div>
    </AuthCard>
  );
}
