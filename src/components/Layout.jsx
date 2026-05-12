import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, LayoutDashboard } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  if (!user) return <>{children}</>;

  return (
    <div>
      <nav className="nav">
        <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <LayoutDashboard size={24} />
          <span>VANSG Portal</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{user.name}</div>
            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{user.role} | {user.uid || user.vid}</div>
          </div>
          <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.4rem', border: 'none' }}>
            <LogOut size={20} />
          </button>
        </div>
      </nav>
      <main className="container">
        {children}
      </main>
    </div>
  );
}
