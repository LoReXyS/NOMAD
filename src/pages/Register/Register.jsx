import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/Auth/AuthLayout';
import AuthInput from '../../components/Auth/AuthInput';
import PasswordInput from '../../components/Auth/PasswordInput';
import { useAuth } from '../../context/AuthContext';
import styles from './Register.module.css';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function passwordStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;
  if (score <= 1) return { score, label: 'Weak' };
  if (score === 2) return { score, label: 'Fair' };
  if (score === 3) return { score, label: 'Good' };
  return { score, label: 'Strong' };
}

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    terms: false,
  });
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const strength = passwordStrength(form.password);

  const update = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Enter your full name.';
    if (!form.email.trim()) nextErrors.email = 'Enter your email address.';
    else if (!emailPattern.test(form.email)) nextErrors.email = 'Enter a valid email address.';
    if (!form.password) nextErrors.password = 'Create a password.';
    else if (form.password.length < 8) nextErrors.password = 'Password must contain at least 8 characters.';
    if (!form.confirmPassword) nextErrors.confirmPassword = 'Confirm your password.';
    else if (form.confirmPassword !== form.password) nextErrors.confirmPassword = 'Passwords do not match.';
    if (!form.terms) nextErrors.terms = 'Accept the terms to create your account.';
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setNotice('');
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    try {
      await register(form);
      setNotice('Account created successfully. Redirecting you to sign in…');
      window.setTimeout(() => navigate('/login', { replace: true, state: { registered: true } }), 700);
    } catch (error) {
      setNotice(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Join NOMAD"
      title="Create your account"
      description="Save favorite stays, plan thoughtful itineraries and keep every journey in one place."
      footer={
        <p className={styles.switchText}>
          Already a member? <Link to="/login">Sign in</Link>
        </p>
      }
    >
      {notice && <div className={notice.startsWith('Account') ? styles.success : styles.notice} role="status">{notice}</div>}
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <AuthInput id="register-name" name="name" label="Full name" autoComplete="name" maxLength={80} value={form.name} onChange={update} error={errors.name} placeholder="Your full name" />
        <AuthInput id="register-email" name="email" label="Email" type="email" autoComplete="email" maxLength={254} value={form.email} onChange={update} error={errors.email} placeholder="you@example.com" />
        <PasswordInput id="register-password" name="password" label="Password" autoComplete="new-password" maxLength={128} value={form.password} onChange={update} error={errors.password} placeholder="At least 8 characters" />
        {form.password && (
          <div className={styles.strength} aria-label={`Password strength: ${strength.label}`}>
            <div className={styles.strengthBars}>
              {[1, 2, 3, 4].map((level) => (
                <span key={level} className={level <= strength.score ? styles[`level${strength.score}`] : ''} />
              ))}
            </div>
            <small>{strength.label}</small>
          </div>
        )}
        <PasswordInput id="register-confirm" name="confirmPassword" label="Confirm password" autoComplete="new-password" maxLength={128} value={form.confirmPassword} onChange={update} error={errors.confirmPassword} placeholder="Repeat your password" />
        <div>
          <label className={styles.check}>
            <input type="checkbox" name="terms" checked={form.terms} onChange={update} />
            <span>I agree to the Terms and Conditions and Privacy Policy.</span>
          </label>
          {errors.terms && <p className={styles.termError} role="alert">{errors.terms}</p>}
        </div>
        <button className={styles.submit} type="submit" disabled={submitting}>
          {submitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>
    </AuthLayout>
  );
}
