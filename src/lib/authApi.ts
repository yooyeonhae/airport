import type { AuthUser } from '../types'
import { supabase } from './supabaseClient'

function toAuthUser(user: { id: string; email?: string | null } | null | undefined): AuthUser | null {
  if (!user || !user.email) return null
  return { id: user.id, email: user.email }
}

export async function signUp(
  email: string,
  password: string,
): Promise<{ user: AuthUser | null; needsEmailConfirmation: boolean }> {
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) throw error
  return {
    user: toAuthUser(data.user),
    needsEmailConfirmation: !data.session,
  }
}

export async function login(email: string, password: string): Promise<AuthUser | null> {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return toAuthUser(data.user)
}

export async function logout(): Promise<void> {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const { data, error } = await supabase.auth.getSession()
  if (error) throw error
  return toAuthUser(data.session?.user)
}
