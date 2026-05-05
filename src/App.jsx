import Header from "./components/Header.jsx";
import RadarChart from "./components/RadarChart.jsx";
import HypothesisBar from "./components/HypothesisBar.jsx";
import Signals from "./components/Signals.jsx";
import Report from "./components/Report.jsx";

export const analysisData = {
  phase: {
    current: "Early Crisis",
    confidence: "Medium",
  },
  signals: {
    economic: 0.7,
    political: 0.8,
    social: 0.75,
    global: 0.65,
  },
  signal_direction: {
    inflation: "elevated",
    interest_rates: "high",
    debt: "rising",
    trust: "declining",
    polarization: "increasing",
    conflict: "rising",
  },
  hypotheses: [
    {
      name: "Late Unraveling",
      weight: 0.35,
    },
    {
      name: "Early Crisis",
      weight: 0.65,
    },
  ],
  main_insight:
    "Multiple domains now show simultaneous stress rather than isolated strain, which is a structural shift. Institutional trust is declining across political systems while geopolitical conflict and fiscal pressure are rising together. The pattern is consistent with an Early Crisis phase, though key thresholds have not yet been crossed.",
  watch_signals: [
    "Rapid escalation in geopolitical conflict zones",
    "Sharp rise in unemployment across major economies",
    "Emergency fiscal or monetary policy measures",
    "Breakdown of major multilateral institutions",
    "Significant increase in domestic civil unrest",
  ],
  report: {
    phase_estimate: "Early Crisis (with medium confidence)",
    summary:
      "The global environment over the past 12 to 24 months shows a meaningful accumulation of stress signals across economic, political, social, and geopolitical domains. No single domain is in acute breakdown, but the combination and direction of signals point more toward the opening of a Crisis phase than the tail end of an Unraveling.",
    hypotheses: [
      {
        name: "Late Unraveling",
        weight: "35%",
        support: [
          "Major economies have not collapsed and growth, though slow, continues in most regions",
          "Democratic institutions in large democracies are still formally functioning",
          "Public markets remain operational and central banks have maintained control over inflation trajectories",
          "No world-scale conflict has emerged despite rising regional tensions",
        ],
        contradictions: [
          "Institutional trust has moved from decline to near-breakdown in several major democracies",
          "Fiscal positions in major economies are deteriorating structurally, not just cyclically",
          "Geopolitical fragmentation is accelerating, not stabilizing",
          "Social cohesion metrics and generational trust in institutions are at historically low levels in multiple countries",
        ],
      },
      {
        name: "Early Crisis",
        weight: "65%",
        support: [
          "Public discourse reflects a widespread sense that existing institutions cannot solve core problems",
          "Policy direction in multiple countries suggests reactive emergency-style fiscal and monetary decisions",
          "Geopolitical conflict is no longer localized and is reshaping global trade and alliance structures",
          "Generational inequality and housing costs have produced a structural social fracture in many high-income countries",
          "Political polarization has crossed from ideological disagreement into systemic delegitimization of opponents",
        ],
        contradictions: [
          "A full-scale financial crisis or institutional collapse has not occurred",
          "Consumer spending in major economies remains resilient in some areas",
          "The speed of escalation has been slower than historical Crisis periods suggest",
        ],
      },
    ],
    key_signals: {
      economic:
        "Inflation, while moderating from its recent peak, remains above central bank targets in key economies. Interest rates are elevated and fiscal debt loads are rising structurally in the United States, United Kingdom, and parts of the eurozone. Growth is slow and uneven. Recent reporting suggests that refinancing costs for sovereign debt are becoming a structural pressure rather than a temporary one.",
      political:
        "Trust in governments and legislatures is at or near generational lows across multiple major democracies. Electoral volatility is increasing and incumbent governments are being voted out at unusually high rates. In several countries, public discourse reflects not just dissatisfaction but active rejection of the legitimacy of opponents. Policy direction suggests difficulty building durable governing coalitions.",
      social:
        "Generational tension around housing, wealth, and economic opportunity has become a structural feature of discourse in most high-income countries. Social unrest, while not reaching the scale of major historical ruptures, has increased in frequency and geographic spread. Inequality remains elevated and the perception of fairness in economic systems is declining according to broad survey patterns.",
      global:
        "The Russia-Ukraine war has persisted beyond initial expectations and has reshaped European security architecture. Conflict in the Middle East has broadened its regional footprint. US-China rivalry is accelerating decoupling in technology and trade. Multilateral institutions are under increasing strain as major powers compete for influence rather than cooperate.",
    },
    interpretation:
      "The weight of evidence points toward Early Crisis rather than Late Unraveling. The key distinction is not the severity of any single problem but the simultaneous stress across multiple domains and the declining capacity of institutions to absorb that stress. In an Unraveling, institutions weaken but problems remain somewhat bounded. In an Early Crisis, problems in one domain begin to compound problems in others. That compounding pattern is now visible. This conclusion carries medium confidence. The absence of a sharp catalytic event, the continued functioning of financial systems, and the resilience of consumer behavior in parts of the global economy are genuine counterpoints that should not be dismissed.",
    watch_next: [
      "Rapid escalation in geopolitical conflict zones",
      "Sharp rise in unemployment across major economies",
      "Emergency fiscal or monetary policy measures",
      "Breakdown of major multilateral institutions",
      "Significant increase in domestic civil unrest",
    ],
  },
};

function App() {
  return (
    <div className="app">
      <div className="noise-overlay"></div>
      <div className="grid-bg"></div>
      <div className="content">
        <Header data={analysisData} />
        <div className="dashboard-grid">
          <div className="card card-radar">
            <RadarChart data={analysisData} />
          </div>
          <div className="card card-hypothesis">
            <HypothesisBar data={analysisData} />
          </div>
          <div className="card card-signals">
            <Signals data={analysisData} />
          </div>
        </div>
        <div className="card card-report">
          <Report data={analysisData} />
        </div>
        <footer className="footer">
          <span>Fourth Turning Framework Analysis</span>
          <span className="footer-dot">·</span>
          <span>Based on Strauss-Howe Generational Theory</span>
          <span className="footer-dot">·</span>
          <span>Medium Confidence</span>
        </footer>
      </div>
    </div>
  );
}

export default App;
