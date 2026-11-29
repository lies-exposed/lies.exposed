import { type MigrationInterface, type QueryRunner } from "typeorm";

export class QueueTypeEnrichResource1780000000000 implements MigrationInterface {
  name = "QueueTypeEnrichResource1780000000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TYPE "public"."queue_type_enum" RENAME TO "queue_type_enum_old"`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."queue_type_enum" AS ENUM('openai-embedding', 'openai-summarize', 'openai-create-event-from-url', 'openai-create-event-from-text', 'openai-create-event-from-links', 'openai-update-event', 'openai-update-entities-from-url', 'openai-enrich-resource')`,
    );
    await queryRunner.query(
      `ALTER TABLE "queue" ALTER COLUMN "type" DROP DEFAULT`,
    );
    await queryRunner.query(
      `ALTER TABLE "queue" ALTER COLUMN "type" TYPE "public"."queue_type_enum" USING "type"::"text"::"public"."queue_type_enum"`,
    );
    await queryRunner.query(
      `ALTER TABLE "queue" ALTER COLUMN "type" SET DEFAULT 'openai-embedding'`,
    );
    await queryRunner.query(`DROP TYPE "public"."queue_type_enum_old"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TYPE "public"."queue_type_enum" RENAME TO "queue_type_enum_old"`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."queue_type_enum" AS ENUM('openai-embedding', 'openai-summarize', 'openai-create-event-from-url', 'openai-create-event-from-text', 'openai-create-event-from-links', 'openai-update-event', 'openai-update-entities-from-url')`,
    );
    await queryRunner.query(
      `ALTER TABLE "queue" ALTER COLUMN "type" DROP DEFAULT`,
    );
    await queryRunner.query(
      `ALTER TABLE "queue" ALTER COLUMN "type" TYPE "public"."queue_type_enum" USING "type"::"text"::"public"."queue_type_enum"`,
    );
    await queryRunner.query(
      `ALTER TABLE "queue" ALTER COLUMN "type" SET DEFAULT 'openai-embedding'`,
    );
    await queryRunner.query(`DROP TYPE "public"."queue_type_enum_old"`);
  }
}
