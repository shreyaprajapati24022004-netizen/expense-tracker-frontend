import { useEffect, useState } from 'react';
import axios from '../api/axios';
import Sidebar from '../components/Sidebar';

const CATS = ['All','Food','Transport','Shopping','Entertainment','Health','Utilities','Education','Other'];
const CAT_COLOR = { Food:'#F97316',Transport:'#8B5CF6',Shopping:'#EC4899',Entertainment:'#06B6D4',Health:'#10B981',Utilities:'#F59E0B',Education:'#3B82F6',Other:'#9F6486' };
const CAT_ICON  = { Food:'🍔',Transport:'🚗',Shopping:'🛍️',Entertainment:'🎬',Health:'💊',Utilities:'💡',Education:'📚',Other:'📦' };
const card = { background:'#fff', borderRadius:14, border:'1px solid #EDD9E8' };

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch]     = useState('');
  const [startDate, setStart]   = useState('');
  const [endDate, setEnd]       = useState('');
  const [loading, setLoading]   = useState(true);

  const fetchData = async () => {
    setLoading(true);
    const params = {};
    if (category !== 'All') params.category = category;
    if (startDate) params.startDate = startDate;
    if (endDate)   params.endDate   = endDate;
    const { data } = await axios.get('/expenses', { params });
    setExpenses(data); setLoading(false);
  };

  useEffect(() => { fetchData(); }, [category]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this expense?')) return;
    await axios.delete(`/expenses/${id}`);
    setExpenses(prev => prev.filter(e => e._id !== id));
  };

  const filtered = expenses.filter(e => e.title.toLowerCase().includes(search.toLowerCase()));
  const total    = filtered.reduce((s, e) => s + e.amount, 0);

  const exportCSV = () => {
    const rows = [['Title','Amount','Category','Date'],
      ...filtered.map(e => [e.title, e.amount, e.category, new Date(e.date).toLocaleDateString('en-IN')])];
    const blob = new Blob([rows.map(r => r.join(',')).join('\n')], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'expenses.csv'; a.click();
  };

  const inp = { padding:'10px 14px', border:'1px solid #E8D5E8', borderRadius:9, fontSize:13, outline:'none', background:'#FBF7FC', color:'#2D1B33', fontFamily:'Inter,sans-serif' };

  return (
    <div style={{ display:'flex', background:'#F5EFF8', minHeight:'100vh' }}>
      <Sidebar />
      <main style={{ marginLeft:220, flex:1, minHeight:'100vh' }}>

        <header style={{ background:'#fff', borderBottom:'1px solid #EDD9E8', padding:'0 28px', height:60, display:'flex', alignItems:'center', justifyContent:'space-between', position:'sticky', top:0, zIndex:50 }}>
          <div>
            <h1 style={{ fontSize:16, fontWeight:700, color:'#2D1B33' }}>All expenses</h1>
            <p style={{ fontSize:11, color:'#9F6486' }}>Manage and review your spending</p>
          </div>
          <button onClick={exportCSV}
            style={{ display:'flex', alignItems:'center', gap:6, background:'#0C0420', color:'#D391B0', border:'none', padding:'8px 16px', borderRadius:9, fontSize:13, fontWeight:600, cursor:'pointer' }}>
            ⬇ Export CSV
          </button>
        </header>

        <div style={{ padding:'24px 28px', display:'flex', flexDirection:'column', gap:18 }}>

          {/* Filters */}
          <div style={{ ...card, padding:'18px 20px' }}>
            <div style={{ display:'flex', gap:10, flexWrap:'wrap', alignItems:'center', marginBottom:12 }}>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍  Search…"
                style={{ ...inp, flex:1, minWidth:180 }}
                onFocus={e=>e.target.style.borderColor='#9F6486'} onBlur={e=>e.target.style.borderColor='#E8D5E8'}/>
              <input type="date" value={startDate} onChange={e => setStart(e.target.value)} style={inp}
                onFocus={e=>e.target.style.borderColor='#9F6486'} onBlur={e=>e.target.style.borderColor='#E8D5E8'}/>
              <input type="date" value={endDate} onChange={e => setEnd(e.target.value)} style={inp}
                onFocus={e=>e.target.style.borderColor='#9F6486'} onBlur={e=>e.target.style.borderColor='#E8D5E8'}/>
              <button onClick={fetchData} style={{ ...inp, background:'linear-gradient(135deg,#9F6486,#D391B0)', color:'#fff', border:'none', fontWeight:600, cursor:'pointer' }}>Search</button>
              <button onClick={() => { setStart(''); setEnd(''); setSearch(''); setCategory('All'); }}
                style={{ ...inp, background:'#F5EFF8', color:'#9F6486', border:'1px solid #EDD9E8', cursor:'pointer' }}>Clear</button>
            </div>
            <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
              {CATS.map(cat => (
                <button key={cat} onClick={() => setCategory(cat)}
                  style={{ padding:'5px 14px', borderRadius:20, fontSize:12, fontWeight:500, border:'1px solid', cursor:'pointer', transition:'all 0.15s',
                    background:    category===cat ? '#9F6486' : '#F5EFF8',
                    color:         category===cat ? '#fff'    : '#9F6486',
                    borderColor:   category===cat ? '#9F6486' : '#EDD9E8' }}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14 }}>
            {[
              { label:'Total', value:`₹${total.toLocaleString('en-IN')}`, dot:'#D391B0' },
              { label:'Transactions', value:filtered.length, dot:'#9F6486' },
              { label:'Avg per transaction', value: filtered.length ? `₹${Math.round(total/filtered.length).toLocaleString('en-IN')}` : '₹0', dot:'#5D3C64' },
            ].map(({ label, value, dot }) => (
              <div key={label} style={{ ...card, padding:'14px 18px', display:'flex', alignItems:'center', gap:12 }}>
                <div style={{ width:8, height:8, borderRadius:'50%', background:dot, flexShrink:0 }} />
                <div>
                  <p style={{ fontSize:10, color:'#9F6486', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em' }}>{label}</p>
                  <p style={{ fontSize:20, fontWeight:700, color:'#2D1B33' }}>{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* List */}
          <div style={card}>
            <div style={{ padding:'14px 20px', borderBottom:'1px solid #F5EFF8' }}>
              <p style={{ fontSize:13, fontWeight:600, color:'#2D1B33' }}>{filtered.length} transaction{filtered.length!==1?'s':''}</p>
            </div>
            {loading ? (
              <div style={{ padding:40, textAlign:'center', color:'#9F6486', fontSize:13 }}>Loading…</div>
            ) : filtered.length === 0 ? (
              <div style={{ padding:48, textAlign:'center' }}>
                <p style={{ fontSize:32, marginBottom:10 }}>🧾</p>
                <p style={{ color:'#C4A0B8', fontSize:13 }}>No expenses found</p>
              </div>
            ) : filtered.map((e, i) => (
              <div key={e._id}
                style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'13px 20px', borderBottom: i<filtered.length-1?'1px solid #FBF7FC':'none', transition:'background 0.15s', cursor:'default' }}
                onMouseEnter={ev=>ev.currentTarget.style.background='#FDF5FA'}
                onMouseLeave={ev=>ev.currentTarget.style.background='transparent'}>
                <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                  <div style={{ width:40, height:40, borderRadius:11, background:'#F5EFF8', display:'flex', alignItems:'center', justifyContent:'center', fontSize:19 }}>{CAT_ICON[e.category]||'📦'}</div>
                  <div>
                    <p style={{ fontWeight:500, fontSize:13, color:'#2D1B33', textTransform:'capitalize' }}>{e.title}</p>
                    <div style={{ display:'flex', gap:6, alignItems:'center', marginTop:2 }}>
                      <span style={{ fontSize:10, fontWeight:600, color:CAT_COLOR[e.category]||'#9F6486', background:(CAT_COLOR[e.category]||'#9F6486')+'18', padding:'1px 7px', borderRadius:4 }}>{e.category}</span>
                      <span style={{ fontSize:10, color:'#C4A0B8' }}>{new Date(e.date).toLocaleDateString('en-IN')}</span>
                      {e.notes && <span style={{ fontSize:10, color:'#D8C0D0' }}>· {e.notes}</span>}
                    </div>
                  </div>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                  <p style={{ fontWeight:600, fontSize:14, color:'#DC2626' }}>−₹{e.amount.toLocaleString('en-IN')}</p>
                  <button onClick={() => handleDelete(e._id)}
                    style={{ width:30, height:30, borderRadius:8, background:'#FEF2F2', border:'none', cursor:'pointer', color:'#DC2626', fontSize:15, display:'flex', alignItems:'center', justifyContent:'center' }}>×</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}