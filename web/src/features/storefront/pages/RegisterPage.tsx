import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/Button';
import Field from '../../../components/Field';
import { isEmail } from '../../../lib/validate';
import AuthCard from '../components/AuthCard';
import PasswordField from '../components/PasswordField';

type Form = { name: string; email: string; password: string };

export default function RegisterPage() {
  const [form, setForm] = useState<Form>({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<Partial<Form>>({});
  const [done, setDone] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    const found: Partial<Form> = {};
    if (form.name.trim().length < 2) found.name = 'Enter your name';
    if (!isEmail(form.email)) found.email = 'Enter a valid email';
    if (form.password.length < 8) found.password = 'Use at least 8 characters';
    setErrors(found);
    setDone(Object.keys(found).length === 0);
  }

  const set = (k: keyof Form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  return (
    <AuthCard
      title="Create your account"
      subtitle="Faster checkout and order tracking."
      footer={<>Already have an account? <Link to="/login" className="font-semibold text-primary hover:underline">Sign in</Link></>}
    >
      <form onSubmit={submit} noValidate className="space-y-4">
        <Field label="Full name" name="name" autoComplete="name" value={form.name} onChange={set('name')} error={errors.name} />
        <Field label="Email" name="email" type="email" autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} />
        <PasswordField label="Password" name="password" autoComplete="new-password" value={form.password} onChange={set('password')} error={errors.password} />
        {done && <p className="rounded-control bg-secondary-soft p-3 text-sm">Preview only: accounts will be saved once the backend is connected.</p>}
        <Button type="submit" className="w-full">Create account</Button>
      </form>
    </AuthCard>
  );
}
