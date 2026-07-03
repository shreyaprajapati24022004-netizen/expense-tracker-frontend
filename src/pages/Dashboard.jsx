import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../api/axios';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, AreaChart, Area } from 'recharts';

const CAT_COLOR = { Food:'#F97316',Transport:'#8B5CF6',Shopping:'#EC4899',Entertainment:'#06B6D4',Health:'#10B981',Utilities:'#F59E0B',Education:'#3B82F6',Other:'#9F6486' };
const CAT_ICON  = { Food:'🍔',Transport:'🚗',Shopping:'🛍️',Entertainment:'🎬',Health:'💊',Utilities:'💡',Education:'📚',Other:'📦' };
const MONTHS    = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}

const card = { background: '#fff', borderRadius: 14, border: '1px solid #EDD9E8', padding: '18px 20px' };

export default function Dashboard() {
  const { user } = useAuth();
  const [summary, setSummary]   = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    Promise.all([axios.get('/expenses/summary'), axios.get('/expenses')])
      .then(([s, e]) => { setSummary(s.data); setExpenses(e.data); setLoading(false); });
  }, []);

  const pieData = summary ? Object.entries(summary.byCategory).map(([name, value]) => ({ name, value })) : [];
  const now = new Date();
  const monthly = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
    const amt = expenses.filter(e => { const ed = new Date(e.date); return ed.getMonth() === d.getMonth() && ed.getFullYear() === d.getFullYear(); }).reduce((s, e) => s + e.amount, 0);
    return { month: MONTHS[d.getMonth()], amount: amt };
  });
  const topCat = summary ? Object.entries(summary.byCategory).sort((a, b) => b[1] - a[1])[0] : null;
  const topPct = topCat && summary?.total ? Math.round((topCat[1] / summary.total) * 100) : 0;

  if (loading) return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <main style={{ marginLeft: 220, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#F5EFF8' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 36, height: 36, border: '3px solid #EDD9E8', borderTop: '3px solid #9F6486', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 12px' }} />
          <p style={{ color: '#9F6486', fontSize: 13 }}>Loading…</p>
        </div>
      </main>
    </div>
  );

  return (
    <div style={{ display: 'flex', background: '#F5EFF8', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: 220, flex: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

        {/* Header */}
        <header style={{ background: '#fff', borderBottom: '1px solid #EDD9E8', padding: '0 28px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50 }}>
          <div>
            <h1 style={{ fontSize: 16, fontWeight: 700, color: '#2D1B33' }}>{greeting()}, {user?.name?.split(' ')[0]} 👋</h1>
            <p style={{ fontSize: 11, color: '#9F6486' }}>{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
          </div>
          <Link to="/add-expense" style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'linear-gradient(135deg,#9F6486,#D391B0)', color: '#fff', textDecoration: 'none', padding: '8px 18px', borderRadius: 10, fontSize: 13, fontWeight: 600 }}>
            + Add transaction
          </Link>
        </header>

        <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 18 }}>

          {/* Stat Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
            {[
              { label: 'Total spent',     value: `₹${(summary?.total||0).toLocaleString('en-IN')}`,    sub: 'All time',             dot: '#D391B0' },
              { label: 'This month',      value: `₹${(summary?.thisMonth||0).toLocaleString('en-IN')}`, sub: MONTHS[now.getMonth()], dot: '#9F6486' },
              { label: 'Transactions',    value: expenses.length,                                        sub: 'Records',              dot: '#5D3C64' },
              { label: 'Categories used', value: pieData.length,                                         sub: 'Active',               dot: '#BA6B8F' },
            ].map(({ label, value, sub, dot }) => (
              <div key={label} style={{ ...card, cursor: 'default', transition: 'transform 0.15s,box-shadow 0.15s', borderLeft: `3px solid ${dot}` }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(93,60,100,0.12)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: dot }} />
                  <p style={{ fontSize: 10, color: '#9F6486', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em' }}>{label}</p>
                </div>
                <p style={{ fontSize: 24, fontWeight: 700, color: '#2D1B33', letterSpacing: '-0.5px' }}>{value}</p>
                <p style={{ fontSize: 11, color: '#C4A0B8', marginTop: 3 }}>{sub}</p>
              </div>
            ))}
          </div>

          {/* Top category + Quick actions */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 14 }}>
            <div style={card}>
              <p style={{ fontSize: 10, color: '#9F6486', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 14 }}>Top category</p>
              {topCat ? (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: '#F5EFF8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{CAT_ICON[topCat[0]] || '📦'}</div>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: 15, color: '#2D1B33' }}>{topCat[0]}</p>
                      <p style={{ fontSize: 13, color: '#9F6486', fontWeight: 600 }}>₹{topCat[1].toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                  <div style={{ background: '#F0E6F0', borderRadius: 6, height: 6, overflow: 'hidden', marginBottom: 5 }}>
                    <div style={{ height: '100%', width: `${topPct}%`, background: 'linear-gradient(90deg,#9F6486,#D391B0)', borderRadius: 6, transition: 'width 1s' }} />
                  </div>
                  <p style={{ fontSize: 11, color: '#C4A0B8', textAlign: 'right' }}>{topPct}% of spending</p>
                </>
              ) : <p style={{ color: '#C4A0B8', fontSize: 13 }}>No data yet</p>}
            </div>

            <div style={card}>
              <p style={{ fontSize: 10, color: '#9F6486', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 14 }}>Quick actions</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
                {[
                  { label: 'Add expense', to: '/add-expense', emoji: '➕', bg: '#FDF0F7', c: '#9F6486' },
                  { label: 'View all',    to: '/expenses',    emoji: '📋', bg: '#F3F0FD', c: '#7C3AED' },
                  { label: 'Budget',      to: '/budget',      emoji: '🎯', bg: '#ECFDF5', c: '#059669' },
                  { label: 'Profile',     to: '/profile',     emoji: '👤', bg: '#F5EFF8', c: '#5D3C64' },
                ].map(({ label, to, emoji, bg, c }) => (
                  <Link key={label} to={to} style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: '14px 8px', background: bg, borderRadius: 12, border: '1px solid #EDD9E8', transition: 'transform 0.15s,box-shadow 0.15s' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(93,60,100,0.12)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
                    <span style={{ fontSize: 22 }}>{emoji}</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: c, textAlign: 'center' }}>{label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Charts */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div style={card}>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#2D1B33', marginBottom: 14 }}>Spending by category</p>
              {pieData.length === 0 ? (
                <div style={{ height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 6 }}>
                  <span style={{ fontSize: 28 }}>📊</span>
                  <p style={{ color: '#C4A0B8', fontSize: 12 }}>No data yet</p>
                </div>
              ) : (
                <>
                  <ResponsiveContainer width="100%" height={170}>
                    <PieChart>
                      <Pie data={pieData} dataKey="value" cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={2}>
                        {pieData.map((e, i) => <Cell key={i} fill={CAT_COLOR[e.name] || '#9F6486'} />)}
                      </Pie>
                      <Tooltip formatter={v => [`₹${v.toLocaleString('en-IN')}`]} contentStyle={{ borderRadius: 8, border: '1px solid #EDD9E8', fontSize: 12, background: '#fff' }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 12px' }}>
                    {pieData.map(({ name }) => (
                      <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <div style={{ width: 7, height: 7, borderRadius: '50%', background: CAT_COLOR[name] || '#9F6486' }} />
                        <span style={{ fontSize: 11, color: '#5D3C64' }}>{name}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div style={card}>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#2D1B33', marginBottom: 14 }}>Monthly trend</p>
              <ResponsiveContainer width="100%" height={190}>
                <BarChart data={monthly} barSize={22}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0E6F0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: '#9F6486', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#9F6486', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => v >= 1000 ? `₹${v/1000}k` : `₹${v}`} />
                  <Tooltip formatter={v => [`₹${v.toLocaleString('en-IN')}`, 'Spent']} contentStyle={{ borderRadius: 8, border: '1px solid #EDD9E8', fontSize: 12, background: '#fff' }} />
                  <Bar dataKey="amount" radius={[5, 5, 0, 0]} fill="#D391B0" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Area */}
          <div style={card}>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#2D1B33', marginBottom: 14 }}>Spending flow — last 6 months</p>
            <ResponsiveContainer width="100%" height={150}>
              <AreaChart data={monthly}>
                <defs>
                  <linearGradient id="pg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#9F6486" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#9F6486" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0E6F0" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: '#9F6486', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#9F6486', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => v >= 1000 ? `₹${v/1000}k` : `₹${v}`} />
                <Tooltip formatter={v => [`₹${v.toLocaleString('en-IN')}`, 'Spent']} contentStyle={{ borderRadius: 8, border: '1px solid #EDD9E8', fontSize: 12, background: '#fff' }} />
                <Area type="monotone" dataKey="amount" stroke="#9F6486" strokeWidth={2} fill="url(#pg)" dot={{ fill: '#9F6486', r: 3, strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Recent */}
          <div style={card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#2D1B33' }}>Recent transactions</p>
              <Link to="/expenses" style={{ fontSize: 12, color: '#9F6486', fontWeight: 600, textDecoration: 'none' }}>View all →</Link>
            </div>
            {expenses.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '28px 0' }}>
                <p style={{ fontSize: 28, marginBottom: 8 }}>🧾</p>
                <p style={{ color: '#C4A0B8', fontSize: 13 }}>No transactions yet</p>
              </div>
            ) : (
              <div>
                {expenses.slice(0, 5).map((e, i) => (
                  <div key={e._id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 0', borderBottom: i < Math.min(expenses.length,5)-1 ? '1px solid #F5EFF8' : 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: '#F5EFF8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{CAT_ICON[e.category] || '📦'}</div>
                      <div>
                        <p style={{ fontWeight: 500, fontSize: 13, color: '#2D1B33', textTransform: 'capitalize' }}>{e.title}</p>
                        <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginTop: 2 }}>
                          <span style={{ fontSize: 10, fontWeight: 600, color: '#9F6486', background: '#F5EFF8', padding: '1px 6px', borderRadius: 4 }}>{e.category}</span>
                          <span style={{ fontSize: 10, color: '#C4A0B8' }}>{new Date(e.date).toLocaleDateString('en-IN')}</span>
                        </div>
                      </div>
                    </div>
                    <p style={{ fontWeight: 600, fontSize: 14, color: '#DC2626' }}>−₹{e.amount.toLocaleString('en-IN')}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <p style={{ textAlign: 'center', fontSize: 11, color: '#C4A0B8', paddingBottom: 4 }}>ExpenseIQ · built with 💜</p>
        </div>
      </main>

      {/* FAB */}
      <Link to="/add-expense" style={{ position: 'fixed', bottom: 24, right: 24, width: 50, height: 50, background: 'linear-gradient(135deg,#9F6486,#D391B0)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 24, textDecoration: 'none', boxShadow: '0 6px 24px rgba(159,100,134,0.4)', transition: 'transform 0.2s', zIndex: 99 }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
        onMouseLeave={e => e.currentTarget.style.transform = ''}>+</Link>
    </div>
  );
}