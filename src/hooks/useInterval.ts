import { useEffect, useRef } from 'react'

// delayMs가 null이면 타이머를 멈춘다. callback은 ref에 담아 항상 최신 값을 참조하므로,
// 이 훅을 쓰는 쪽에서 useCallback 등으로 콜백을 안정화할 필요가 없다.
export function useInterval(callback: () => void, delayMs: number | null): void {
  const callbackRef = useRef(callback)
  callbackRef.current = callback

  useEffect(() => {
    if (delayMs === null) return

    const id = setInterval(() => callbackRef.current(), delayMs)
    return () => clearInterval(id)
  }, [delayMs])
}
