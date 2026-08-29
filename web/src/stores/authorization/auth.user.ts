export type AuthUser = {
  id: number
  login: string
  admin: boolean
}

export function toAuthUser(payload: {
  id: number
  login: string
  admin?: boolean
}): AuthUser {
  return {
    id: payload.id,
    login: payload.login,
    admin: payload.admin === true,
  }
}
