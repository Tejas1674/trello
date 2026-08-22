import { AppLayout } from '../components/Layout'
import type { User } from '../types'

export function ProfilePage({ user }: { user: User | null }) {
  if (!user) {
    return null
  }

  return (
    <AppLayout user={user}>
      <div className="page-header">
        <div>
          <p className="eyebrow">Profile</p>
          <h2>{user.name ?? user.email}</h2>
        </div>
      </div>

      <div className="profile-card">
        <div className="profile-summary">
          <div className="avatar large">{(user.name ?? user.email ?? 'U').slice(0, 2).toUpperCase()}</div>
          <div>
            <h3>{user.name ?? user.email}</h3>
            <p>{user.email}</p>
            <span className="chip">Admin</span>
          </div>
        </div>

        <div className="profile-grid">
          <div className="info-card">
            <h3>Work overview</h3>
            <ul>
              <li>12 tasks completed this month</li>
              <li>3 boards shared</li>
              <li>2 reviews pending</li>
            </ul>
          </div>

          <div className="info-card">
            <h3>Recent activity</h3>
            <ul>
              <li>Reviewed product roadmap</li>
              <li>Updated sprint status</li>
              <li>Shared campaign brief</li>
            </ul>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
