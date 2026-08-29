import { ValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { NestExpressApplication } from '@nestjs/platform-express'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import cookieParser from 'cookie-parser'
import { AppModule } from './app.module'
import { UPLOADS_DIR } from './common/config/upload.config'

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule)

  app.setGlobalPrefix('api')
  app.use(cookieParser())
  app.useStaticAssets(UPLOADS_DIR, { prefix: '/uploads/' })
  app.enableCors({
    origin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
    credentials: true,
  })
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  )

  const swagger = new DocumentBuilder()
    .setTitle('AdminPanel API')
    .setDescription('HTTP API for the admin panel')
    .setVersion('1.0')
    .build()

  SwaggerModule.setup(
    'docs',
    app,
    SwaggerModule.createDocument(app, swagger),
    { useGlobalPrefix: true },
  )

  await app.listen(process.env.PORT ?? 3000)
}
bootstrap()
