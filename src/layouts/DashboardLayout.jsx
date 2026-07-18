import React from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LayoutDashboard, Settings, PieChart, CreditCard } from 'lucide-react';

export default function DashboardLayout() {
  const { currentUser, userRole } = useAuth();

  if (!currentUser) {
    return <div style={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside style={{
        width: '260px',
        background: 'var(--bg-card)',
        borderRight: '1px solid var(--border)',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
          <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: 'var(--radius-sm)' }}>
            <CreditCard size={20} color="white" />
          </div>
          <h1 style={{ fontSize: '1.25rem', margin: 0 }}>Expenze</h1>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" active />
          <NavItem icon={<PieChart size={18} />} label="Analytics" />
          {userRole === 'admin' && (
            <NavItem icon={<Settings size={18} />} label="Admin Panel" />
          )}
        </nav>

        <div style={{
          marginTop: 'auto',
          paddingTop: '1.5rem',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ 
              width: '36px', height: '36px', borderRadius: '50%', 
              background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 'bold'
            }}>
              A
            </div>
            <div style={{ overflow: 'hidden' }}>
              <p style={{ fontSize: '0.875rem', fontWeight: 500, margin: 0, whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                Anonymous User
              </p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: 0, textTransform: 'capitalize' }}>
                {userRole}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
        <Outlet />
      </main>
    </div>
  );
}

function NavItem({ icon, label, active }) {
  return (
    <a href="#" style={{
      display: 'flex', alignItems: 'center', gap: '0.75rem',
      padding: '0.75rem 1rem',
      borderRadius: 'var(--radius-md)',
      color: active ? 'white' : 'var(--text-secondary)',
      background: active ? 'var(--primary)' : 'transparent',
      textDecoration: 'none',
      transition: 'var(--transition)',
      fontWeight: 500,
      fontSize: '0.9rem'
    }}
    onMouseEnter={(e) => { if(!active) e.currentTarget.style.background = 'var(--bg-input)' }}
    onMouseLeave={(e) => { if(!active) e.currentTarget.style.background = 'transparent' }}
    >
      {icon}
      {label}
    </a>
  )
}
