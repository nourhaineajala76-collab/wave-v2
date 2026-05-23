import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

export default function Login() {
  const { login, register, user } = useAuth();
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) { window.location.href = '/'; return null; }

  async function handle() {
    setError(''); setLoading(true);
    try {
      if (mode === 'register') await register(username, email, password);
      else await login(email, password);
      window.location.href = '/';
    } catch (e) {
      setError(e.message || 'Something went wrong');
    }
    setLoading(false);
  }

  const inp = {
    width: '100%', display: 'block', marginBottom: '12px',
    padding: '12px 16px', borderRadius: '8px', fontSize: '14px',
    background: 'rgba(255,255,255,0.08)', color: 'white',
    border: '1px solid rgba(255,255,255,0.2)', outline: 'none',
    boxSizing: 'border-box', fontFamily: 'inherit'
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '40px', width: '100%', maxWidth: '380px', margin: '0 20px' }}>
        <h2 style={{ color: 'white', fontSize: '28px', fontWeight: 800, marginBottom: '8px', fontFamily: 'Syne, sans-serif' }}>
          {mode === 'register' ? 'Create account' : 'Welcome back'}
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '14px', marginBottom: '28px' }}>
          {mode === 'register' ? 'Join Wave today' : 'Log in to Wave'}
        </p>
        {error && <div style={{ background: 'rgba(220,50,50,0.15)', border: '1px solid rgba(220,50,50,0.3)', borderRadius: '8px', padding: '10px 14px', marginBottom: '16px', color: '#ff7070', fontSize: '13px' }}>{error}</div>}
        {mode === 'register' && <input style={inp} placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />}
        <input style={inp} placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
        <input style={inp} placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === 'Enter' && handle()} />
        <button onClick={handle} disabled={loading} style={{ width: '100%', padding: '14px', background: '#e8b84b', color: '#0a0a0f', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 700, cursor: 'pointer', marginTop: '8px', fontFamily: 'inherit' }}>
          {loading ? 'Please wait...' : (mode === 'register' ? 'Create account' : 'Log in')}
        </button>
        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <span onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }} style={{ color: '#e8b84b', cursor: 'pointer', fontWeight: 600 }}>
            {mode === 'login' ? 'Register' : 'Log in'}
          </span>
        </p>
      </div>
    </div>
  );
}
