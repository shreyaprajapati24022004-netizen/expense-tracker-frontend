import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const { data } = await axios.post('/auth/register', form);
      login(data); navigate('/dashboard');
    } catch (err) { setError(err.response?.data?.message || 'Registration failed'); }
    finally { setLoading(false); }
  };

  const inp = { width: '100%', padding: '11px 14px', border: '1px solid #E8D5E8', borderRadius: 10, fontSize: 14, outline: 'none', background: '#FBF7FC', color: '#2D1B33', fontFamily: 'Inter,sans-serif' };

  return (
    <div style={{ minHeight: '100vh', background: '#F5EFF8', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ width: '100%', maxWidth: 440, background: '#fff', borderRadius: 22, border: '1px solid #EDD9E8', padding: '40px 36px', boxShadow: '0 8px 40px rgba(93,60,100,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: 'linear-gradient(135deg,#9F6486,#D391B0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15 }}>💰</div>
          <span style={{ fontWeight: 700, fontSize: 15, color: '#2D1B33' }}>ExpenseIQ</span>
        </div>

        <h2 style={{ fontSize: 22, fontWeight: 700, color: '#2D1B33', marginBottom: 4 }}>Create account</h2>
        <p style={{ fontSize: 13, color: '#9F6486', marginBottom: 24 }}>Start tracking your finances today</p>

        {error && <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 10, padding: '10px 14px', marginBottom: 16, color: '#DC2626', fontSize: 13 }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            { f: 'name', l: 'Full name', t: 'text', ph: 'Shreya Prajapati' },
            { f: 'email', l: 'Email', t: 'email', ph: 'you@example.com' },
            { f: 'password', l: 'Password', t: 'password', ph: 'Min 6 characters' }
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
            {loading ? 'Creating…' : 'Create account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: 13, color: '#9F6486', marginTop: 20 }}>
          Have an account? <Link to="/login" style={{ color: '#5D3C64', fontWeight: 700, textDecoration: 'none' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}