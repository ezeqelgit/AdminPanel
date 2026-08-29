import type { MigrationInterface, QueryRunner } from 'typeorm'

export class InitialSchema1756400100000 implements MigrationInterface {
  name = 'InitialSchema1756400100000'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "users" (
        "id" SERIAL NOT NULL,
        "login" character varying NOT NULL,
        "username" character varying NOT NULL,
        "password" character varying NOT NULL,
        "admin" boolean NOT NULL DEFAULT false,
        CONSTRAINT "PK_users" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_users_login" UNIQUE ("login"),
        CONSTRAINT "UQ_users_username" UNIQUE ("username")
      )
    `)

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "posts" (
        "id" SERIAL NOT NULL,
        "authorID" integer NOT NULL,
        "content" jsonb NOT NULL,
        "tags" jsonb NOT NULL,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_posts" PRIMARY KEY ("id")
      )
    `)

    await queryRunner.query(`
      DELETE FROM "posts" AS p
      WHERE NOT EXISTS (
        SELECT 1 FROM "users" AS u WHERE u."id" = p."authorID"
      )
    `)

    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1
          FROM pg_constraint
          WHERE conname = 'FK_posts_author'
        ) THEN
          ALTER TABLE "posts"
          ADD CONSTRAINT "FK_posts_author"
          FOREIGN KEY ("authorID")
          REFERENCES "users"("id")
          ON DELETE CASCADE;
        END IF;
      END $$;
    `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "posts" DROP CONSTRAINT IF EXISTS "FK_posts_author"
    `)
    await queryRunner.query(`DROP TABLE IF EXISTS "posts"`)
    await queryRunner.query(`DROP TABLE IF EXISTS "users"`)
  }
}
