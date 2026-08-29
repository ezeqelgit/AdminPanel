import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { User } from '../../../common/entity/user.entity'
import { MemberController } from './member.controller'
import { MemberService } from './member.service'

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [MemberController],
  providers: [MemberService],
})
export class MemberModule {}
