import type { Favorite, TargetDate } from '../types'
import { supabase } from './supabaseClient'

interface FavoriteRow {
  id: string
  user_id: string
  adate: string
  atime: string
  created_at: string
}

function toFavorite(row: FavoriteRow): Favorite {
  return {
    id: row.id,
    userId: row.user_id,
    adate: row.adate,
    atime: row.atime.slice(0, 5),
    createdAt: row.created_at,
  }
}

function toAdate(targetDate: TargetDate): string {
  const date = new Date()
  if (targetDate === 'tomorrow') date.setDate(date.getDate() + 1)
  return date.toISOString().slice(0, 10)
}

export async function getFavorites(userId: string): Promise<Favorite[]> {
  const { data, error } = await supabase
    .from('favorites')
    .select('id, user_id, adate, atime, created_at')
    .eq('user_id', userId)
    .order('adate', { ascending: true })
    .order('atime', { ascending: true })

  if (error) throw error
  return (data ?? []).map(toFavorite)
}

export async function addFavorite(input: {
  userId: string
  targetDate: TargetDate
  targetTime: string
}): Promise<Favorite> {
  const { data, error } = await supabase
    .from('favorites')
    .insert({ user_id: input.userId, adate: toAdate(input.targetDate), atime: input.targetTime })
    .select('id, user_id, adate, atime, created_at')
    .single()

  if (error) throw error
  return toFavorite(data)
}

export async function deleteFavorite(id: string): Promise<void> {
  const { error } = await supabase.from('favorites').delete().eq('id', id)
  if (error) throw error
}
