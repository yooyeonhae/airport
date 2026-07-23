import type { AuthUser, TargetDate } from '../types'
import { AuthButton } from './AuthButton'

interface HeaderProps {
  targetDate: TargetDate
  onSelectToday: () => void
  onSelectTomorrow: () => void
  isDarkMode: boolean
  onToggleDarkMode: () => void
  user: AuthUser | null
  onLogin: (email: string, password: string) => Promise<void>
  onSignUp: (email: string, password: string) => Promise<void>
  onLogout: () => void
  authError: string | null
  authMessage: string | null
  isAuthLoading: boolean
}

export function Header({
  targetDate,
  onSelectToday,
  onSelectTomorrow,
  isDarkMode,
  onToggleDarkMode,
  user,
  onLogin,
  onSignUp,
  onLogout,
  authError,
  authMessage,
  isAuthLoading,
}: HeaderProps) {
  return (
    <header className="header">
      <h1>인천공항 혼잡도 대시보드</h1>
      <div className="header-controls">
        <button type="button" onClick={onSelectToday} aria-pressed={targetDate === 'today'}>
          오늘
        </button>
        <button type="button" onClick={onSelectTomorrow} aria-pressed={targetDate === 'tomorrow'}>
          내일
        </button>
        <button type="button" onClick={onToggleDarkMode}>
          {isDarkMode ? '라이트 모드' : '다크 모드'}
        </button>
        <AuthButton
          user={user}
          onLogin={onLogin}
          onSignUp={onSignUp}
          onLogout={onLogout}
          authError={authError}
          authMessage={authMessage}
          isAuthLoading={isAuthLoading}
        />
      </div>
    </header>
  )
}
