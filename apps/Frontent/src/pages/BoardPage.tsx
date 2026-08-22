import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { AppLayout } from '../components/Layout'
import { IssueCard } from '../components/IssueCard'
import type { Board, User } from '../types'
import { createIssue } from '../lib/api'

export function BoardPage({
  user,
  boards,
}: {
  user: User | null
  boards: Board[]
}) {
  const { boardId } = useParams()
  const board = boards.find((item) => item.id === boardId) ?? boards[0]
  const [drafts, setDrafts] = useState<Record<string, { title: string; description: string }>>({})

  if (!user) {
    return null
  }

  const handleCreateIssue = async (sectionId: string) => {
    const draft = drafts[sectionId] ?? { title: '', description: '' }
    if (!draft.title.trim()) {
      return
    }

    try {
      await createIssue(sectionId, {
        title: draft.title.trim(),
        description: draft.description.trim(),
      })
    } catch {
      // Backend is not always available in demo mode; UI still renders without blocking.
    }

    setDrafts((previous) => ({
      ...previous,
      [sectionId]: { title: '', description: '' },
    }))
  }

  return (
    <AppLayout user={user}>
      <div className="page-header board-page-header">
        <div>
          <p className="eyebrow">Board</p>
          <h2>{board.title}</h2>
        </div>
        <Link to="/dashboard" className="button button-secondary">Back to dashboard</Link>
      </div>

      <div className="board-grid columns">
        {board.sections.map((section) => {
          const draft = drafts[section.id] ?? { title: '', description: '' }

          return (
            <div key={section.id} className="section-card">
              <div className="section-header">
                <h3>{section.title}</h3>
                <span>{section.issues.length}</span>
              </div>

              <div className="task-list">
                {section.issues.map((issue) => (
                  <IssueCard key={issue.id} issue={issue} />
                ))}
              </div>

              <div className="issue-form">
                <input
                  type="text"
                  placeholder="Task title"
                  value={draft.title}
                  onChange={(event) =>
                    setDrafts((previous) => ({
                      ...previous,
                      [section.id]: { ...draft, title: event.target.value },
                    }))
                  }
                />
                <textarea
                  placeholder="Description"
                  value={draft.description}
                  onChange={(event) =>
                    setDrafts((previous) => ({
                      ...previous,
                      [section.id]: { ...draft, description: event.target.value },
                    }))
                  }
                />
                <button className="button button-primary" type="button" onClick={() => void handleCreateIssue(section.id)}>
                  Add task
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </AppLayout>
  )
}
