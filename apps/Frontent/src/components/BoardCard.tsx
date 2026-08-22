import { Link } from 'react-router'
import type { Board } from '../types'

export function BoardCard({ board }: { board: Board }) {
  const issueCount = board.sections.reduce((total, section) => total + section.issues.length, 0)

  return (
    <Link to={`/boards/${board.id}`} className="board-card">
      <div className="board-card-top">
        <span className="chip">{board.organizationId === 'org-1' ? 'Product Team' : 'Marketing'}</span>
      </div>
      <h4>{board.title}</h4>
      <p>{board.description}</p>
      <div className="board-meta">
        <span>{issueCount} tasks</span>
        <span>Updated today</span>
      </div>
    </Link>
  )
}
