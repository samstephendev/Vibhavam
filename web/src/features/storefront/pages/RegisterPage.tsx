import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import AuthCard from '../components/AuthCard';
import PasswordField from '../components/PasswordField';
import Field from '../../../components/Field';
import Button from '../../../components/Button';

interface Form {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<Form>({ name: '', email: '', phone: '', password: '' });
  const [errors, setErrors] = useState<Partial<Form>>({});
  const [loading, setLoading] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found: Partial<Form> = {};
    if (form.name.trim().length < 2) found.name = 'Enter your name';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) found.email = 'Enter a valid email';
    if (!/^[6-9]\d{9}$/.test(form.phone)) found.phone = 'Enter a 10-digit mobile number';
    if (form.password.length < 8) found.password = 'Use at least 8 characters';
    setErrors(found);
    if (Object.keys(found).length) return;
    // Mock: real sign-up will call /api/auth/register (role = customer).
    setLoading(true);
    setTimeout(() => navigate('/'), 800);
  };

  return (
    <AuthCard
      title="Create your account"
      subtitle="It takes less than a minute"
      footer={<>Already have an account? <Link to="/login" className="font-medium text-primary hover:underline">Sign in</Link></>}
    >
      <form onSubmit={submit} noValidate className="space-y-4">
        <Field label="Full name" name="name" autoComplete="name"
          value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
        <Field label="Email" name="email" type="email" autoComplete="email"
          value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
        <Field label="Mobile number" name="phone" type="tel" inputMode="numeric" maxLength={10} autoComplete="tel-national"
          value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })} error={errors.phone} />
        <PasswordField label="Password" name="password" autoComplete="new-password"
          value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} error={errors.password} />
        <Button type="submit" size="lg" full disabled={loading}>
          {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Creating account…</> : 'Create account'}
        </Button>
      </form>
    </AuthCard>
  );
}
