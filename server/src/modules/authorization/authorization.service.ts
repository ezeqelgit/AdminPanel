import { Injectable, UnauthorizedException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { AuthorizationDto } from '@shared/dto/authorization/authorization.dto'
import { Repository } from 'typeorm'
import { User } from '../../common/entity/user.entity'
import { verifyPassword } from '../../common/helpers/password'

@Injectable()
export class AuthorizationService {
  constructor(
    @InjectRepository(User)
    private readonly users: Repository<User>,
  ) {}

  async login(dto: AuthorizationDto) {
    const user = await this.users.findOne({ where: { login: dto.login } })

    if (!user || !(await verifyPassword(dto.password, user.password))) {
      throw new UnauthorizedException('Invalid login or password')
    }

    return {
      id: user.id,
      login: user.login,
      admin: user.admin,
    }
  }
}
