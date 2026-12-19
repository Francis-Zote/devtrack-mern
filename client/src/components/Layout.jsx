import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Activity, FolderKanban, LayoutDashboard, LogOut, Plus, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  function signOut() { logout(); navigate('/login'); }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">D</span><span>devtrack</span></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="nav-links">
          <NavLink to="/" end><LayoutDashboard size={18}/> Overview</NavLink>
          <NavLink to="/projects"><FolderKanban size={18}/> Projects</NavLink>
          <NavLink to="/tasks"><Activity size={18}/> Task board</NavLink>
        </nav>
        <div className="sidebar-bottom">
          <div className="user-chip"><div className="avatar">{user?.name?.[0]?.toUpperCase() || 'U'}</div><div className="user-meta"><strong>{user?.name}</strong><span>{user?.email}</span></div></div>
          <button className="logout-button" onClick={signOut}><LogOut size={17}/> Sign out</button>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <strong>DevTrack</strong></div><div className="top-user"><UserRound size={17}/>{user?.name}</div></header>
        <div className="page-content"><Outlet /></div>
      </main>
    </div>
  );
}
