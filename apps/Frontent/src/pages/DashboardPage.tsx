import { Link } from 'react-router'
import { AppLayout } from '../components/Layout'
import { BoardCard } from '../components/BoardCard'
import type { Board, Organization, User } from '../types'

export function DashboardPage({
  user,
  boards,
  organizations,
}: {
  user: User | null
  boards: Board[]
  organizations: Organization[]
}) {
  if (!user) {
    return null
  }

  const totalTasks = boards.reduce(
    (count, board) => count + board.sections.reduce((sectionTotal, section) => sectionTotal + section.issues.length, 0),
    0,
  )

  return (
    <AppLayout user={user}>
      <div className="page-header">
        <div>
          <p className="eyebrow">Overview</p>
          <h2>Dashboard</h2>
        </div>
        <Link to="/boards/board-1" className="button button-primary">Open board</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>Boards</span>
          <strong>{boards.length}</strong>
        </div>
        <div className="stat-card">
          <span>Organizations</span>
          <strong>{organizations.length}</strong>
        </div>
        <div className="stat-card">
          <span>Open tasks</span>
          <strong>{totalTasks}</strong>
        </div>
      </div>

      <div className="panel-section">
        <div className="panel-header">
          <h3>Workspace boards</h3>
        </div>

        <div className="board-grid">
          {boards.map((board) => (
            <BoardCard key={board.id} board={board} />
          ))}
        </div>
      </div>
    </AppLayout>
  )
}
