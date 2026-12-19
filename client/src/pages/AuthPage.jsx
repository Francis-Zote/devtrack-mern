import { useState } from 'react';
import { Navigate, useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/" replace />;
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('');
    try {
      if (isRegister) await register(form.name, form.email, form.password);
      else await login(form.email, form.password);
      navigate(location.state?.from || '/', { replace: true });
    } catch (err) { setError(err.response?.data?.message || 'Unable to continue. Check the API connection.'); }
    finally { setBusy(false); }
  }
  return <div className="auth-screen">
    <div className="auth-brand"><span className="brand-mark">D</span> devtrack</div>
    <form className="auth-card" onSubmit={submit}>
      <div className="eyebrow">YOUR DEVELOPMENT WORKSPACE</div>
      <h1>{isRegister ? 'Create your account' : 'Welcome back'}</h1>
      <p className="muted">{isRegister ? 'Set up your workspace and get organized.' : 'Sign in to continue to your workspace.'}</p>
      {error && <div className="alert">{error}</div>}
      {isRegister && <label>Full name<input name="name" value={form.name} onChange={change} required minLength="2" maxLength="60" placeholder="Your name"/></label>}
      <label>Email address<input type="email" name="email" value={form.email} onChange={change} required placeholder="you@example.com"/></label>
      <label>Password<input type="password" name="password" value={form.password} onChange={change} required minLength="8" placeholder="At least 8 characters"/></label>
      <button className="button button-primary auth-submit" disabled={busy}>{busy ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in'}</button>
      <p className="auth-switch">{isRegister ? 'Already have an account?' : "Don't have an account?"} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Sign in' : 'Create account'}</Link></p>
    </form>
    <div className="auth-foot">Plan clearly. Build consistently.</div>
  </div>;
}
