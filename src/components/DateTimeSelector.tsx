import type { AreaType, Terminal } from '../types'

interface DateTimeSelectorProps {
  availableTimes: string[]
  targetTime: string
  terminal: Terminal
  areaType: AreaType
  onChangeTime: (time: string) => void
  onChangeTerminal: (terminal: Terminal) => void
  onChangeAreaType: (areaType: AreaType) => void
}

export function DateTimeSelector({
  availableTimes,
  targetTime,
  terminal,
  areaType,
  onChangeTime,
  onChangeTerminal,
  onChangeAreaType,
}: DateTimeSelectorProps) {
  return (
    <section className="date-time-selector">
      <div className="selector-card">
        <h3>시간</h3>
        <select className="time-select" value={targetTime} onChange={(event) => onChangeTime(event.target.value)}>
          {availableTimes.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
      </div>

      <div className="selector-card">
        <h3>터미널</h3>
        <div className="toggle-group">
          <button
            type="button"
            className={`toggle-button ${terminal === 'T1' ? 'active' : ''}`}
            aria-pressed={terminal === 'T1'}
            onClick={() => onChangeTerminal('T1')}
          >
            T1
          </button>
          <button
            type="button"
            className={`toggle-button ${terminal === 'T2' ? 'active' : ''}`}
            aria-pressed={terminal === 'T2'}
            onClick={() => onChangeTerminal('T2')}
          >
            T2
          </button>
        </div>
      </div>

      <div className="selector-card">
        <h3>구역</h3>
        <div className="toggle-group">
          <button
            type="button"
            className={`toggle-button ${areaType === 'ARRIVAL' ? 'active' : ''}`}
            aria-pressed={areaType === 'ARRIVAL'}
            onClick={() => onChangeAreaType('ARRIVAL')}
          >
            입국장
          </button>
          <button
            type="button"
            className={`toggle-button ${areaType === 'DEPARTURE' ? 'active' : ''}`}
            aria-pressed={areaType === 'DEPARTURE'}
            onClick={() => onChangeAreaType('DEPARTURE')}
          >
            출국장
          </button>
        </div>
      </div>
    </section>
  )
}
