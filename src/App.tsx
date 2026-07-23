import { useEffect, useMemo, useState } from 'react'
import { Header } from './components/Header'
import { DateTimeSelector } from './components/DateTimeSelector'
import { CongestionDetailCard } from './components/CongestionDetailCard'
import { TerminalComparisonChart } from './components/TerminalComparisonChart'
import { TerminalTrendChart } from './components/TerminalTrendChart'
import { FavoritesList } from './components/FavoritesList'
import { useDarkMode } from './hooks/useDarkMode'
import {
  buildAreaComparisonAtTime,
  buildTerminalComparisonSeries,
  fetchCongestionByDate,
  getCongestionDetail,
} from './lib/congestionApi'
import { addFavorite, deleteFavorite, getFavorites } from './lib/favoritesApi'
import { getCurrentUser, login, logout, signUp } from './lib/authApi'
import { ALL_TIMES } from './mock/mockCongestion'
import type { AreaType, AuthUser, CongestionSlot, Favorite, Terminal, TargetDate } from './types'

function App() {
  const [isDarkMode, toggleDarkMode] = useDarkMode()
  const [targetDate, setTargetDate] = useState<TargetDate>('today')
  const [targetTime, setTargetTime] = useState<string>('09:00')
  const [terminal, setTerminal] = useState<Terminal>('T1')
  const [areaType, setAreaType] = useState<AreaType>('ARRIVAL')
  const [slots, setSlots] = useState<CongestionSlot[]>([])
  const [user, setUser] = useState<AuthUser | null>(null)
  const [favorites, setFavorites] = useState<Favorite[]>([])
  const [authError, setAuthError] = useState<string | null>(null)
  const [authMessage, setAuthMessage] = useState<string | null>(null)
  const [isAuthLoading, setIsAuthLoading] = useState(false)

  useEffect(() => {
    fetchCongestionByDate(targetDate).then(setSlots)
  }, [targetDate])

  useEffect(() => {
    getCurrentUser().then(setUser)
  }, [])

  useEffect(() => {
    if (!user) {
      setFavorites([])
      return
    }
    getFavorites(user.id).then(setFavorites)
  }, [user])

  const detail = useMemo(
    () => getCongestionDetail(slots, terminal, areaType, targetTime),
    [slots, terminal, areaType, targetTime],
  )

  const trendData = useMemo(() => buildTerminalComparisonSeries(slots, areaType), [slots, areaType])

  const areaComparisonData = useMemo(
    () => buildAreaComparisonAtTime(slots, targetTime),
    [slots, targetTime],
  )

  async function handleLogin(email: string, password: string) {
    setIsAuthLoading(true)
    setAuthError(null)
    setAuthMessage(null)
    try {
      const loggedInUser = await login(email, password)
      setUser(loggedInUser)
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : '로그인 중 오류가 발생했습니다.')
    } finally {
      setIsAuthLoading(false)
    }
  }

  async function handleSignUp(email: string, password: string) {
    setIsAuthLoading(true)
    setAuthError(null)
    setAuthMessage(null)
    try {
      const { user: signedUpUser, needsEmailConfirmation } = await signUp(email, password)
      if (needsEmailConfirmation) {
        setAuthMessage('가입 확인 이메일을 보냈어요. 이메일 인증 후 로그인해주세요.')
      } else {
        setUser(signedUpUser)
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : '회원가입 중 오류가 발생했습니다.')
    } finally {
      setIsAuthLoading(false)
    }
  }

  async function handleLogout() {
    await logout()
    setUser(null)
  }

  async function handleAddFavorite() {
    if (!user) return
    const favorite = await addFavorite({ userId: user.id, targetDate, targetTime })
    setFavorites((prev) => [...prev, favorite])
  }

  async function handleDeleteFavorite(id: string) {
    await deleteFavorite(id)
    setFavorites((prev) => prev.filter((favorite) => favorite.id !== id))
  }

  function handleSelectFavorite(favorite: Favorite) {
    const todayStr = new Date().toISOString().slice(0, 10)
    const tomorrowDate = new Date()
    tomorrowDate.setDate(tomorrowDate.getDate() + 1)
    const tomorrowStr = tomorrowDate.toISOString().slice(0, 10)

    if (favorite.adate === todayStr) setTargetDate('today')
    else if (favorite.adate === tomorrowStr) setTargetDate('tomorrow')

    setTargetTime(favorite.atime)
  }

  return (
    <div className="app">
      <Header
        targetDate={targetDate}
        onSelectToday={() => setTargetDate('today')}
        onSelectTomorrow={() => setTargetDate('tomorrow')}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
        user={user}
        onLogin={handleLogin}
        onSignUp={handleSignUp}
        onLogout={handleLogout}
        authError={authError}
        authMessage={authMessage}
        isAuthLoading={isAuthLoading}
      />
      <main className="layout">
        <section className="main-panel">
          <DateTimeSelector
            availableTimes={ALL_TIMES}
            targetTime={targetTime}
            terminal={terminal}
            areaType={areaType}
            onChangeTime={setTargetTime}
            onChangeTerminal={setTerminal}
            onChangeAreaType={setAreaType}
          />
          <CongestionDetailCard detail={detail} isLoggedIn={!!user} onAddFavorite={handleAddFavorite} />
          <TerminalComparisonChart data={areaComparisonData} isDarkMode={isDarkMode} />
          <TerminalTrendChart data={trendData} areaType={areaType} isDarkMode={isDarkMode} />
        </section>
        <aside className="side-panel">
          <FavoritesList
            favorites={favorites}
            isLoggedIn={!!user}
            onSelectFavorite={handleSelectFavorite}
            onDeleteFavorite={handleDeleteFavorite}
          />
        </aside>
      </main>
    </div>
  )
}

export default App
