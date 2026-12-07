import { type MigrationInterface, type QueryRunner } from "typeorm";

export class ChatConversationResources1781000000000 implements MigrationInterface {
  name = "ChatConversationResources1781000000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "chat_conversation" ADD "resources" jsonb NOT NULL DEFAULT '[]'`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_chat_conversation_resources" ON "chat_conversation" USING GIN ("resources" jsonb_path_ops)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_chat_conversation_resources"`,
    );
    await queryRunner.query(
      `ALTER TABLE "chat_conversation" DROP COLUMN "resources"`,
    );
  }
}
