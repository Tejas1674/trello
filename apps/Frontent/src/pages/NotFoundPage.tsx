import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <div className="not-found">
      <div>
        <h2>Page not found</h2>
        <Link to="/dashboard" className="button button-primary">Go home</Link>
      </div>
    </div>
  )
}
