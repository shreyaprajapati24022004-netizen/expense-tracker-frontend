import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import axios from '../api/axios';

const CATS = ['Food','Transport','Shopping','Entertainment','Health','Utilities','Education','Other'];
const CAT_COLOR = { Food:'#F97316',Transport:'#8B5CF6',Shopping:'#EC4899',Entertainment:'#06B6D4',Health:'#10B981',Utilities:'#F59E0B',Education:'#3B82F6',Other:'#9F6486' };
const CAT_ICON  = { Food:'🍔',Transport:'🚗',Shopping:'🛍️',Entertainment:'🎬',Health:'💊',Utilities:'💡',Education:'📚',Other:'📦' };
const card = { background:'#fff', borderRadius:14, border:'1px solid #EDD9E8' };

export default function Budget() {
  const [budgets, setBudgets] = useState(() => {
    try { return JSON.parse(localStorage.getItem('budgets') || '{}'); } catch { return {}; }
  });
  const [category, setCategory] = useState('Food');
  const [limit, setLimit]       = useState('');
  const [expenses, setExpenses] = useState([]);

  useEffect(() => { axios.get('/expenses').then(({ data }) => setExpenses(data)); }, []);

  const now = new Date();
  const thisMonth = expenses.filter(e => {
    const d = new Date(e.date);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const spentByCat = thisMonth.reduce((acc, e) => { acc[e.category] = (acc[e.category]||0) + e.amount; return acc; }, {});

  const handleSet = () => {
    if (!limit || isNaN(limit)) return;
    const updated = { ...budgets, [category]: Number(limit) };
    setBudgets(updated); localStorage.setItem('budgets', JSON.stringify(updated)); setLimit('');
  };

  const handleDelete = (cat) => {
    const updated = { ...budgets }; delete updated[cat];
    setBudgets(updated); localStorage.setItem('budgets', JSON.stringify(updated));
  };

  const totalBudget = Object.values(budgets).reduce((s,v)=>s+v,0);
  const totalSpent  = Object.keys(budgets).reduce((s,c)=>s+(spentByCat[c]||0),0);
  const overallPct  = totalBudget ? Math.min(Math.round((totalSpent/totalBudget)*100),100) : 0;

  return (
    <div style={{ display:'flex', background:'#F5EFF8', minHeight:'100vh' }}>
      <Sidebar />
      <main style={{ marginLeft:220, flex:1 }}>

        <header style={{ background:'#fff', borderBottom:'1px solid #EDD9E8', padding:'0 28px', height:60, display:'flex', alignItems:'center', position:'sticky', top:0, zIndex:50 }}>
          <div>
            <h1 style={{ fontSize:16, fontWeight:700, color:'#2D1B33' }}>Budget manager</h1>
            <p style={{ fontSize:11, color:'#9F6486' }}>Set monthly limits per category</p>
          </div>
        </header>

        <div style={{ padding:'24px 28px', display:'flex', flexDirection:'column', gap:18 }}>

          {/* Overall */}
          {totalBudget > 0 && (
            <div style={{ background:'linear-gradient(135deg,#0C0420,#2D1040,#5D3C64)', borderRadius:14, padding:'22px 24px', border:'1px solid #3D2050' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:14 }}>
                <div>
                  <p style={{ fontSize:10, color:'rgba(211,145,176,0.6)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:4 }}>Total monthly budget</p>
                  <p style={{ fontSize:26, fontWeight:700, color:'#F5EFF8', letterSpacing:'-0.5px' }}>₹{totalBudget.toLocaleString('en-IN')}</p>
                </div>
                <div style={{ textAlign:'right' }}>
                  <p style={{ fontSize:10, color:'rgba(211,145,176,0.6)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:4 }}>Spent this month</p>
                  <p style={{ fontSize:22, fontWeight:700, color: totalSpent>totalBudget?'#F87171':'#86EFAC' }}>₹{totalSpent.toLocaleString('en-IN')}</p>
                </div>
              </div>
              <div style={{ background:'rgba(211,145,176,0.15)', borderRadius:6, height:8, overflow:'hidden' }}>
                <div style={{ height:'100%', width:`${overallPct}%`, background: overallPct>=100?'#F87171':'linear-gradient(90deg,#9F6486,#D391B0)', borderRadius:6, transition:'width 1s' }}/>
              </div>
              <p style={{ fontSize:11, color:'rgba(211,145,176,0.5)', marginTop:6 }}>{overallPct}% of total budget used</p>
            </div>
          )}

          <div style={{ display:'grid', gridTemplateColumns:'1fr 2fr', gap:18, alignItems:'start' }}>

            {/* Form */}
            <div style={{ ...card, padding:'22px' }}>
              <p style={{ fontWeight:600, fontSize:13, color:'#2D1B33', marginBottom:16 }}>Set budget limit</p>
              <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                <div>
                  <label style={{ display:'block', fontSize:11, fontWeight:600, color:'#5D3C64', marginBottom:5, textTransform:'uppercase', letterSpacing:'0.05em' }}>Category</label>
                  <select value={category} onChange={e => setCategory(e.target.value)}
                    style={{ width:'100%', padding:'10px 14px', border:'1px solid #E8D5E8', borderRadius:9, fontSize:13, outline:'none', background:'#FBF7FC', color:'#2D1B33' }}>
                    {CATS.map(c => <option key={c} value={c}>{CAT_ICON[c]} {c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ display:'block', fontSize:11, fontWeight:600, color:'#5D3C64', marginBottom:5, textTransform:'uppercase', letterSpacing:'0.05em' }}>Monthly limit (₹)</label>
                  <input type="number" placeholder="e.g. 5000" value={limit} onChange={e => setLimit(e.target.value)}
                    style={{ width:'100%', padding:'10px 14px', border:'1px solid #E8D5E8', borderRadius:9, fontSize:13, outline:'none', background:'#FBF7FC', color:'#2D1B33' }}
                    onFocus={e=>e.target.style.borderColor='#9F6486'} onBlur={e=>e.target.style.borderColor='#E8D5E8'}/>
                </div>
                <button onClick={handleSet}
                  style={{ padding:'11px', background:'linear-gradient(135deg,#9F6486,#D391B0)', color:'#fff', border:'none', borderRadius:9, fontSize:13, fontWeight:600, cursor:'pointer' }}>
                  Set budget
                </button>
              </div>
            </div>

            {/* List */}
            <div style={card}>
              <div style={{ padding:'14px 20px', borderBottom:'1px solid #F5EFF8' }}>
                <p style={{ fontWeight:600, fontSize:13, color:'#2D1B33' }}>{now.toLocaleString('default',{month:'long'})} {now.getFullYear()} overview</p>
              </div>
              {Object.keys(budgets).length === 0 ? (
                <div style={{ padding:'48px', textAlign:'center' }}>
                  <p style={{ fontSize:32, marginBottom:10 }}>🎯</p>
                  <p style={{ color:'#C4A0B8', fontSize:13 }}>No budgets set yet</p>
                  <p style={{ color:'#D8C0D0', fontSize:11, marginTop:4 }}>Pick a category and set a limit</p>
                </div>
              ) : (
                <div style={{ padding:'8px 0' }}>
                  {Object.entries(budgets).map(([cat, budgetAmt]) => {
                    const spent = spentByCat[cat] || 0;
                    const pct   = Math.min(Math.round((spent/budgetAmt)*100),100);
                    const over  = spent > budgetAmt;
                    const color = CAT_COLOR[cat] || '#9F6486';
                    return (
                      <div key={cat} style={{ padding:'14px 20px', borderBottom:'1px solid #FBF7FC' }}>
                        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
                          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                            <span style={{ fontSize:20 }}>{CAT_ICON[cat]||'📦'}</span>
                            <div>
                              <p style={{ fontWeight:600, fontSize:13, color:'#2D1B33' }}>{cat}</p>
                              <p style={{ fontSize:11, color:'#9F6486' }}>₹{spent.toLocaleString('en-IN')} / ₹{budgetAmt.toLocaleString('en-IN')}</p>
                            </div>
                          </div>
                          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                            {over && <span style={{ fontSize:10, fontWeight:700, color:'#DC2626', background:'#FEF2F2', padding:'2px 8px', borderRadius:20 }}>⚠ Over</span>}
                            <span style={{ fontSize:12, fontWeight:700, color: over?'#DC2626':color }}>{pct}%</span>
                            <button onClick={() => handleDelete(cat)}
                              style={{ width:26, height:26, borderRadius:7, background:'#FEF2F2', border:'none', cursor:'pointer', color:'#DC2626', fontSize:14 }}>×</button>
                          </div>
                        </div>
                        <div style={{ background:'#F0E6F0', borderRadius:6, height:6, overflow:'hidden', marginBottom:4 }}>
                          <div style={{ height:'100%', width:`${pct}%`, background: over?'#DC2626':color, borderRadius:6, transition:'width 1s' }}/>
                        </div>
                        <p style={{ fontSize:10, color:'#C4A0B8', textAlign:'right' }}>
                          {over ? `₹${(spent-budgetAmt).toLocaleString('en-IN')} over limit` : `₹${(budgetAmt-spent).toLocaleString('en-IN')} remaining`}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}