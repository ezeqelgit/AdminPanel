import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Res,
  UseGuards,
} from '@nestjs/common'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { AuthorizationDto } from '@shared/dto/authorization/authorization.dto'
import type { Response } from 'express'
import { AuthSessionService } from '../../common/auth/auth-session.service'
import { CurrentUser } from '../../common/auth/current-user.decorator'
import { JwtAuthGuard } from '../../common/auth/jwt-auth.guard'
import type { RequestUser } from '../../common/auth/auth.types'
import { AuthorizationService } from './authorization.service'

@ApiTags('authorization')
@Controller('authorization')
export class AuthorizationController {
  constructor(
    private readonly authorizationService: AuthorizationService,
    private readonly authSession: AuthSessionService,
  ) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Log in' })
  async login(
    @Body() dto: AuthorizationDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const user = await this.authorizationService.login(dto)
    return this.authSession.issueSession(res, user)
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get current user' })
  me(@CurrentUser() user: RequestUser) {
    return user
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Log out' })
  logout(@Res({ passthrough: true }) res: Response) {
    this.authSession.clearSession(res)
    return { ok: true }
  }
}
