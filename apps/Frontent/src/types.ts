export type User = {
  id: string
  email: string
  profilePhoto?: string | null
  description?: string | null
  name?: string
}

export type Issue = {
  id: string
  title: string
  description?: string | null
  assignee?: string
  priority?: 'Low' | 'Medium' | 'High'
}

export type Section = {
  id: string
  title: string
  issues: Issue[]
}

export type Board = {
  id: string
  title: string
  description: string
  organizationId: string
  sections: Section[]
}

export type Organization = {
  id: string
  name: string
  description: string
  members: User[]
}
