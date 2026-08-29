export type JwtPayload = {
  sub: number
  login: string
  admin: boolean
}

export type RequestUser = {
  id: number
  login: string
  admin: boolean
}
