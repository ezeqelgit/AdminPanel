import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import type { Response } from 'express'
import { clearAuthCookie, setAuthCookie } from './auth-cookie'
import type { JwtPayload, RequestUser } from './auth.types'

@Injectable()
export class AuthSessionService {
  constructor(private readonly jwtService: JwtService) {}

  issueSession(
    res: Response,
    user: { id: number; login: string; admin: boolean },
  ): RequestUser {
    const payload: JwtPayload = {
      sub: user.id,
      login: user.login,
      admin: user.admin,
    }
    const token = this.jwtService.sign(payload)
    setAuthCookie(res, token)

    return {
      id: user.id,
      login: user.login,
      admin: user.admin,
    }
  }

  clearSession(res: Response) {
    clearAuthCookie(res)
  }
}
