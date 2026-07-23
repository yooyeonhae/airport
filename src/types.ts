export type Terminal = 'T1' | 'T2'
export type AreaType = 'ARRIVAL' | 'DEPARTURE'
export type CongestionLevel = 'RELAXED' | 'NORMAL' | 'CROWDED' | 'VERY_CROWDED'
export type TargetDate = 'today' | 'tomorrow'

export interface CongestionSlot {
  targetDate: TargetDate
  targetTime: string
  terminal: Terminal
  areaType: AreaType
  expectedPassengers: number
  level: CongestionLevel
}

export interface Favorite {
  id: string
  userId: string
  adate: string
  atime: string
  createdAt: string
}

export interface AuthUser {
  id: string
  email: string
}
