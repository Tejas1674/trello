import { Link, useNavigate } from 'react-router'
import { useState } from 'react'

export function AuthPage({
  mode,
  onSubmit,
}: {
  mode: 'login' | 'signup'
  onSubmit: (email: string, password: string) => Promise<void>
}) {
  const navigate = useNavigate()
  const [email, setEmail] = useState('aisha@trello.app')
  const [password, setPassword] = useState('password123')
  const [name, setName] = useState('Aisha Verma')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isLogin = mode === 'login'

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await onSubmit(email, password)
      navigate('/dashboard')
    } catch (submitError) {
      const message = submitError instanceof Error ? submitError.message : 'Authentication failed.'
      setError(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="brand-wrap auth-brand">
          <div className="brand-mark">T</div>
          <span className="brand-name">Trello</span>
        </div>

        <h2>{isLogin ? 'Welcome back' : 'Create your account'}</h2>
        <p className="auth-subtitle">
          {isLogin ? 'Sign in to continue your work.' : 'Set up your workspace in a few steps.'}
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <label>
              Full name
              <input type="text" value={name} onChange={(event) => setName(event.target.value)} />
            </label>
          )}

          <label>
            Email
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>

          <label>
            Password
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
          </label>

          {error ? <div className="error-banner">{error}</div> : null}

          <button type="submit" className="button button-primary full-width" disabled={isSubmitting}>
            {isSubmitting ? 'Please wait...' : isLogin ? 'Login' : 'Create account'}
          </button>
        </form>

        <div className="auth-footer">
          <span>{isLogin ? 'Need an account?' : 'Already have an account?'}</span>
          <Link to={isLogin ? '/signup' : '/login'}>{isLogin ? 'Sign up' : 'Login'}</Link>
        </div>
      </div>
    </div>
  )
}
