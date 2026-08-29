import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { Post } from '../../../common/entity/post.entity'
import { User } from '../../../common/entity/user.entity'
import { PostController } from './post.controller'
import { PostService } from './post.service'

@Module({
  imports: [TypeOrmModule.forFeature([Post, User])],
  controllers: [PostController],
  providers: [PostService],
})
export class PostModule {}
