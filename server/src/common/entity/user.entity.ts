import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { Post } from './post.entity'

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id!: number

  @Column({ unique: true })
  login!: string

  @Column({ unique: true })
  username!: string

  @Column()
  password!: string

  @Column({ default: false })
  admin!: boolean

  @OneToMany(() => Post, (post) => post.author)
  posts!: Post[]
}
