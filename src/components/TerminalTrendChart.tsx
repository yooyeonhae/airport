import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { getChartTheme } from '../lib/chartTheme'
import type { AreaType } from '../types'

interface TerminalTrendChartProps {
  data: { targetTime: string; T1: number; T2: number }[]
  areaType: AreaType
  isDarkMode: boolean
}

export function TerminalTrendChart({ data, areaType, isDarkMode }: TerminalTrendChartProps) {
  const theme = getChartTheme(isDarkMode)

  return (
    <section className="terminal-trend-chart">
      <h2>{areaType === 'ARRIVAL' ? '입국장' : '출국장'} 시간대별 추이</h2>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} />
          <XAxis
            dataKey="targetTime"
            stroke={theme.axis}
            tick={{ fill: theme.axis, fontSize: 12 }}
            interval={1}
          />
          <YAxis stroke={theme.axis} tick={{ fill: theme.axis }} />
          <Tooltip contentStyle={{ backgroundColor: theme.tooltipBg, border: `1px solid ${theme.tooltipBorder}`, color: theme.axis }} />
          <Legend wrapperStyle={{ color: theme.axis }} />
          <Line type="monotone" dataKey="T1" stroke={theme.t1} name="T1" strokeWidth={2} />
          <Line type="monotone" dataKey="T2" stroke={theme.t2} name="T2" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </section>
  )
}
