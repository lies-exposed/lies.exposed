import { type UUID } from "@liexp/io/lib/http/Common/index.js";
import { Column, Entity, Index } from "typeorm";
import { DeletableEntity } from "./abstract/deletable.entity.js";

export const ENTITY_EDGE_ENTITY_NAME = "entity_edge";

export const EDGE_KINDS = [
  "co_occurrence",
  "membership",
  "family",
  "transaction",
  "authorship",
  "quote",
  "death",
  "keyword",
] as const;

export type EntityEdgeKind = (typeof EDGE_KINDS)[number];

export const EDGE_ENDPOINT_TYPES = [
  "actor",
  "area",
  "group",
  "group_member",
  "keyword",
  "event",
] as const;

export type EntityEdgeEndpointType = (typeof EDGE_ENDPOINT_TYPES)[number];

@Entity(ENTITY_EDGE_ENTITY_NAME)
@Index("IDX_entity_edge_sourceId_validFrom", ["sourceId", "validFrom"])
@Index("IDX_entity_edge_targetId_validFrom", ["targetId", "validFrom"])
@Index("IDX_entity_edge_kind", ["kind"])
export class EntityEdgeEntity extends DeletableEntity {
  @Column({ type: "varchar", nullable: false })
  sourceId: UUID;

  @Column({ type: "varchar", nullable: false })
  sourceType: EntityEdgeEndpointType;

  @Column({ type: "varchar", nullable: false })
  targetId: UUID;

  @Column({ type: "varchar", nullable: false })
  targetType: EntityEdgeEndpointType;

  @Column({ type: "varchar", nullable: false })
  kind: EntityEdgeKind;

  @Column({ type: "timestamptz", nullable: false })
  validFrom: Date;

  @Column({ type: "timestamptz", nullable: true })
  validTo: Date | null;

  @Column({ type: "varchar", nullable: true })
  eventId: UUID | null;

  @Column({ type: "float", nullable: false, default: 1 })
  weight: number;

  @Column({ type: "bool", nullable: false, default: false })
  isDraft: boolean;
}
