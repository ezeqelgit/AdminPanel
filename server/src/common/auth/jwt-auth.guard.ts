import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import type { Request } from 'express'
import { AUTH_COOKIE_NAME } from './auth-cookie'
import type { JwtPayload, RequestUser } from './auth.types'

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request & { user?: RequestUser }>()
    const token = request.cookies?.[AUTH_COOKIE_NAME]

    if (!token || typeof token !== 'string') {
      throw new UnauthorizedException('Authentication required')
    }

    try {
      const payload = this.jwtService.verify<JwtPayload>(token)
      request.user = {
        id: payload.sub,
        login: payload.login,
        admin: payload.admin === true,
      }
      return true
    } catch {
      throw new UnauthorizedException('Invalid or expired token')
    }
  }
}
