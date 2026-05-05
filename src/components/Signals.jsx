const directionMap = {
  rising: { arrow: "↑", cls: "dir-up", label: "Rising" },
  increasing: { arrow: "↑", cls: "dir-up", label: "Increasing" },
  elevated: { arrow: "↑", cls: "dir-up", label: "Elevated" },
  high: { arrow: "↑", cls: "dir-up", label: "High" },
  declining: { arrow: "↓", cls: "dir-down", label: "Declining" },
  decreasing: { arrow: "↓", cls: "dir-down", label: "Decreasing" },
  stable: { arrow: "→", cls: "dir-stable", label: "Stable" },
};

const signalMeta = {
  inflation: { label: "Inflation", domain: "Economic" },
  interest_rates: { label: "Interest Rates", domain: "Economic" },
  debt: { label: "Debt Levels", domain: "Economic" },
  trust: { label: "Institutional Trust", domain: "Political" },
  polarization: { label: "Polarization", domain: "Political" },
  conflict: { label: "Global Conflict", domain: "Global" },
};

function Signals({ data }) {
  const { signal_direction } = data;

  const domainOrder = ["Economic", "Political", "Global"];

  const grouped = {};
  domainOrder.forEach((d) => {
    grouped[d] = [];
  });

  Object.entries(signal_direction).forEach(([key, val]) => {
    const meta = signalMeta[key];
    if (!meta) return;
    const dir = directionMap[val] || directionMap["stable"];
    grouped[meta.domain].push({ key, label: meta.label, dir, rawVal: val });
  });

  return (
    <div className="chart-section">
      <div className="chart-header">
        <h2 className="chart-title">Signal Directions</h2>
        <p className="chart-subtitle">Current trend by indicator</p>
      </div>
      <div className="signals-grid">
        {domainOrder.map((domain) => (
          <div key={domain} className="signal-domain-group">
            <span className="signal-domain-label">{domain}</span>
            {grouped[domain].map((sig) => (
              <div key={sig.key} className="signal-row">
                <span className="signal-label">{sig.label}</span>
                <div className="signal-right">
                  <span className="signal-raw">{sig.rawVal}</span>
                  <span className={`signal-arrow ${sig.dir.cls}`}>
                    {sig.dir.arrow}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="signals-legend">
        <span className="legend-item">
          <span className="dir-up">↑</span> Rising / Elevated
        </span>
        <span className="legend-item">
          <span className="dir-down">↓</span> Declining
        </span>
        <span className="legend-item">
          <span className="dir-stable">→</span> Stable
        </span>
      </div>
    </div>
  );
}

export default Signals;
