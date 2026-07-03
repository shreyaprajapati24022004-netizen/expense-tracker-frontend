import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const { data } = await axios.post('/auth/login', form);
      login(data); navigate('/dashboard');
    } catch (err) { setError(err.response?.data?.message || 'Login failed'); }
    finally { setLoading(false); }
  };

  const inp = { width: '100%', padding: '11px 14px', border: '1px solid #E8D5E8', borderRadius: 10, fontSize: 14, outline: 'none', background: '#FBF7FC', color: '#2D1B33', fontFamily: 'Inter,sans-serif' };

  return (
    <div style={{ minHeight: '100vh', background: '#F5EFF8', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ display: 'flex', width: '100%', maxWidth: 860, background: '#fff', borderRadius: 22, border: '1px solid #EDD9E8', overflow: 'hidden', boxShadow: '0 8px 40px rgba(93,60,100,0.1)' }}>

        {/* Left panel */}
        <div style={{ width: '44%', background: 'linear-gradient(160deg,#0C0420 0%,#2D1040 50%,#5D3C64 100%)', padding: '48px 36px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: 'rgba(211,145,176,0.08)' }} />
          <div style={{ position: 'absolute', bottom: -40, left: -40, width: 180, height: 180, borderRadius: '50%', background: 'rgba(159,100,134,0.1)' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 40 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#9F6486,#D391B0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>💰</div>
              <span style={{ fontWeight: 700, fontSize: 17, color: '#F5EFF8' }}>ExpenseIQ</span>
            </div>
            <h2 style={{ fontSize: 26, fontWeight: 700, color: '#F5EFF8', lineHeight: 1.3, marginBottom: 12 }}>Track every rupee,<br />reach every goal.</h2>
            <p style={{ fontSize: 14, color: 'rgba(211,145,176,0.7)', lineHeight: 1.7 }}>A beautiful, simple way to stay on top of your finances.</p>
          </div>
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {['Smart spending insights', 'Budget alerts & tracking', 'Beautiful monthly reports'].map(t => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(211,145,176,0.1)', borderRadius: 10, padding: '10px 14px', border: '1px solid rgba(211,145,176,0.15)' }}>
                <span style={{ color: '#D391B0', fontSize: 13 }}>✓</span>
                <span style={{ fontSize: 13, color: 'rgba(245,239,248,0.8)' }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right form */}
        <div style={{ flex: 1, padding: '48px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: '#2D1B33', marginBottom: 4 }}>Welcome back</h2>
          <p style={{ fontSize: 13, color: '#9F6486', marginBottom: 28 }}>Sign in to your account</p>

          {error && <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 10, padding: '10px 14px', marginBottom: 16, color: '#DC2626', fontSize: 13 }}>{error}</div>}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { f: 'email', l: 'Email', t: 'email', ph: 'you@example.com' },
              { f: 'password', l: 'Password', t: 'password', ph: '••••••••' }
            ].map(({ f, l, t, ph }) => (
              <div key={f}>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: '#5D3C64', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{l}</label>
                <input type={t} placeholder={ph} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} required style={inp}
                  onFocus={e => e.target.style.borderColor = '#9F6486'}
                  onBlur={e => e.target.style.borderColor = '#E8D5E8'} />
              </div>
            ))}
            <button type="submit" disabled={loading}
              style={{ width: '100%', padding: 13, background: loading ? '#C9A0BC' : 'linear-gradient(135deg,#9F6486,#D391B0)', color: '#fff', border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', marginTop: 4 }}>
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: 13, color: '#9F6486', marginTop: 20 }}>
            No account? <Link to="/register" style={{ color: '#5D3C64', fontWeight: 700, textDecoration: 'none' }}>Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}