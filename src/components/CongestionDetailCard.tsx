import type { CongestionLevel, CongestionSlot } from '../types'
import { CONGESTION_ALERT_THRESHOLD } from '../lib/congestionApi'

const LEVEL_LABEL: Record<CongestionLevel, string> = {
  RELAXED: '여유',
  NORMAL: '보통',
  CROWDED: '혼잡',
  VERY_CROWDED: '매우 혼잡',
}

interface CongestionDetailCardProps {
  detail: CongestionSlot | undefined
  isLoggedIn: boolean
  onAddFavorite: () => void
}

export function CongestionDetailCard({ detail, isLoggedIn, onAddFavorite }: CongestionDetailCardProps) {
  if (!detail) {
    return (
      <section className="congestion-detail-card">
        <p>선택한 조건에 대한 데이터가 없습니다.</p>
      </section>
    )
  }

  const isAlert = detail.expectedPassengers >= CONGESTION_ALERT_THRESHOLD

  return (
    <section className={`congestion-detail-card${isAlert ? ' congestion-detail-card--alert' : ''}`}>
      <h2>
        {detail.terminal} · {detail.areaType === 'ARRIVAL' ? '입국장' : '출국장'} · {detail.targetTime}
      </h2>
      <p className="expected-passengers">{detail.expectedPassengers.toLocaleString()}명</p>
      <span className={`level-badge level-${detail.level.toLowerCase()}`}>{LEVEL_LABEL[detail.level]}</span>
      {isAlert && <p className="alert-text">⚠ 혼잡 주의 — 예상 승객이 많습니다.</p>}
      {isLoggedIn ? (
        <button type="button" onClick={onAddFavorite}>
          즐겨찾기에 추가
        </button>
      ) : (
        <p className="hint">로그인하면 즐겨찾기에 추가할 수 있어요.</p>
      )}
    </section>
  )
}
