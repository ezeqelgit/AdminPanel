import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { Post } from '../../../common/entity/post.entity'
import { User } from '../../../common/entity/user.entity'
import { TagController } from './tag.controller'
import { TagService } from './tag.service'

@Module({
  imports: [TypeOrmModule.forFeature([Post, User])],
  controllers: [TagController],
  providers: [TagService],
})
export class TagModule {}
