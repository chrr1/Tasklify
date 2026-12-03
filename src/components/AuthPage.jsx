import { useState } from 'react';
import { Icon } from './Icon';
import { isSupabaseConfigured } from '../lib/supabase';
import {
  registerWithEmail,
  signInDemo,
  signInWithEmail,
} from '../lib/taskService';

export function AuthPage({ theme, onToggleTheme, onAuthSuccess }) {
  const [mode, setMode] = useState('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const isDark = theme === 'dark';

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
    setNotice('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');
    setLoading(true);

    try {
      if (mode === 'login') {
        const user = await signInWithEmail({ email, password });
        onAuthSuccess(user);
      } else {
        const { user, needsEmailConfirm } = await registerWithEmail({
          fullName,
          email,
          password,
        });
        if (needsEmailConfirm) {
          setNotice(
            'Akun berhasil dibuat! Cek email kamu untuk konfirmasi sebelum masuk.'
          );
          setMode('login');
        } else if (user) {
          onAuthSuccess(user);
        }
      }
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    try {
      const user = await signInDemo();
      onAuthSuccess(user);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <button
        type="button"
        className="ib auth-theme-btn"
        onClick={onToggleTheme}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title={isDark ? 'Light Mode' : 'Dark Mode'}
      >
        <Icon name={isDark ? 'sun' : 'moon'} size={15} />
      </button>

      <div className="auth-card">
        <div className="auth-brand">
          <img
            src="/assets/logo.jpg"
            alt="Tasklify Logo"
            className="logo-img"
          />
          <div>
            <b>
              Tasklify <span className="pro">Personal</span>
            </b>
            <small>Daily · Campus · Work</small>
          </div>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={`auth-tab${mode === 'login' ? ' on' : ''}`}
            onClick={() => switchMode('login')}
          >
            Masuk
          </button>
          <button
            type="button"
            className={`auth-tab${mode === 'register' ? ' on' : ''}`}
            onClick={() => switchMode('register')}
          >
            Daftar
          </button>
        </div>

        <h1>
          {mode === 'login' ? 'Masuk ke Akunmu' : 'Buat Akun Baru'}
        </h1>
        <p className="auth-sub">
          {mode === 'login'
            ? 'Kelola tugas harian, deadline kampus, dan pekerjaanmu dengan rapi.'
            : 'Mulai atur semua aktivitas harian, kampus, dan kerja dalam satu tempat.'}
        </p>

        {error && <div className="auth-alert err">{error}</div>}
        {notice && <div className="auth-alert ok">{notice}</div>}

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div className="field">
              <label htmlFor="auth-name">Nama Lengkap</label>
              <input
                id="auth-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="David Johnson"
                required
              />
            </div>
          )}

          <div className="field">
            <label htmlFor="auth-email">Email</label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="auth-pass">Password</label>
            <input
              id="auth-pass"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              minLength={6}
              required
            />
          </div>

          <button type="submit" className="pbtn auth-submit" disabled={loading}>
            {loading
              ? 'Memproses...'
              : mode === 'login'
                ? 'Masuk'
                : 'Daftar Sekarang'}
          </button>
        </form>

        {!isSupabaseConfigured && (
          <>
            <div className="auth-divider">
              <span>atau</span>
            </div>
            <button
              type="button"
              className="btn-ghost auth-demo-btn"
              onClick={handleDemoLogin}
              disabled={loading}
            >
              Masuk Cepat (Mode Demo Lokal)
            </button>
          </>
        )}

        
      </div>
    </div>
  );
}
