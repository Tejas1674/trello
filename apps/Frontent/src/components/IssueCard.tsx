import type { Issue } from '../types'

export function IssueCard({ issue }: { issue: Issue }) {
  const priority = issue.priority ?? 'Medium'

  return (
    <article className="issue-card">
      <span className={`priority ${priority.toLowerCase()}`}>{priority}</span>
      <h4>{issue.title}</h4>
      <p>{issue.description ?? 'No description provided.'}</p>
      <div className="issue-meta">
        <span>{issue.assignee ?? 'Unassigned'}</span>
      </div>
    </article>
  )
}
