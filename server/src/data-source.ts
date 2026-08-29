import { DataSource } from 'typeorm'
import { Post } from './common/entity/post.entity'
import { User } from './common/entity/user.entity'
import { InitialSchema1756400100000 } from './database/migrations/1756400100000-InitialSchema'

export default new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST,
  port: Number(process.env.DATABASE_PORT ?? 5432),
  username: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  entities: [User, Post],
  migrations: [InitialSchema1756400100000],
})
