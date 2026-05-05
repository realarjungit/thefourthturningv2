import {
  RadarChart as RechartsRadar,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Tooltip
} from 'recharts'

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const val = payload[0].value
    return (
      <div className="radar-tooltip">
        <span className="radar-tooltip-label">{payload[0].payload.domain}</span>
        <span className="radar-tooltip-value">{Math.round(val * 100)}%</span>
      </div>
    )
  }
  return null
}

function RadarChart({ data }) {
  const { signals } = data

  const chartData = [
    { domain: 'Economic', value: signals.economic * 100 },
    { domain: 'Political', value: signals.political * 100 },
    { domain: 'Social', value: signals.social * 100 },
    { domain: 'Global', value: signals.global * 100 },
  ]

  return (
    <div className="chart-section">
      <div className="chart-header">
        <h2 className="chart-title">Signal Intensity</h2>
        <p className="chart-subtitle">Stress level across domains (0 to 100)</p>
      </div>
      <div className="radar-wrapper">
        <ResponsiveContainer width="100%" height={280}>
          <RechartsRadar data={chartData}>
            <PolarGrid
              stroke="rgba(255,255,255,0.08)"
              strokeWidth={1}
            />
            <PolarAngleAxis
              dataKey="domain"
              tick={{ fill: '#8a9bb5', fontSize: 12, fontFamily: 'DM Mono, monospace' }}
            />
            <Radar
              name="Signals"
              dataKey="value"
              stroke="#e8724a"
              fill="#e8724a"
              fillOpacity={0.2}
              strokeWidth={2}
              dot={{ fill: '#e8724a', r: 4 }}
            />
            <Tooltip content={<CustomTooltip />} />
          </RechartsRadar>
        </ResponsiveContainer>
      </div>
      <div className="radar-legend">
        {chartData.map((d) => (
          <div key={d.domain} className="radar-legend-item">
            <span className="radar-legend-domain">{d.domain}</span>
            <div className="radar-legend-bar-track">
              <div
                className="radar-legend-bar-fill"
                style={{ width: `${d.value}%` }}
              ></div>
            </div>
            <span className="radar-legend-pct">{d.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RadarChart
