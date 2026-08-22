import { useParams } from 'react-router'
import { AppLayout } from '../components/Layout'
import { BoardCard } from '../components/BoardCard'
import type { Board, Organization, User } from '../types'

export function OrganizationPage({
  user,
  organizations,
  boards,
}: {
  user: User | null
  organizations: Organization[]
  boards: Board[]
}) {
  const { orgId } = useParams()
  const organization = organizations.find((item) => item.id === orgId) ?? organizations[0]
  const orgBoards = boards.filter((board) => board.organizationId === organization.id)

  if (!user) {
    return null
  }

  return (
    <AppLayout user={user}>
      <div className="page-header">
        <div>
          <p className="eyebrow">Organization</p>
          <h2>{organization.name}</h2>
        </div>
      </div>

      <div className="organization-layout">
        <section className="info-card">
          <h3>About</h3>
          <p>{organization.description}</p>
        </section>

        <section className="info-card">
          <h3>Members</h3>
          <div className="member-list">
            {organization.members.map((member) => (
              <div key={member.id} className="member-item">
                <div className="avatar">{(member.name ?? member.email ?? 'U').slice(0, 2).toUpperCase()}</div>
                <div>
                  <strong>{member.name ?? member.email}</strong>
                  <span>{member.email}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="panel-section">
        <div className="panel-header">
          <h3>Boards in this organization</h3>
        </div>

        <div className="board-grid small-grid">
          {orgBoards.map((board) => (
            <BoardCard key={board.id} board={board} />
          ))}
        </div>
      </div>
    </AppLayout>
  )
}
