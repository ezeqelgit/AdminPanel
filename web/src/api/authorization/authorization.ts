import { getJson, postJson } from '../client'
import type { AuthUser } from '@/stores/authorization/auth.user'

export function authorization(payload: {
  login: string
  password: string
}) {
  return postJson<AuthUser>('/api/authorization', payload)
}

export function fetchCurrentUser() {
  return getJson<AuthUser>('/api/authorization/me')
}

export function logoutRequest() {
  return postJson<{ ok: boolean }>('/api/authorization/logout', {})
}
