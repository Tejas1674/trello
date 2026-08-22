import { AppLayout } from '../components/Layout'
import type { User } from '../types'

export function SettingsPage({ user }: { user: User | null }) {
  if (!user) {
    return null
  }

  return (
    <AppLayout user={user}>
      <div className="page-header">
        <div>
          <p className="eyebrow">Preferences</p>
          <h2>Settings</h2>
        </div>
      </div>

      <div className="settings-grid">
        <div className="info-card">
          <h3>Workspace</h3>
          <div className="toggle-row"><span>Dark mode</span><button type="button" className="toggle-button on">On</button></div>
          <div className="toggle-row"><span>Email notifications</span><button type="button" className="toggle-button on">On</button></div>
          <div className="toggle-row"><span>Board auto-save</span><button type="button" className="toggle-button off">Off</button></div>
        </div>

        <div className="info-card">
          <h3>Security</h3>
          <ul>
            <li>Two-factor authentication enabled</li>
            <li>Last login: Today, 10:15 AM</li>
            <li>Sessions: 3 active devices</li>
          </ul>
        </div>
      </div>
    </AppLayout>
  )
}
