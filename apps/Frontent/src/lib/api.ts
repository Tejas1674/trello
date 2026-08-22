import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export const api = axios.create({
  baseURL: API_BASE_URL,
})

export const getAuthToken = () => localStorage.getItem('trello_token')

export const setAuthToken = (token: string) => {
  localStorage.setItem('trello_token', token)
  api.defaults.headers.common.Authorization = `Bearer ${token}`
}

export const clearAuthToken = () => {
  localStorage.removeItem('trello_token')
  delete api.defaults.headers.common.Authorization
}

const token = getAuthToken()
if (token) {
  api.defaults.headers.common.Authorization = `Bearer ${token}`
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearAuthToken()
    }
    return Promise.reject(error)
  },
)

export async function loginUser(email: string, password: string) {
  const response = await api.post('/api/v1/auth/login', { email, password })
  const tokenValue = response.data?.token as string | undefined

  if (!tokenValue) {
    throw new Error('No auth token returned from backend')
  }

  setAuthToken(tokenValue)
  return response
}

export async function signupUser(email: string, password: string) {
  return api.post('/api/v1/auth/signup', { email, password })
}

export async function fetchCurrentUser() {
  return api.get('/api/v1/auth/me')
}

export async function fetchBoards(orgId: string) {
  return api.get('/api/v1/boards', { params: { orgId } })
}

export async function createBoard(orgId: string, title: string) {
  return api.post('/api/v1/boards', { orgId, title })
}

export async function createIssue(sectionId: string, payload: { title: string; description?: string }) {
  return api.post(`/api/v1/issue/${sectionId}`, payload)
}
