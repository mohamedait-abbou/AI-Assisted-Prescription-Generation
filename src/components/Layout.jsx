import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { getSession, logout } from '../services/auth'

export default function Layout() {
  const session = getSession()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">Rx</div>
          <div>
            <div className="brand-title">AI Prescription</div>
            <div className="brand-sub">Clinical assistant</div>
          </div>
        </div>

        <nav className="nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Dashboard
          </NavLink>
          <NavLink to="/new" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            New Prescription
          </NavLink>
          <NavLink to="/history" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            History
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="user-card">
            <div className="user-name">{session?.name || 'Doctor'}</div>
            <div className="user-email">{session?.email}</div>
          </div>
          <button className="btn btn-ghost" onClick={handleLogout}>Log out</button>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <div className="topbar-title">AI-Assisted Prescription Generation</div>
            <div className="topbar-sub">Generate, review, and track prescription suggestions safely.</div>
          </div>
          <div className="badge">Demo UI</div>
        </header>
        <div className="content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
