import { postJson } from '../client'
import type { AuthUser } from '@/stores/authorization/auth.user'

export type RegistrationResponse = AuthUser & {
  username: string
}

export function registration(payload: {
  login: string
  username: string
  password: string
  confirmPassword: string
}) {
  return postJson<RegistrationResponse>('/api/registration', payload)
}
