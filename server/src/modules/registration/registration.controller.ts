import { Body, Controller, Post, Res } from '@nestjs/common'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { RegistrationDto } from '@shared/dto/registration/registration.dto'
import type { Response } from 'express'
import { AuthSessionService } from '../../common/auth/auth-session.service'
import { RegistrationService } from './registration.service'

@ApiTags('registration')
@Controller('registration')
export class RegistrationController {
  constructor(
    private readonly registrationService: RegistrationService,
    private readonly authSession: AuthSessionService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Register a user' })
  async register(
    @Body() dto: RegistrationDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const user = await this.registrationService.register(dto)
    const session = this.authSession.issueSession(res, user)
    return {
      ...session,
      username: user.username,
    }
  }
}
