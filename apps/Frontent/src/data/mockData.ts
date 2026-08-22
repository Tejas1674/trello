import type { Board, Organization, User } from '../types'

export const currentUser: User = {
  id: 'u-1',
  email: 'aisha@trello.app',
  name: 'Aisha Verma',
  description: 'Product lead and workspace admin.',
}

export const organizations: Organization[] = [
  {
    id: 'org-1',
    name: 'Product Team',
    description: 'Roadmap planning and launch coordination.',
    members: [
      currentUser,
      { id: 'u-2', email: 'rohan@trello.app', name: 'Rohan' },
      { id: 'u-3', email: 'maya@trello.app', name: 'Maya' },
    ],
  },
  {
    id: 'org-2',
    name: 'Marketing',
    description: 'Campaign planning and brand feedback.',
    members: [
      currentUser,
      { id: 'u-4', email: 'sam@trello.app', name: 'Sam' },
    ],
  },
]

export const demoBoards: Board[] = [
  {
    id: 'board-1',
    title: 'Sprint Board',
    description: 'Internal team planning for this sprint.',
    organizationId: 'org-1',
    sections: [
      {
        id: 'todo',
        title: 'To do',
        issues: [
          { id: 'i-1', title: 'Finalize onboarding flow', description: 'Review first-time use checklist.', assignee: 'Aisha', priority: 'High' },
          { id: 'i-2', title: 'Fix mobile nav bug', description: 'Header overlaps on smaller screens.', assignee: 'Maya', priority: 'Medium' },
        ],
      },
      {
        id: 'doing',
        title: 'In progress',
        issues: [
          { id: 'i-3', title: 'Ship dashboard refinements', description: 'Update weekly metrics cards and CTA buttons.', assignee: 'Rohan', priority: 'High' },
        ],
      },
      {
        id: 'done',
        title: 'Done',
        issues: [
          { id: 'i-4', title: 'Connect auth flow', description: 'Login and signup API is connected.', assignee: 'Aisha', priority: 'Low' },
        ],
      },
    ],
  },
  {
    id: 'board-2',
    title: 'Campaign Tracker',
    description: 'Weekly marketing launch queue.',
    organizationId: 'org-2',
    sections: [
      {
        id: 'todo',
        title: 'To do',
        issues: [
          { id: 'i-5', title: 'Collect product shots', description: 'Request updated photography pack for landing page.', assignee: 'Sam', priority: 'Medium' },
        ],
      },
      {
        id: 'doing',
        title: 'In progress',
        issues: [],
      },
      {
        id: 'done',
        title: 'Done',
        issues: [
          { id: 'i-6', title: 'Finalize campaign brief', description: 'Reviewed and approved by design lead.', assignee: 'Aisha', priority: 'Low' },
        ],
      },
    ],
  },
]
