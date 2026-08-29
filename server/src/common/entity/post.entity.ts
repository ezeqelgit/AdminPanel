import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'
import type { PostContentDto } from '@shared/dto/posts/post.dto'
import { User } from './user.entity'

@Entity('posts')
export class Post {
  @PrimaryGeneratedColumn()
  id!: number

  @Column()
  authorID!: number

  @ManyToOne(() => User, (user) => user.posts, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'authorID' })
  author!: User

  @Column({ type: 'jsonb' })
  content!: PostContentDto[]

  @Column({ type: 'jsonb' })
  tags!: string[]

  @CreateDateColumn()
  createdAt!: Date

  @UpdateDateColumn()
  updatedAt!: Date
}
