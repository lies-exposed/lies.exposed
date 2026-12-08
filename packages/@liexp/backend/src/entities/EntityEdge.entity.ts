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

export const EDGE_SOURCE_KINDS = [
  "event",
  "group_member",
  "actor_relation",
] as const;

export type EntityEdgeSourceKind = (typeof EDGE_SOURCE_KINDS)[number];

@Entity(ENTITY_EDGE_ENTITY_NAME)
@Index("IDX_entity_edge_sourceId_validFrom", ["sourceId", "validFrom"])
@Index("IDX_entity_edge_targetId_validFrom", ["targetId", "validFrom"])
@Index("IDX_entity_edge_kind", ["kind"])
@Index("IDX_entity_edge_sourceOrigin", ["sourceKind", "sourceRecordId"])
export class EntityEdgeEntity extends DeletableEntity {
  /** The kind of source record this edge was derived from. */
  @Column({ type: "varchar", nullable: false })
  sourceKind: EntityEdgeSourceKind;

  /** The id of the source record this edge was derived from. */
  @Column({ type: "varchar", nullable: false })
  sourceRecordId: UUID;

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

  /**
   * Reserved for future use (edge strength / confidence scoring). The mapper
   * currently writes a constant weight of 1 for every derived edge.
   */
  @Column({ type: "float", nullable: false, default: 1 })
  weight: number;

  @Column({ type: "bool", nullable: false, default: false })
  isDraft: boolean;
}
