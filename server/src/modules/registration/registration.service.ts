import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { RegistrationDto } from '@shared/dto/registration/registration.dto'
import { Repository } from 'typeorm'
import { User } from '../../common/entity/user.entity'
import { normalizeUsername } from '../../common/helpers/normalize-username'
import { hashPassword } from '../../common/helpers/password'

@Injectable()
export class RegistrationService {
  constructor(
    @InjectRepository(User)
    private readonly users: Repository<User>,
  ) {}

  async register(dto: RegistrationDto) {
    if (dto.password !== dto.confirmPassword) {
      throw new BadRequestException('Passwords do not match')
    }

    const username = normalizeUsername(dto.username)

    const loginExists = await this.users.findOne({
      where: { login: dto.login },
    })
    if (loginExists) {
      throw new ConflictException('Login already exists')
    }

    const usernameExists = await this.users.findOne({
      where: { username },
    })
    if (usernameExists) {
      throw new ConflictException('Username already exists')
    }

    const saved = await this.users.save(
      this.users.create({
        login: dto.login,
        username,
        password: await hashPassword(dto.password),
      }),
    )

    return {
      id: saved.id,
      login: saved.login,
      username: saved.username,
      admin: saved.admin,
    }
  }
}
