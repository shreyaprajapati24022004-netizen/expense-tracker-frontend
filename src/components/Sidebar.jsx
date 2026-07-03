import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

const NAV = [
  { to: '/dashboard',   label: 'Dashboard'       },
  { to: '/expenses',    label: 'Transactions'     },
  { to: '/add-expense', label: 'Add transaction'  },
  { to: '/budget',      label: 'Budget'           },
  { to: '/profile',     label: 'Settings'         },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const W = collapsed ? 56 : 216;

  return (
    <aside style={{
      position: 'fixed', left: 0, top: 0, height: '100vh', width: W,
      background: '#111111',
      borderRight: '1px solid #1f1f1f',
      display: 'flex', flexDirection: 'column',
      transition: 'width 0.2s ease',
      zIndex: 100, overflow: 'hidden',
    }}>

      {/* Logo */}
      <div style={{
        height: 56, padding: collapsed ? '0' : '0 16px',
        borderBottom: '1px solid #1f1f1f',
        display: 'flex', alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'space-between',
        flexShrink: 0,
      }}>
        {!collapsed && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 24, height: 24, borderRadius: 6,
              background: '#ededed',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 10L7 4L10 7L12 5" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#ededed', letterSpacing: '-0.2px' }}>ExpenseIQ</span>
          </div>
        )}
        {collapsed && (
          <div style={{ width: 24, height: 24, borderRadius: 6, background: '#ededed', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 10L7 4L10 7L12 5" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        )}
        {!collapsed && (
          <button onClick={() => setCollapsed(true)}
            style={{ width: 24, height: 24, border: '1px solid #1f1f1f', borderRadius: 5, background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555', flexShrink: 0 }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M8 2L4 6L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
        {collapsed && (
          <button onClick={() => setCollapsed(false)}
            style={{ position: 'absolute', top: 16, right: -10, width: 20, height: 20, border: '1px solid #1f1f1f', borderRadius: 4, background: '#111', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555', zIndex: 10 }}>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M3 1L7 5L3 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '8px 8px', display: 'flex', flexDirection: 'column', gap: 1, overflowY: 'auto' }}>
        {!collapsed && (
          <p style={{ fontSize: 10, fontWeight: 500, color: '#444', letterSpacing: '0.06em', textTransform: 'uppercase', padding: '12px 8px 6px' }}>
            Navigation
          </p>
        )}
        {NAV.map(({ to, label }) => (
          <NavLink key={to} to={to} title={label}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center',
              gap: 10,
              padding: collapsed ? '9px 0' : '8px 10px',
              justifyContent: collapsed ? 'center' : 'flex-start',
              borderRadius: 6,
              textDecoration: 'none',
              fontSize: 13,
              fontWeight: isActive ? 500 : 400,
              color: isActive ? '#ededed' : '#666',
              background: isActive ? '#1a1a1a' : 'transparent',
              transition: 'all 0.12s',
              border: '1px solid',
              borderColor: isActive ? '#2a2a2a' : 'transparent',
            })}
            onMouseEnter={e => { if (!e.currentTarget.classList.contains('active')) e.currentTarget.style.color = '#999'; }}
            onMouseLeave={e => { if (!e.currentTarget.classList.contains('active')) e.currentTarget.style.color = '#666'; }}
          >
            {!collapsed && label}
            {collapsed && (
              <span style={{ fontSize: 11, fontWeight: 600, color: 'inherit' }}>{label.charAt(0)}</span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div style={{ padding: '8px', borderTop: '1px solid #1f1f1f', flexShrink: 0 }}>
        {!collapsed && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '8px 10px', marginBottom: 4,
            background: '#161616', borderRadius: 6,
            border: '1px solid #1f1f1f',
          }}>
            <div style={{
              width: 26, height: 26, borderRadius: '50%',
              background: '#222', border: '1px solid #333',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#888', fontSize: 11, fontWeight: 600, flexShrink: 0,
            }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div style={{ overflow: 'hidden', flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: 12, fontWeight: 500, color: '#ccc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</p>
              <p style={{ fontSize: 10, color: '#444' }}>Free plan</p>
            </div>
          </div>
        )}
        <button onClick={logout}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            width: '100%', padding: collapsed ? '9px 0' : '8px 10px',
            justifyContent: collapsed ? 'center' : 'flex-start',
            background: 'none', border: 'none', borderRadius: 6,
            color: '#555', cursor: 'pointer', fontSize: 12,
            transition: 'color 0.12s',
          }}
          onMouseEnter={e => e.currentTarget.style.color = '#999'}
          onMouseLeave={e => e.currentTarget.style.color = '#555'}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M5 2H3a1 1 0 00-1 1v8a1 1 0 001 1h2M9 10l3-3-3-3M12 7H5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {!collapsed && 'Sign out'}
        </button>
      </div>
    </aside>
  );
}