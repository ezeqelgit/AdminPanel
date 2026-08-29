import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { User } from '../common/entity/user.entity'
import { AdminSeedService } from './admin-seed.service'

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [AdminSeedService],
})
export class SeedModule {}
