import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import Sidebar from '../components/Sidebar';

const CATS = ['Food','Transport','Shopping','Entertainment','Health','Utilities','Education','Other'];
const CAT_ICON = { Food:'🍔',Transport:'🚗',Shopping:'🛍️',Entertainment:'🎬',Health:'💊',Utilities:'💡',Education:'📚',Other:'📦' };
const card = { background:'#fff', borderRadius:14, border:'1px solid #EDD9E8' };

export default function AddExpense() {
  const [tab, setTab]     = useState('expense');
  const [form, setForm]   = useState({ title:'', amount:'', category:'Food', date:'', notes:'' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      await axios.post('/expenses', { ...form, type: tab });
      setSuccess(true);
      setTimeout(() => navigate('/expenses'), 1200);
    } catch (err) { setError(err.response?.data?.message || 'Failed to add'); }
    finally { setLoading(false); }
  };

  const inp = { width:'100%', padding:'11px 14px', border:'1px solid #E8D5E8', borderRadius:10, fontSize:14, outline:'none', background:'#FBF7FC', color:'#2D1B33', fontFamily:'Inter,sans-serif' };

  return (
    <div style={{ display:'flex', background:'#F5EFF8', minHeight:'100vh' }}>
      <Sidebar />
      <main style={{ marginLeft:220, flex:1, minHeight:'100vh' }}>

        <header style={{ background:'#fff', borderBottom:'1px solid #EDD9E8', padding:'0 28px', height:60, display:'flex', alignItems:'center', position:'sticky', top:0, zIndex:50 }}>
          <div>
            <h1 style={{ fontSize:16, fontWeight:700, color:'#2D1B33' }}>Add transaction</h1>
            <p style={{ fontSize:11, color:'#9F6486' }}>Log a new expense or income</p>
          </div>
        </header>

        <div style={{ padding:'24px 28px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, alignItems:'start' }}>

          {/* Form card */}
          <div style={{ ...card, overflow:'hidden' }}>
            <div style={{ display:'flex', borderBottom:'1px solid #EDD9E8' }}>
              {['expense','income'].map(t => (
                <button key={t} onClick={() => setTab(t)}
                  style={{ flex:1, padding:'14px', border:'none', cursor:'pointer', fontWeight:600, fontSize:13, transition:'all 0.2s',
                    background: tab===t ? (t==='expense'?'#FDF0F7':'#ECFDF5') : '#fff',
                    color:      tab===t ? (t==='expense'?'#9F6486':'#059669') : '#C4A0B8',
                    borderBottom: tab===t ? `2px solid ${t==='expense'?'#9F6486':'#059669'}` : '2px solid transparent' }}>
                  {t==='expense' ? '💸 Expense' : '💰 Income'}
                </button>
              ))}
            </div>

            <div style={{ padding:'22px' }}>
              {error   && <div style={{ background:'#FEF2F2', border:'1px solid #FECACA', borderRadius:9, padding:'10px 14px', marginBottom:14, color:'#DC2626', fontSize:13 }}>{error}</div>}
              {success && <div style={{ background:'#ECFDF5', border:'1px solid #A7F3D0', borderRadius:9, padding:'10px 14px', marginBottom:14, color:'#059669', fontSize:13 }}>✅ Added! Redirecting…</div>}

              <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:14 }}>
                <div>
                  <label style={{ display:'block', fontSize:11, fontWeight:600, color:'#5D3C64', marginBottom:5, textTransform:'uppercase', letterSpacing:'0.05em' }}>Title</label>
                  <input style={inp} placeholder="e.g. Lunch, Netflix…" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required
                    onFocus={e=>e.target.style.borderColor='#9F6486'} onBlur={e=>e.target.style.borderColor='#E8D5E8'}/>
                </div>

                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
                  <div>
                    <label style={{ display:'block', fontSize:11, fontWeight:600, color:'#5D3C64', marginBottom:5, textTransform:'uppercase', letterSpacing:'0.05em' }}>Amount (₹)</label>
                    <input style={inp} type="number" placeholder="0" min="0" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})} required
                      onFocus={e=>e.target.style.borderColor='#9F6486'} onBlur={e=>e.target.style.borderColor='#E8D5E8'}/>
                  </div>
                  <div>
                    <label style={{ display:'block', fontSize:11, fontWeight:600, color:'#5D3C64', marginBottom:5, textTransform:'uppercase', letterSpacing:'0.05em' }}>Date</label>
                    <input style={inp} type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required
                      onFocus={e=>e.target.style.borderColor='#9F6486'} onBlur={e=>e.target.style.borderColor='#E8D5E8'}/>
                  </div>
                </div>

                {tab==='expense' && (
                  <div>
                    <label style={{ display:'block', fontSize:11, fontWeight:600, color:'#5D3C64', marginBottom:8, textTransform:'uppercase', letterSpacing:'0.05em' }}>Category</label>
                    <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:8 }}>
                      {CATS.map(cat => (
                        <button key={cat} type="button" onClick={() => setForm({...form,category:cat})}
                          style={{ padding:'10px 4px', border:`1.5px solid ${form.category===cat?'#9F6486':'#E8D5E8'}`, borderRadius:10,
                            background: form.category===cat?'#FDF0F7':'#FBF7FC', cursor:'pointer', transition:'all 0.15s',
                            display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
                          <span style={{ fontSize:18 }}>{CAT_ICON[cat]}</span>
                          <span style={{ fontSize:10, fontWeight:600, color: form.category===cat?'#9F6486':'#C4A0B8' }}>{cat}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label style={{ display:'block', fontSize:11, fontWeight:600, color:'#5D3C64', marginBottom:5, textTransform:'uppercase', letterSpacing:'0.05em' }}>
                    Notes <span style={{color:'#C4A0B8',fontWeight:400,textTransform:'none'}}>(optional)</span>
                  </label>
                  <textarea style={{ ...inp, resize:'none', height:72 }} placeholder="Any additional details…"
                    value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}
                    onFocus={e=>e.target.style.borderColor='#9F6486'} onBlur={e=>e.target.style.borderColor='#E8D5E8'}/>
                </div>

                <button type="submit" disabled={loading}
                  style={{ width:'100%', padding:13, background: loading?'#C9A0BC':'linear-gradient(135deg,#9F6486,#D391B0)', color:'#fff', border:'none', borderRadius:10, fontSize:14, fontWeight:600, cursor: loading?'not-allowed':'pointer', marginTop:2 }}>
                  {loading ? 'Adding…' : `Add ${tab==='expense'?'expense':'income'}`}
                </button>
              </form>
            </div>
          </div>

          {/* Side tips */}
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <div style={{ ...card, padding:'22px' }}>
              <p style={{ fontWeight:600, fontSize:13, color:'#2D1B33', marginBottom:14 }}>💡 Tips</p>
              {[
                { icon:'🎯', title:'Be specific', desc:'Use clear names like "Zomato lunch" not just "food"' },
                { icon:'📅', title:'Log daily',   desc:'Track on the same day for accurate records' },
                { icon:'🏷️', title:'Right category', desc:'Good categories = better spending analysis' },
              ].map(({ icon, title, desc }) => (
                <div key={title} style={{ display:'flex', gap:10, marginBottom:14 }}>
                  <span style={{ fontSize:18, flexShrink:0 }}>{icon}</span>
                  <div>
                    <p style={{ fontWeight:600, fontSize:12, color:'#2D1B33' }}>{title}</p>
                    <p style={{ fontSize:11, color:'#9F6486', marginTop:2, lineHeight:1.5 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background:'linear-gradient(135deg,#0C0420,#2D1040)', borderRadius:14, padding:'22px', border:'1px solid #3D2050' }}>
              <p style={{ fontSize:11, color:'#D391B0', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:8 }}>Did you know?</p>
              <p style={{ fontSize:13, color:'rgba(245,239,248,0.8)', lineHeight:1.7 }}>People who track their daily expenses save on average 20% more per month. Keep it up! 💜</p>
            </div>

            <div style={{ background:'#FDF0F7', borderRadius:14, border:'1px solid #EDD9E8', padding:'22px' }}>
              <p style={{ fontSize:11, color:'#9F6486', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:8 }}>Budget tip</p>
              <p style={{ fontSize:13, color:'#5D3C64', lineHeight:1.7 }}>Set a budget for your top categories to avoid overspending. Visit the Budget page to get started.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}