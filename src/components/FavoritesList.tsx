import type { Favorite } from '../types'

interface FavoritesListProps {
  favorites: Favorite[]
  hotFavoriteIds: Set<string>
  isLoggedIn: boolean
  onSelectFavorite: (favorite: Favorite) => void
  onDeleteFavorite: (id: string) => void
}

export function FavoritesList({
  favorites,
  hotFavoriteIds,
  isLoggedIn,
  onSelectFavorite,
  onDeleteFavorite,
}: FavoritesListProps) {
  if (!isLoggedIn) {
    return (
      <section className="favorites-list">
        <h2>즐겨찾기</h2>
        <p>로그인 후 이용할 수 있어요.</p>
      </section>
    )
  }

  return (
    <section className="favorites-list">
      <h2>즐겨찾기</h2>
      {favorites.length === 0 ? (
        <p>저장된 즐겨찾기가 없습니다.</p>
      ) : (
        <ul>
          {favorites.map((favorite) => (
            <li key={favorite.id}>
              <button type="button" onClick={() => onSelectFavorite(favorite)}>
                {hotFavoriteIds.has(favorite.id) ? '🔥 ' : ''}
                {favorite.adate} · {favorite.atime}
              </button>
              <button type="button" onClick={() => onDeleteFavorite(favorite.id)} aria-label="즐겨찾기 삭제">
                삭제
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
