import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/Button';
import Field from '../../../components/Field';
import { isEmail } from '../../../lib/validate';
import AuthCard from '../components/AuthCard';
import PasswordField from '../components/PasswordField';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!isEmail(email) || !password) {
      setError('Enter your email and password.');
      return;
    }
    // Mock only. Real JWT login is wired in the auth step.
    setError('');
    setDone(true);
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
        {done && <p className="rounded-control bg-secondary-soft p-3 text-sm">Preview only: sign-in will work once the backend is connected.</p>}
        <Button type="submit" className="w-full">Sign in</Button>
      </form>
    </AuthCard>
  );
}
