import { type MigrationInterface, type QueryRunner } from "typeorm";

export class EntityEdge1782000000000 implements MigrationInterface {
  name = "EntityEdge1782000000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "entity_edge" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "sourceKind" character varying NOT NULL, "sourceRecordId" character varying NOT NULL, "sourceId" character varying NOT NULL, "sourceType" character varying NOT NULL, "targetId" character varying NOT NULL, "targetType" character varying NOT NULL, "kind" character varying NOT NULL, "validFrom" TIMESTAMP WITH TIME ZONE NOT NULL, "validTo" TIMESTAMP WITH TIME ZONE, "eventId" character varying, "weight" double precision NOT NULL DEFAULT 1, "isDraft" boolean NOT NULL DEFAULT false, CONSTRAINT "PK_entity_edge_id" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_entity_edge_sourceId_validFrom" ON "entity_edge" ("sourceId", "validFrom")`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_entity_edge_targetId_validFrom" ON "entity_edge" ("targetId", "validFrom")`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_entity_edge_kind" ON "entity_edge" ("kind")`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_entity_edge_sourceOrigin" ON "entity_edge" ("sourceKind", "sourceRecordId")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_entity_edge_sourceOrigin"`,
    );
    await queryRunner.query(`DROP INDEX "public"."IDX_entity_edge_kind"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_entity_edge_targetId_validFrom"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_entity_edge_sourceId_validFrom"`,
    );
    await queryRunner.query(`DROP TABLE "entity_edge"`);
  }
}
