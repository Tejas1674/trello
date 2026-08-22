import { Link } from 'react-router'

export function LandingPage({ isAuthenticated }: { isAuthenticated: boolean }) {
  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="brand-wrap">
          <div className="brand-mark">T</div>
          <span className="brand-name">Trello</span>
        </div>

        <div className="landing-actions">
          {isAuthenticated ? (
            <Link to="/dashboard" className="button button-primary">Go to dashboard</Link>
          ) : (
            <>
              <Link to="/login" className="button button-secondary">Login</Link>
              <Link to="/signup" className="button button-primary">Start free</Link>
            </>
          )}
        </div>
      </header>

      <section className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">All-in-one work management</span>
          <h1>Plan, prioritize, and ship faster.</h1>
          <p>Turn ideas into action with shared boards, team visibility, and project planning built for shipping results.</p>
          <div className="hero-buttons">
            <Link to="/signup" className="button button-primary large">Get started</Link>
            <Link to="/dashboard" className="button button-secondary large">View demo</Link>
          </div>
        </div>

        <div className="hero-card">
          <div className="mini-header">
            <span className="dot green" />
            <span className="dot yellow" />
            <span className="dot red" />
          </div>

          <div className="mock-board">
            <div className="mock-column">
              <h4>To do</h4>
              <div className="mock-task accent">Finalize sprint brief</div>
              <div className="mock-task">QA checklist</div>
            </div>
            <div className="mock-column">
              <h4>Doing</h4>
              <div className="mock-task accent">Release homepage</div>
            </div>
            <div className="mock-column">
              <h4>Done</h4>
              <div className="mock-task">Design review</div>
            </div>
          </div>
        </div>
      </section>

      <section className="feature-grid">
        <div className="feature-card">
          <h3>Boards</h3>
          <p>Organize work by plan, campaign, sprint, or release.</p>
        </div>
        <div className="feature-card">
          <h3>Collaboration</h3>
          <p>Keep product, design, and marketing aligned in one place.</p>
        </div>
        <div className="feature-card">
          <h3>Reporting</h3>
          <p>Track progress with project health and workload visibility.</p>
        </div>
      </section>
    </div>
  )
}
