function Header({ data }) {
  const { phase, main_insight } = data

  const cyclePhases = [
    { label: "High", active: false },
    { label: "Awakening", active: false },
    { label: "Unraveling", active: false },
    { label: "Crisis", active: true }
  ]

  return (
    <header className="header">
      <div className="header-top">
        <div className="header-brand">
          <span className="brand-label">STRAUSS-HOWE</span>
          <h1 className="brand-title">Fourth Turning<br />Intelligence Dashboard</h1>
        </div>
        <div className="header-meta">
          <div className="phase-badge">
            <span className="phase-badge-label">CURRENT PHASE</span>
            <span className="phase-badge-value">{phase.current}</span>
          </div>
          <div className="confidence-badge">
            <span className="confidence-label">CONFIDENCE</span>
            <span className={`confidence-value confidence-${phase.confidence.toLowerCase()}`}>
              {phase.confidence}
            </span>
          </div>
        </div>
      </div>

      <div className="cycle-track">
        {cyclePhases.map((p, i) => (
          <div key={i} className={`cycle-step ${p.active ? 'cycle-step-active' : ''}`}>
            <div className="cycle-dot"></div>
            <span className="cycle-label">{p.label}</span>
            {i < cyclePhases.length - 1 && <div className="cycle-line"></div>}
          </div>
        ))}
      </div>

      <div className="header-insight">
        <span className="insight-prefix">ANALYSIS SUMMARY</span>
        <p className="insight-text">{main_insight}</p>
      </div>
    </header>
  )
}

export default Header
