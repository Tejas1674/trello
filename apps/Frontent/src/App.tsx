import { BrowserRouter, Route, Routes } from 'react-router'
import { useEffect, useState } from 'react'
import './App.css'
import { demoBoards, organizations, currentUser } from './data/mockData'
import { clearAuthToken, fetchCurrentUser, getAuthToken, loginUser, signupUser } from './lib/api'
import type { User } from './types'
import { LandingPage } from './pages/LandingPage'
import { AuthPage } from './pages/AuthPage'
import { DashboardPage } from './pages/DashboardPage'
import { OrganizationPage } from './pages/OrganizationPage'
import { BoardPage } from './pages/BoardPage'
import { ProfilePage } from './pages/ProfilePage'
import { SettingsPage } from './pages/SettingsPage'
import { NotFoundPage } from './pages/NotFoundPage'

function App() {
  const [token, setToken] = useState<string | null>(getAuthToken())
  const [user, setUser] = useState<User | null>(null)
  const [isBooting, setIsBooting] = useState(true)

  useEffect(() => {
    let active = true

    const loadCurrentUser = async () => {
      if (!token) {
        setUser(null)
        setIsBooting(false)
        return
      }

      try {
        const response = await fetchCurrentUser()
        if (active) {
          setUser({
            ...currentUser,
            ...(response.data ?? {}),
            email: response.data?.email ?? currentUser.email,
            name: response.data?.name ?? response.data?.email ?? currentUser.name,
          })
        }
      } catch {
        clearAuthToken()
        if (active) {
          setUser(null)
          setToken(null)
        }
      } finally {
        if (active) {
          setIsBooting(false)
        }
      }
    }

    loadCurrentUser()

    return () => {
      active = false
    }
  }, [token])

  const handleLogin = async (email: string, password: string) => {
    await loginUser(email, password)
    const response = await fetchCurrentUser()
    setUser({
      ...currentUser,
      ...(response.data ?? {}),
      email: response.data?.email ?? email,
      name: response.data?.name ?? response.data?.email ?? currentUser.name,
    })
    setToken(getAuthToken())
  }

  const handleSignup = async (email: string, password: string) => {
    await signupUser(email, password)
    await loginUser(email, password)
    const response = await fetchCurrentUser()
    setUser({
      ...currentUser,
      ...(response.data ?? {}),
      email: response.data?.email ?? email,
      name: response.data?.name ?? response.data?.email ?? currentUser.name,
    })
    setToken(getAuthToken())
  }

  if (isBooting) {
    return <div className="loading-screen">Loading your workspace…</div>
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage isAuthenticated={Boolean(user)} />} />
        <Route
          path="/login"
          element={<AuthPage mode="login" onSubmit={handleLogin} />}
        />
        <Route
          path="/signup"
          element={<AuthPage mode="signup" onSubmit={handleSignup} />}
        />
        <Route
          path="/dashboard"
          element={<DashboardPage user={user} boards={demoBoards} organizations={organizations} />}
        />
        <Route
          path="/organizations/:orgId"
          element={<OrganizationPage user={user} organizations={organizations} boards={demoBoards} />}
        />
        <Route
          path="/boards/:boardId"
          element={<BoardPage user={user} boards={demoBoards} />}
        />
        <Route path="/profile" element={<ProfilePage user={user} />} />
        <Route path="/settings" element={<SettingsPage user={user} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
