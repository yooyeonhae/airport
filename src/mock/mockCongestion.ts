import type { AreaType, CongestionLevel, CongestionSlot, Terminal, TargetDate } from '../types'

export const ALL_TIMES = Array.from({ length: 24 }, (_, hour) => `${String(hour).padStart(2, '0')}:00`)

function levelFromPassengers(passengers: number): CongestionLevel {
  if (passengers < 800) return 'RELAXED'
  if (passengers < 1600) return 'NORMAL'
  if (passengers < 2200) return 'CROWDED'
  return 'VERY_CROWDED'
}

// 새벽에 한산하고 낮~저녁에 붐비는 하루 패턴을 사인 곡선으로 흉내낸 시간별 mock 데이터 생성
function buildDaySlots(
  targetDate: TargetDate,
  terminal: Terminal,
  areaType: AreaType,
  peakPassengers: number,
): CongestionSlot[] {
  return ALL_TIMES.map((targetTime, hour) => {
    const wave = Math.sin(((hour - 5) / 24) * Math.PI * 2)
    const expectedPassengers = Math.max(100, Math.round(peakPassengers * (0.55 + 0.45 * wave)))
    return {
      targetDate,
      targetTime,
      terminal,
      areaType,
      expectedPassengers,
      level: levelFromPassengers(expectedPassengers),
    }
  })
}

export const mockTodayT1: CongestionSlot[] = [
  ...buildDaySlots('today', 'T1', 'ARRIVAL', 2600),
  ...buildDaySlots('today', 'T1', 'DEPARTURE', 2200),
]

export const mockTodayT2: CongestionSlot[] = [
  ...buildDaySlots('today', 'T2', 'ARRIVAL', 1900),
  ...buildDaySlots('today', 'T2', 'DEPARTURE', 1700),
]

export const mockTomorrowT1: CongestionSlot[] = [
  ...buildDaySlots('tomorrow', 'T1', 'ARRIVAL', 2400),
  ...buildDaySlots('tomorrow', 'T1', 'DEPARTURE', 2100),
]

export const mockTomorrowT2: CongestionSlot[] = [
  ...buildDaySlots('tomorrow', 'T2', 'ARRIVAL', 1800),
  ...buildDaySlots('tomorrow', 'T2', 'DEPARTURE', 1600),
]
