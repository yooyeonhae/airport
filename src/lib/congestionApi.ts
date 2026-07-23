import type { AreaType, CongestionSlot, Terminal, TargetDate } from '../types'
import { mockTodayT1, mockTodayT2, mockTomorrowT1, mockTomorrowT2 } from '../mock/mockCongestion'

const PASSGR_ANNCMT_ENDPOINT = 'https://apis.data.go.kr/B551177/passgrAnncmt/getPassgrAnncmt'

// 실제 응답 필드명이 아직 확정되지 않아(PRD.md 12절 항목 2) 느슨한 인덱스 타입으로 둔다.
export interface PassgrAnncmtItem {
  [key: string]: string | number | undefined
}

// selectdate: 0=오늘, 1=내일 (공공데이터포털 getPassgrAnncmt 스펙)
export async function getPassgrAnncmt(selectdate: 0 | 1): Promise<PassgrAnncmtItem[]> {
  const params = new URLSearchParams({
    serviceKey: import.meta.env.VITE_AIRPORT_API_KEY,
    selectdate: String(selectdate),
    type: 'json',
    numOfRows: '100',
    pageNo: '1',
  })

  const res = await fetch(`${PASSGR_ANNCMT_ENDPOINT}?${params.toString()}`)

  if (!res.ok) {
    throw new Error(`공공데이터포털 API 요청에 실패했습니다. (HTTP ${res.status})`)
  }

  const data = await res.json()
  console.log('[getPassgrAnncmt] 응답 데이터:', data)

  const resultCode = data?.response?.header?.resultCode
  const resultMsg = data?.response?.header?.resultMsg
  if (resultCode !== '00') {
    throw new Error(resultMsg || '공공데이터포털 API에서 오류가 발생했습니다.')
  }

  const items = data?.response?.body?.items
  if (!items) return []
  if (Array.isArray(items)) return items
  return items.item ? (Array.isArray(items.item) ? items.item : [items.item]) : []
}

// TODO: 실제 공공데이터포털 인천공항 혼잡도 API 연동으로 교체 예정 (현재는 mock 배열만 반환)
export async function fetchCongestionByDate(targetDate: TargetDate): Promise<CongestionSlot[]> {
  const slots =
    targetDate === 'today' ? [...mockTodayT1, ...mockTodayT2] : [...mockTomorrowT1, ...mockTomorrowT2]
  return Promise.resolve(slots)
}

export function getCongestionDetail(
  slots: CongestionSlot[],
  terminal: Terminal,
  areaType: AreaType,
  targetTime: string,
): CongestionSlot | undefined {
  return slots.find(
    (slot) => slot.terminal === terminal && slot.areaType === areaType && slot.targetTime === targetTime,
  )
}

const AREA_LABEL: Record<AreaType, string> = {
  ARRIVAL: '입국장',
  DEPARTURE: '출국장',
}

export function buildAreaComparisonAtTime(
  slots: CongestionSlot[],
  targetTime: string,
): { area: string; areaType: AreaType; T1: number; T2: number }[] {
  const areaTypes: AreaType[] = ['ARRIVAL', 'DEPARTURE']

  return areaTypes.map((areaType) => ({
    area: AREA_LABEL[areaType],
    areaType,
    T1: getCongestionDetail(slots, 'T1', areaType, targetTime)?.expectedPassengers ?? 0,
    T2: getCongestionDetail(slots, 'T2', areaType, targetTime)?.expectedPassengers ?? 0,
  }))
}

export function buildTerminalComparisonSeries(
  slots: CongestionSlot[],
  areaType: AreaType,
): { targetTime: string; T1: number; T2: number }[] {
  const times = Array.from(new Set(slots.map((slot) => slot.targetTime))).sort()

  return times.map((targetTime) => ({
    targetTime,
    T1:
      slots.find((slot) => slot.targetTime === targetTime && slot.terminal === 'T1' && slot.areaType === areaType)
        ?.expectedPassengers ?? 0,
    T2:
      slots.find((slot) => slot.targetTime === targetTime && slot.terminal === 'T2' && slot.areaType === areaType)
        ?.expectedPassengers ?? 0,
  }))
}
