import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { getChartTheme } from '../lib/chartTheme'

interface TerminalComparisonChartProps {
  data: { area: string; T1: number; T2: number }[]
  isDarkMode: boolean
}

export function TerminalComparisonChart({ data, isDarkMode }: TerminalComparisonChartProps) {
  const theme = getChartTheme(isDarkMode)

  return (
    <section className="terminal-comparison-chart">
      <h2>터미널별(T1/T2) 입국장·출국장 비교</h2>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} />
          <XAxis dataKey="area" stroke={theme.axis} tick={{ fill: theme.axis }} />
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
