import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/Auth/AuthLayout';
import AuthInput from '../../components/Auth/AuthInput';
import PasswordInput from '../../components/Auth/PasswordInput';
import { useAuth } from '../../context/AuthContext';
import styles from './Login.module.css';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '', rememberMe: false });
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(location.state?.registered ? 'Account created successfully. Please sign in.' : '');
  const [submitting, setSubmitting] = useState(false);

  const update = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.email.trim()) nextErrors.email = 'Enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Enter a valid email address.';
    if (!form.password) nextErrors.password = 'Enter your password.';
    setErrors(nextErrors);
    setNotice('');
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    try {
      await login(form);
      navigate(location.state?.from || '/', { replace: true });
    } catch (error) {
      setNotice(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Welcome back"
      title="Continue your journey"
      description="Sign in to pick up your saved places, trips and travel ideas."
      footer={
        <p className={styles.switchText}>
          New to NOMAD? <Link to="/register">Create an account</Link>
        </p>
      }
    >
      {notice && <div className={location.state?.registered ? styles.success : styles.notice} role="status">{notice}</div>}
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <AuthInput
          id="login-email"
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          maxLength={254}
          value={form.email}
          onChange={update}
          error={errors.email}
          placeholder="you@example.com"
        />
        <PasswordInput
          id="login-password"
          name="password"
          label="Password"
          autoComplete="current-password"
          maxLength={128}
          value={form.password}
          onChange={update}
          error={errors.password}
          placeholder="Your password"
        />
        <div className={styles.options}>
          <label className={styles.check}>
            <input type="checkbox" name="rememberMe" checked={form.rememberMe} onChange={update} />
            <span>Remember me</span>
          </label>
          <a href="mailto:support@nomad.example?subject=Password%20reset%20request">Forgot password?</a>
        </div>
        <button className={styles.submit} type="submit" disabled={submitting}>
          {submitting ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </AuthLayout>
  );
}
