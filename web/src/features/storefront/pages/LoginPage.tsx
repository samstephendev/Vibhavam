import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import AuthCard from '../components/AuthCard';
import PasswordField from '../components/PasswordField';
import Field from '../../../components/Field';
import Button from '../../../components/Button';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found: typeof errors = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) found.email = 'Enter a valid email';
    if (password.length < 8) found.password = 'Password must be at least 8 characters';
    setErrors(found);
    if (Object.keys(found).length) return;
    // Mock: real sign-in will call /api/auth/login and store the JWT.
    setLoading(true);
    setTimeout(() => navigate('/'), 800);
  };

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Sign in to track orders and check out faster"
      footer={<>New to Vibhavam? <Link to="/register" className="font-medium text-primary hover:underline">Create an account</Link></>}
    >
      <form onSubmit={submit} noValidate className="space-y-4">
        <Field label="Email" name="email" type="email" autoComplete="email" placeholder="you@example.com"
          value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
        <PasswordField label="Password" name="password" autoComplete="current-password"
          value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} />
        <div className="text-right">
          <span className="text-xs font-medium text-primary">Forgot password?</span>
        </div>
        <Button type="submit" size="lg" full disabled={loading}>
          {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Signing in…</> : 'Sign in'}
        </Button>
      </form>
    </AuthCard>
  );
}
