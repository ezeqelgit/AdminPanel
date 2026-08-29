import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AuthModule } from './common/auth/auth.module'
import { User } from './common/entity/user.entity'
import { Post } from './common/entity/post.entity'
import { InitialSchema1756400100000 } from './database/migrations/1756400100000-InitialSchema'
import { SeedModule } from './database/seed.module'
import { AuthorizationModule } from './modules/authorization/authorization.module'
import { RegistrationModule } from './modules/registration/registration.module'
import { PostModule } from './modules/admin-panel/post/post.module'
import { MemberModule } from './modules/admin-panel/member/member.module'
import { TagModule } from './modules/admin-panel/tag/tag.module'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres' as const,
        host: config.get<string>('DATABASE_HOST'),
        port: Number(config.get('DATABASE_PORT') ?? 5432),
        username: config.get<string>('DATABASE_USER'),
        password: config.get<string>('DATABASE_PASSWORD'),
        database: config.get<string>('DATABASE_NAME'),
        entities: [User, Post],
        migrations: [InitialSchema1756400100000],
        migrationsRun: true,
        synchronize: false,
      }),
    }),
    SeedModule,
    RegistrationModule,
    AuthorizationModule,
    PostModule,
    MemberModule,
    TagModule,
  ],
})
export class AppModule {}
