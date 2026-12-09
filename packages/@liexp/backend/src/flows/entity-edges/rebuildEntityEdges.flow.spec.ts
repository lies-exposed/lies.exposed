import { pipe } from "@liexp/core/lib/fp/index.js";
import { uuid } from "@liexp/io/lib/http/Common/UUID.js";
import { throwTE } from "@liexp/shared/lib/utils/fp.utils.js";
import { type DeleteResult } from "typeorm";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { mockDeep } from "vitest-mock-extended";
import { type DatabaseContext } from "../../context/db.context.js";
import { type LoggerContext } from "../../context/logger.context.js";
import { EntityEdgeEntity } from "../../entities/EntityEdge.entity.js";
import { type EventV2Entity } from "../../entities/Event.v2.entity.js";
import { type DBError } from "../../providers/orm/database.provider.js";
import { mockedContext } from "../../test/context.js";
import { mockTERight } from "../../test/mocks/mock.utils.js";
import { rebuildEntityEdges } from "./rebuildEntityEdges.flow.js";

type Ctx = DatabaseContext & LoggerContext;

const event = (
  id: string,
  payload: Record<string, unknown> = {},
): EventV2Entity =>
  ({
    id,
    date: new Date("2024-05-01T00:00:00.000Z"),
    type: "Uncategorized",
    payload: {
      title: "An event",
      actors: [uuid(), uuid()],
      groups: [],
      groupsMembers: [],
      ...payload,
    },
    draft: false,
    keywords: [],
  }) as unknown as EventV2Entity;

describe(rebuildEntityEdges.name, () => {
  const mockDb = mockDeep<DatabaseContext["db"]>();
  const ctx = mockedContext<Ctx>({ db: mockDb });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("deletes the source's existing edges and re-inserts them", async () => {
    const id = uuid();
    mockTERight<DBError, EventV2Entity>(mockDb.findOneOrFail, () => event(id));
    mockTERight<DBError, DeleteResult>(
      mockDb.delete,
      () => ({ affected: 2, generatedMaps: [], raw: [] }) as DeleteResult,
    );
    mockTERight<DBError, EntityEdgeEntity[]>(mockDb.save, () => []);

    const result = await pipe(
      rebuildEntityEdges({ kind: "event", id })(ctx),
      throwTE,
    );

    expect(mockDb.delete).toHaveBeenCalledWith(
      EntityEdgeEntity,
      expect.objectContaining({
        sourceKind: "event",
        sourceRecordId: id,
      }),
    );
    expect(mockDb.save).toHaveBeenCalledWith(
      EntityEdgeEntity,
      expect.arrayContaining([
        expect.objectContaining({ kind: "co_occurrence", eventId: id }),
      ]),
    );
    expect(Array.isArray(result)).toBe(true);
  });

  it("inserts nothing when the source has no relations", async () => {
    const id = uuid();
    mockTERight<DBError, EventV2Entity>(mockDb.findOneOrFail, () =>
      event(id, { actors: [], groups: [], groupsMembers: [] }),
    );
    mockTERight<DBError, DeleteResult>(
      mockDb.delete,
      () => ({ affected: 0, generatedMaps: [], raw: [] }) as DeleteResult,
    );
    mockTERight<DBError, EntityEdgeEntity[]>(mockDb.save, () => []);

    await pipe(rebuildEntityEdges({ kind: "event", id })(ctx), throwTE);

    expect(mockDb.delete).toHaveBeenCalledWith(
      EntityEdgeEntity,
      expect.objectContaining({
        sourceKind: "event",
        sourceRecordId: id,
      }),
    );
    expect(mockDb.save).toHaveBeenCalledWith(EntityEdgeEntity, []);
  });
});
