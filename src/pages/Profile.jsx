import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';

const card = { background:'#fff', borderRadius:14, border:'1px solid #EDD9E8', padding:'22px' };

export default function Profile() {
  const { user } = useAuth();
  const [name, setName]   = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [saved, setSaved] = useState(false);

  const inp = { width:'100%', padding:'11px 14px', border:'1px solid #E8D5E8', borderRadius:10, fontSize:14, outline:'none', background:'#FBF7FC', color:'#2D1B33', fontFamily:'Inter,sans-serif' };

  return (
    <div style={{ display:'flex', background:'#F5EFF8', minHeight:'100vh' }}>
      <Sidebar />
      <main style={{ marginLeft:220, flex:1 }}>

        <header style={{ background:'#fff', borderBottom:'1px solid #EDD9E8', padding:'0 28px', height:60, display:'flex', alignItems:'center', position:'sticky', top:0, zIndex:50 }}>
          <div>
            <h1 style={{ fontSize:16, fontWeight:700, color:'#2D1B33' }}>Profile</h1>
            <p style={{ fontSize:11, color:'#9F6486' }}>Manage your account settings</p>
          </div>
        </header>

        <div style={{ padding:'24px 28px', display:'grid', gridTemplateColumns:'1fr 2fr', gap:20, alignItems:'start' }}>

          {/* Avatar */}
          <div style={{ ...card, textAlign:'center' }}>
            <div style={{ width:72, height:72, borderRadius:'50%', background:'linear-gradient(135deg,#9F6486,#D391B0)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:700, fontSize:28, margin:'0 auto 12px' }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <p style={{ fontWeight:700, fontSize:15, color:'#2D1B33' }}>{user?.name}</p>
            <p style={{ fontSize:12, color:'#9F6486', marginTop:3 }}>{user?.email}</p>
            <div style={{ display:'inline-block', marginTop:10, background:'#F5EFF8', color:'#9F6486', fontSize:11, fontWeight:600, padding:'3px 14px', borderRadius:20, border:'1px solid #EDD9E8' }}>
              💜 Free plan
            </div>
            <div style={{ marginTop:20, padding:'16px', background:'linear-gradient(135deg,#0C0420,#2D1040)', borderRadius:10 }}>
              <p style={{ fontSize:11, color:'rgba(211,145,176,0.6)', marginBottom:4 }}>Member since</p>
              <p style={{ fontSize:15, fontWeight:700, color:'#F5EFF8' }}>2024</p>
            </div>
          </div>

          {/* Forms */}
          <div style={{ display:'flex', flexDirection:'column', gap:18 }}>

            <div style={card}>
              <p style={{ fontWeight:600, fontSize:14, color:'#2D1B33', marginBottom:18 }}>Personal information</p>
              {saved && <div style={{ background:'#ECFDF5', border:'1px solid #A7F3D0', borderRadius:9, padding:'10px 14px', marginBottom:14, color:'#059669', fontSize:13 }}>✅ Changes saved!</div>}
              <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
                <div>
                  <label style={{ display:'block', fontSize:11, fontWeight:600, color:'#5D3C64', marginBottom:5, textTransform:'uppercase', letterSpacing:'0.05em' }}>Full name</label>
                  <input style={inp} value={name} onChange={e => setName(e.target.value)}
                    onFocus={e=>e.target.style.borderColor='#9F6486'} onBlur={e=>e.target.style.borderColor='#E8D5E8'}/>
                </div>
                <div>
                  <label style={{ display:'block', fontSize:11, fontWeight:600, color:'#5D3C64', marginBottom:5, textTransform:'uppercase', letterSpacing:'0.05em' }}>Email address</label>
                  <input style={inp} value={email} onChange={e => setEmail(e.target.value)}
                    onFocus={e=>e.target.style.borderColor='#9F6486'} onBlur={e=>e.target.style.borderColor='#E8D5E8'}/>
                </div>
                <button onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 3000); }}
                  style={{ padding:'11px', background:'linear-gradient(135deg,#9F6486,#D391B0)', color:'#fff', border:'none', borderRadius:10, fontSize:13, fontWeight:600, cursor:'pointer' }}>
                  Save changes
                </button>
              </div>
            </div>

            <div style={card}>
              <p style={{ fontWeight:600, fontSize:14, color:'#2D1B33', marginBottom:18 }}>Change password</p>
              <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
                {['Current password','New password','Confirm password'].map(label => (
                  <div key={label}>
                    <label style={{ display:'block', fontSize:11, fontWeight:600, color:'#5D3C64', marginBottom:5, textTransform:'uppercase', letterSpacing:'0.05em' }}>{label}</label>
                    <input type="password" style={inp} placeholder="••••••••"
                      onFocus={e=>e.target.style.borderColor='#9F6486'} onBlur={e=>e.target.style.borderColor='#E8D5E8'}/>
                  </div>
                ))}
                <button style={{ padding:'11px', background:'#0C0420', color:'#D391B0', border:'none', borderRadius:10, fontSize:13, fontWeight:600, cursor:'pointer' }}>
                  Update password
                </button>
              </div>
            </div>

            <div style={{ ...card, border:'1px solid #FECACA' }}>
              <p style={{ fontWeight:600, fontSize:14, color:'#DC2626', marginBottom:6 }}>⚠️ Danger zone</p>
              <p style={{ fontSize:12, color:'#9F6486', marginBottom:14 }}>Permanently delete your account and all data. This cannot be undone.</p>
              <button style={{ padding:'9px 18px', background:'#FEF2F2', color:'#DC2626', border:'1px solid #FECACA', borderRadius:9, fontSize:12, fontWeight:600, cursor:'pointer' }}>
                Delete account
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}