function Report({ data }) {
  const { report, watch_signals } = data;

  return (
    <div className="report-section">
      <div className="report-header">
        <div className="report-header-left">
          <span className="report-eyebrow">STRUCTURED ANALYSIS</span>
          <h2 className="report-title">Full Intelligence Report</h2>
        </div>
        <div className="report-phase-tag">
          <span className="report-phase-label">PHASE ESTIMATE</span>
          <span className="report-phase-value">{report.phase_estimate}</span>
        </div>
      </div>

      <div className="report-body">
        <div className="report-col report-col-left">
          <div className="report-block">
            <h3 className="report-block-title">Overview</h3>
            <p className="report-text">{report.summary}</p>
          </div>

          <div className="report-block">
            <h3 className="report-block-title">Competing Hypotheses</h3>
            {report.hypotheses.map((h) => (
              <div key={h.name} className="hypothesis-card">
                <div className="hyp-card-header">
                  <span className="hyp-card-name">{h.name}</span>
                  <span className="hyp-card-weight">{h.weight} weight</span>
                </div>
                <div className="hyp-card-body">
                  <div className="hyp-col">
                    <span className="hyp-col-label support-label">
                      Supporting
                    </span>
                    <ul className="hyp-list">
                      {h.support.map((s, i) => (
                        <li key={i} className="hyp-list-item support-item">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="hyp-col">
                    <span className="hyp-col-label contra-label">
                      Contradicting
                    </span>
                    <ul className="hyp-list">
                      {h.contradictions.map((c, i) => (
                        <li key={i} className="hyp-list-item contra-item">
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="report-col report-col-right">
          <div className="report-block">
            <h3 className="report-block-title">Key Signals by Domain</h3>
            {Object.entries(report.key_signals).map(([domain, text]) => (
              <div key={domain} className="domain-signal-block">
                <span className="domain-signal-name">
                  {domain.charAt(0).toUpperCase() + domain.slice(1)}
                </span>
                <p className="domain-signal-text">{text}</p>
              </div>
            ))}
          </div>

          <div className="report-block">
            <h3 className="report-block-title">Interpretation</h3>
            <p className="report-text">{report.interpretation}</p>
          </div>

          <div className="report-block watch-block">
            <h3 className="report-block-title">What to Watch</h3>
            <p className="watch-sub">
              Signals that would shift the phase estimate in the next 6 to 12
              months
            </p>
            <ul className="watch-list">
              {watch_signals.map((s, i) => (
                <li key={i} className="watch-item">
                  <span className="watch-bullet">&#9650;</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="report-block sources-block">
            <h3 className="report-block-title">Reference Frameworks</h3>
            <div className="sources-list">
              <a
                className="source-link"
                href="https://www.imf.org"
                target="_blank"
                rel="noreferrer"
              >
                IMF World Economic Outlook
              </a>
              <a
                className="source-link"
                href="https://www.worldbank.org"
                target="_blank"
                rel="noreferrer"
              >
                World Bank Global Reports
              </a>
              <a
                className="source-link"
                href="https://www.reuters.com"
                target="_blank"
                rel="noreferrer"
              >
                Reuters Global Coverage
              </a>
              <a
                className="source-link"
                href="https://www.bbc.com/news"
                target="_blank"
                rel="noreferrer"
              >
                BBC World News
              </a>
            </div>
            <p className="sources-note">
              Analysis is based on widely observed global patterns and public
              discourse. No statistics are fabricated.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Report;
