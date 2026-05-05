import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts'

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="radar-tooltip">
        <span className="radar-tooltip-label">{payload[0].payload.name}</span>
        <span className="radar-tooltip-value">{Math.round(payload[0].value * 100)}%</span>
      </div>
    )
  }
  return null
}

function HypothesisBar({ data }) {
  const { hypotheses } = data

  const colors = ['#4a7be8', '#e8724a']

  return (
    <div className="chart-section">
      <div className="chart-header">
        <h2 className="chart-title">Competing Hypotheses</h2>
        <p className="chart-subtitle">Relative weight based on signal analysis</p>
      </div>

      <div className="hypothesis-bars">
        {hypotheses.map((h, i) => (
          <div key={h.name} className="hypothesis-item">
            <div className="hypothesis-label-row">
              <span className="hypothesis-name">{h.name}</span>
              <span className="hypothesis-pct">{Math.round(h.weight * 100)}%</span>
            </div>
            <div className="hypothesis-track">
              <div
                className="hypothesis-fill"
                style={{
                  width: `${h.weight * 100}%`,
                  background: colors[i]
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="hypothesis-chart-wrap">
        <ResponsiveContainer width="100%" height={160}>
          <BarChart
            data={hypotheses.map(h => ({ ...h, value: h.weight * 100 }))}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            barCategoryGap="30%"
          >
            <XAxis
              dataKey="name"
              tick={{ fill: '#8a9bb5', fontSize: 11, fontFamily: 'DM Mono, monospace' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fill: '#8a9bb5', fontSize: 10, fontFamily: 'DM Mono, monospace' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {hypotheses.map((_, i) => (
                <Cell key={i} fill={colors[i]} fillOpacity={0.85} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="hypothesis-note">
        <span className="note-icon">!</span>
        <span className="note-text">These are relative weights, not probabilities. Signals conflict and uncertainty remains.</span>
      </div>
    </div>
  )
}

export default HypothesisBar
