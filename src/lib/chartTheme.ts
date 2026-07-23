export interface ChartTheme {
  grid: string
  axis: string
  tooltipBg: string
  tooltipBorder: string
  t1: string
  t2: string
}

const LIGHT_THEME: ChartTheme = {
  grid: '#d1d5db',
  axis: '#111827',
  tooltipBg: '#f3f4f6',
  tooltipBorder: '#d1d5db',
  t1: '#2563eb',
  t2: '#f97316',
}

const DARK_THEME: ChartTheme = {
  grid: '#334155',
  axis: '#e5e7eb',
  tooltipBg: '#1e293b',
  tooltipBorder: '#334155',
  t1: '#60a5fa',
  t2: '#fb923c',
}

export function getChartTheme(isDarkMode: boolean): ChartTheme {
  return isDarkMode ? DARK_THEME : LIGHT_THEME
}
