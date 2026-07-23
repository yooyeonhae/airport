import { useState } from 'react'
import type { AuthUser } from '../types'

interface AuthButtonProps {
  user: AuthUser | null
  onLogin: (email: string, password: string) => Promise<void>
  onSignUp: (email: string, password: string) => Promise<void>
  onLogout: () => void
  authError: string | null
  authMessage: string | null
  isAuthLoading: boolean
}

export function AuthButton({
  user,
  onLogin,
  onSignUp,
  onLogout,
  authError,
  authMessage,
  isAuthLoading,
}: AuthButtonProps) {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  if (user) {
    return (
      <div className="auth-button">
        <span>{user.email}</span>
        <button type="button" onClick={onLogout}>
          로그아웃
        </button>
      </div>
    )
  }

  async function handleLoginSubmit(event: React.FormEvent) {
    event.preventDefault()
    await onLogin(email, password)
  }

  async function handleSignUpClick() {
    await onSignUp(email, password)
  }

  return (
    <div className="auth-button">
      <button type="button" onClick={() => setIsFormOpen((prev) => !prev)}>
        로그인 / 회원가입
      </button>
      {isFormOpen && (
        <form className="auth-form" onSubmit={handleLoginSubmit}>
          <input
            type="email"
            placeholder="이메일"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <input
            type="password"
            placeholder="비밀번호 (6자 이상)"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            minLength={6}
          />
          <div className="auth-form-actions">
            <button type="submit" disabled={isAuthLoading}>
              로그인
            </button>
            <button type="button" onClick={handleSignUpClick} disabled={isAuthLoading}>
              회원가입
            </button>
          </div>
          {authError && <p className="error-message">{authError}</p>}
          {authMessage && <p className="hint">{authMessage}</p>}
        </form>
      )}
    </div>
  )
}
