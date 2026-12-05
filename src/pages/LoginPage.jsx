import { useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router';
import clsx from 'clsx';
import Button from '@/components/ui/Button';
import { Input } from '@/components/ui/FormField';
import { Alert } from '@/components/ui/States';
import { useAuth } from '@/features/auth/AuthContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(mode, values) {
  const errors = {};
  if (mode === 'register' && values.name.trim().length < 2) errors.name = 'Enter your name';
  if (!EMAIL.test(values.email.trim())) errors.email = 'Enter a valid email';
  if (mode === 'login' && !values.password) errors.password = 'Enter your password';
  if (mode === 'register' && !/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(values.password)) {
    errors.password = 'At least 8 characters, with a letter and a number';
  }
  return errors;
}

const LoginPage = () => {
  const { login, register, isAuthenticated } = useAuth();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [mode, setMode] = useState(params.get('mode') === 'register' ? 'register' : 'login');
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  const formRef = useRef(null);
  useDocumentTitle(mode === 'login' ? 'Log in' : 'Create account');

  // Only allow redirects inside this site (never to another domain)
  const redirect = params.get('redirect')?.startsWith('/') ? params.get('redirect') : '/';

  useEffect(() => {
    if (Object.keys(errors).length) formRef.current?.querySelector('[aria-invalid="true"]')?.focus();
  }, [errors]);

  if (isAuthenticated && !loading) return <Navigate to={redirect} replace />;

  const change = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors(({ [field]: _removed, ...rest }) => rest);
  };

  const switchMode = (next) => {
    setMode(next);
    setErrors({});
    setFormError('');
  };

  const submit = async (event) => {
    event.preventDefault();
    const found = validate(mode, values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setLoading(true);
    setFormError('');
    try {
      if (mode === 'login') await login({ email: values.email, password: values.password });
      else await register(values);
      navigate(redirect, { replace: true });
    } catch (error) {
      setFormError(error.message);
      if (error.fieldErrors) setErrors(error.fieldErrors);
    } finally {
      setLoading(false);
    }
  };

  const tab = (active) =>
    clsx(
      'h-11 flex-1 cursor-pointer rounded-lg text-[15px] font-semibold',
      active ? 'bg-paper shadow-sm' : 'text-muted hover:text-ink',
    );

  return (
    <div className="mx-auto flex max-w-md flex-col gap-6 px-4 py-12">
      <div className="flex flex-col gap-2 text-center">
        <h1 className="text-3xl font-bold">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
        {redirect === '/checkout' && (
          <p className="text-body">Log in or sign up to finish your order. Your cart is saved.</p>
        )}
      </div>

      <div className="bg-surface flex gap-1 rounded-xl p-1" role="group" aria-label="Choose login or sign up">
        <button
          type="button"
          className={tab(mode === 'login')}
          aria-pressed={mode === 'login'}
          onClick={() => switchMode('login')}
        >
          Log in
        </button>
        <button
          type="button"
          className={tab(mode === 'register')}
          aria-pressed={mode === 'register'}
          onClick={() => switchMode('register')}
        >
          Sign up
        </button>
      </div>

      <form
        ref={formRef}
        noValidate
        onSubmit={submit}
        className="border-line flex flex-col gap-4 rounded-2xl border p-6"
      >
        {formError && <Alert>{formError}</Alert>}
        {mode === 'register' && (
          <Input
            label="Name"
            required
            autoComplete="name"
            value={values.name}
            onChange={change('name')}
            error={errors.name}
          />
        )}
        <Input
          label="Email"
          type="email"
          required
          autoComplete="email"
          value={values.email}
          onChange={change('email')}
          error={errors.email}
        />
        <Input
          label="Password"
          type="password"
          required
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          hint={mode === 'register' ? 'At least 8 characters, with a letter and a number' : undefined}
          value={values.password}
          onChange={change('password')}
          error={errors.password}
        />
        <Button type="submit" size="lg" fullWidth isLoading={loading}>
          {mode === 'login' ? 'Log in' : 'Create account'}
        </Button>
      </form>

      <p className="bg-brand-50 text-brand-800 rounded-lg px-4 py-3 text-sm">
        Demo shopper: <strong>shopper@openaisle.dev</strong> / <strong>Shopper@12345</strong>
      </p>
    </div>
  );
};

export default LoginPage;
