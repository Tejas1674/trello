import { Link, NavLink } from 'react-router'
import type { ReactNode } from 'react'
import { organizations } from '../data/mockData'
import type { User } from '../types'

export function AppLayout({ children, user }: { children: ReactNode; user?: User | null }) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-wrap">
          <div className="brand-mark">T</div>
          <div>
            <div className="brand-name">Trello</div>
            <div className="brand-subtitle">Team workspace</div>
          </div>
        </div>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/profile">Profile</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </nav>

        <div className="topbar-actions">
          {user ? (
            <>
              <div className="avatar-small">{(user.name ?? user.email ?? 'U').slice(0, 2).toUpperCase()}</div>
              <Link to="/profile" className="button button-secondary">
                {user.name ?? user.email}
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className="button button-secondary">
                Login
              </Link>
              <Link to="/signup" className="button button-primary">
                Sign up
              </Link>
            </>
          )}
        </div>
      </header>

      <div className="main-layout">
        <aside className="sidebar">
          <div className="sidebar-section">
            <p className="sidebar-label">Workspace</p>
            <ul className="sidebar-list">
              {organizations.map((organization) => (
                <li key={organization.id}>
                  <Link to={`/organizations/${organization.id}`}>{organization.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sidebar-section">
            <p className="sidebar-label">Quick links</p>
            <ul className="sidebar-list">
              <li><Link to="/dashboard">Overview</Link></li>
              <li><Link to="/boards/board-1">Sprint board</Link></li>
              <li><Link to="/settings">Preferences</Link></li>
            </ul>
          </div>
        </aside>

        <main className="content-panel">{children}</main>
      </div>
    </div>
  )
}
