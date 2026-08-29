import { Injectable, Logger, OnModuleInit } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { User } from '../common/entity/user.entity'
import { hashPassword } from '../common/helpers/password'

@Injectable()
export class AdminSeedService implements OnModuleInit {
  private readonly logger = new Logger(AdminSeedService.name)

  constructor(
    @InjectRepository(User)
    private readonly users: Repository<User>,
    private readonly config: ConfigService,
  ) {}

  async onModuleInit() {
    const login = this.config.get<string>('ADMIN_LOGIN') ?? 'admin'
    const password = this.config.get<string>('ADMIN_PASSWORD') ?? 'admin123'
    const username = this.config.get<string>('ADMIN_USERNAME') ?? 'Admin'

    const existing = await this.users.findOne({ where: { login } })
    if (existing) {
      if (!existing.admin) {
        existing.admin = true
        await this.users.save(existing)
        this.logger.log(`Promoted existing user "${login}" to admin`)
      }
      return
    }

    await this.users.save(
      this.users.create({
        login,
        username,
        password: await hashPassword(password),
        admin: true,
      }),
    )

    this.logger.log(`Seeded admin user "${login}"`)
  }
}
