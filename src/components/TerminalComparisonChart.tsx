import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { getChartTheme } from '../lib/chartTheme'
import type { AreaType } from '../types'

interface TerminalComparisonChartProps {
  data: { targetTime: string; T1: number; T2: number }[]
  areaType: AreaType
  isDarkMode: boolean
}

export function TerminalComparisonChart({ data, areaType, isDarkMode }: TerminalComparisonChartProps) {
  const theme = getChartTheme(isDarkMode)

  return (
    <section className="terminal-comparison-chart">
      <h2>{areaType === 'ARRIVAL' ? '입국장' : '출국장'} 터미널별(T1/T2) 비교</h2>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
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
          <Bar dataKey="T1" fill={theme.t1} name="T1" />
          <Bar dataKey="T2" fill={theme.t2} name="T2" />
        </BarChart>
      </ResponsiveContainer>
    </section>
  )
}
