import { escapePostgresIdentifier } from "@databases/escape-identifier";
import { type FormatConfig, type SQLQuery } from "@databases/sql";
import { fp } from "@liexp/core/lib/fp/index.js";
import * as logger from "@liexp/core/lib/logger/index.js";
import { type UUID } from "@liexp/io/lib/http/Common/index.js";
import { IOError } from "@ts-endpoint/core";
import type * as O from "fp-ts/lib/Option.js";
import type * as Reader from "fp-ts/lib/Reader.js";
import type * as TE from "fp-ts/lib/TaskEither.js";
import { pipe } from "fp-ts/lib/function.js";
import {
  type DataSource,
  type DeepPartial,
  type DeleteResult,
  type EntityManager,
  type EntityTarget,
  type FindManyOptions,
  type FindOneOptions,
  type ObjectLiteral,
  type SaveOptions,
  type UpdateResult,
  type DataSourceOptions,
} from "typeorm";
import { type QueryDeepPartialEntity } from "typeorm/query-builder/QueryPartialEntity.js";
import { sanitizeFindOptions } from "../../utils/sanitizeFindOptions.js";

export class DBError extends IOError {
  name = "DBError";
}

const DB_RETRY_ATTEMPTS = 4;
const DB_RETRY_BASE_DELAY_MS = 250;

/**
 * Transient database failures worth retrying: authentication hiccups
 * (e.g. credential rotation, managed-DB failover) and dropped connections.
 */
export const isRetryableDBError = (e: DBError): boolean =>
  /password authentication failed/i.test(e.message) ||
  /connection terminated unexpectedly/i.test(e.message) ||
  /server closed the connection unexpectedly/i.test(e.message) ||
  /the database system is currently in recovery/i.test(e.message) ||
  /timeout expired/i.test(e.message) ||
  /ECONNRESET|ECONNREFUSED|ETIMEDOUT/i.test(e.message);

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Retry a DB task on transient failures with exponential backoff and jitter.
 * Non-retryable failures are returned as-is after the first attempt.
 */
export const withDBRetry = <A>(
  logger: logger.Logger,
  operation: string,
  task: TE.TaskEither<DBError, A>,
): TE.TaskEither<DBError, A> => {
  const attempt = (n: number): TE.TaskEither<DBError, A> =>
    pipe(
      task,
      fp.TE.orElse((e) => {
        if (isRetryableDBError(e) && n < DB_RETRY_ATTEMPTS) {
          const backoff = DB_RETRY_BASE_DELAY_MS * 2 ** (n - 1);
          const jitter = Math.floor(Math.random() * DB_RETRY_BASE_DELAY_MS);
          logger.warn.log(
            "Database operation %s failed (%s), retry %d/%d in %dms",
            operation,
            e.message,
            n,
            DB_RETRY_ATTEMPTS - 1,
            backoff + jitter,
          );
          return pipe(
            fp.TE.fromTask<void, DBError>(() => delay(backoff + jitter)),
            fp.TE.chain(() => attempt(n + 1)),
          );
        }
        return fp.TE.left(e);
      }),
    );
  return attempt(1);
};

export type Criteria = UUID[] | ObjectLiteral;
// | string
// | string[]
// | number
// | number[]
// | Date
// | Date[]
// | ObjectId
// | ObjectId[];

interface DatabaseClient {
  manager: EntityManager;
  formatQuery: (sql: SQLQuery) => { text: string; values: unknown[] };
  execSQL: <T>(sql: SQLQuery) => TE.TaskEither<DBError, T>;
  execQuery: <T>(
    q: (em: EntityManager) => Promise<T>,
  ) => TE.TaskEither<DBError, T>;
  findOne: <Entity extends ObjectLiteral>(
    entityClass: EntityTarget<Entity>,
    options: FindOneOptions<Entity>,
  ) => TE.TaskEither<DBError, O.Option<Entity>>;
  findOneOrFail: <Entity extends ObjectLiteral>(
    entityClass: EntityTarget<Entity>,
    options: FindOneOptions<Entity>,
  ) => TE.TaskEither<DBError, Entity>;
  find: <Entity extends ObjectLiteral>(
    entityClass: EntityTarget<Entity>,
    options?: FindManyOptions<Entity>,
  ) => TE.TaskEither<DBError, Entity[]>;
  findAndCount: <Entity extends ObjectLiteral>(
    entityClass: EntityTarget<Entity>,
    options?: FindManyOptions<Entity>,
  ) => TE.TaskEither<DBError, [Entity[], number]>;
  count: <Entity extends ObjectLiteral>(
    entityClass: EntityTarget<Entity>,
    options?: FindOneOptions<Entity>,
  ) => TE.TaskEither<DBError, number>;
  save: <Entity, T extends DeepPartial<Entity>>(
    entityClass: EntityTarget<Entity>,
    data: T[],
    opts?: SaveOptions,
  ) => TE.TaskEither<DBError, Entity[]>;
  update: <Entity extends ObjectLiteral>(
    target: EntityTarget<Entity>,
    criteria: Criteria,
    partialEntity: QueryDeepPartialEntity<Entity>,
  ) => TE.TaskEither<DBError, UpdateResult>;
  delete: <Entity extends ObjectLiteral>(
    target: EntityTarget<Entity>,
    criteria: Criteria,
  ) => TE.TaskEither<DBError, DeleteResult>;
  softDelete: <Entity extends ObjectLiteral>(
    target: EntityTarget<Entity>,
    criteria: Criteria,
  ) => TE.TaskEither<DBError, DeleteResult>;
  transaction: <T>(
    te: (em: DatabaseClient) => TE.TaskEither<DBError, T>,
  ) => TE.TaskEither<DBError, T>;
  close: () => TE.TaskEither<DBError, void>;
}

interface GetDatabaseClientCtx {
  connection: DataSource;
  logger: logger.Logger;
}

type GetDatabaseClient = (ctx: GetDatabaseClientCtx) => DatabaseClient;

export const toDBError =
  (override?: Partial<DBError>) =>
  (e: unknown): DBError => {
    if (e instanceof IOError) {
      return e as DBError;
    }

    if (e instanceof Error) {
      return new DBError(e.message, {
        kind: "ServerError",
        status: (override?.status ?? 500) + "",
        meta: [e.name, e.stack],
      });
    }

    return new DBError("An error occurred", {
      kind: "ServerError",
      status: "500",
      meta: [String(e)],
    });
  };

const toDBErrorReader =
  (l: logger.Logger) =>
  (o?: Partial<DBError>) =>
  (e: unknown): DBError => {
    l.error.log("An error occurred %O", e);
    return toDBError(o)(e);
  };

const pgFormat: FormatConfig = {
  escapeIdentifier: (str) => escapePostgresIdentifier(str),
  formatValue: (value, index) => ({ placeholder: `$${index + 1}`, value }),
};

const getEntityName = (entity: EntityTarget<ObjectLiteral>): string => {
  try {
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    const entityName = entity.toString();

    return entityName
      .replace("class ", "")
      .replace(" {", "")
      .replace("\n", "")
      .replace("}", "");
  } catch (_e) {
    return "UnknownEntity";
  }
};

const GetDatabaseClient: GetDatabaseClient = (ctx) => {
  const formatQuery = (sql: SQLQuery): { text: string; values: unknown[] } => {
    const format = sql.format(pgFormat);
    ctx.logger.debug.log(
      `SQL Formatted %s with params %O`,
      format.text,
      format.values,
    );
    return format;
  };

  const handleError = toDBErrorReader(ctx.logger);

  const execQuery = <T>(
    lazyQ: (db: EntityManager) => Promise<T>,
  ): TE.TaskEither<DBError, T> =>
    withDBRetry(
      ctx.logger,
      "execQuery",
      fp.TE.tryCatch(() => lazyQ(ctx.connection.manager), handleError()),
    );

  return {
    get manager() {
      return ctx.connection.manager;
    }, // ← Getter for dynamic access!
    formatQuery,
    execQuery,
    execSQL: (sql) => {
      const query = formatQuery(sql);
      return execQuery((db) => db.query(query.text, query.values));
    },
    findOne: (entity, options) => {
      const opts = sanitizeFindOptions(options);
      ctx.logger.debug.log(
        `findOne %s with options %O`,
        getEntityName(entity),
        opts,
      );
      return pipe(
        withDBRetry(
          ctx.logger,
          "findOne",
          fp.TE.tryCatch(
            () => ctx.connection.manager.findOne(entity, opts),
            handleError(),
          ),
        ),
        fp.TE.map(fp.O.fromNullable),
      );
    },
    findOneOrFail: (entity, options) => {
      const opts = sanitizeFindOptions(options);
      ctx.logger.debug.log(
        `findOneOrFail %s with options %O`,
        getEntityName(entity),
        opts,
      );
      return withDBRetry(
        ctx.logger,
        "findOneOrFail",
        fp.TE.tryCatch(
          () => ctx.connection.manager.findOneOrFail(entity, opts),
          handleError({ status: 404 }),
        ),
      );
    },
    find: (entity, options) => {
      const opts = sanitizeFindOptions(options);
      ctx.logger.debug.log(
        `find %s with options %O`,
        getEntityName(entity),
        opts,
      );
      return withDBRetry(
        ctx.logger,
        "find",
        fp.TE.tryCatch(
          () => ctx.connection.manager.find(entity, opts),
          handleError(),
        ),
      );
    },
    findAndCount: (entity, options) => {
      const opts = sanitizeFindOptions(options);
      ctx.logger.debug.log(
        `find and count %s with options %O`,
        getEntityName(entity),
        opts,
      );
      return withDBRetry(
        ctx.logger,
        "findAndCount",
        fp.TE.tryCatch(
          () => ctx.connection.manager.findAndCount(entity, opts),
          handleError(),
        ),
      );
    },
    count: (entity, options) => {
      const opts = sanitizeFindOptions(options);
      ctx.logger.debug.log(
        `count %s with options %O`,
        getEntityName(entity),
        opts,
      );
      return withDBRetry(
        ctx.logger,
        "count",
        fp.TE.tryCatch(
          () => ctx.connection.manager.count(entity, opts),
          handleError(),
        ),
      );
    },
    save: <E, T extends DeepPartial<E>>(
      entity: EntityTarget<E>,
      data: T[],
      options?: SaveOptions,
    ) => {
      // ctx.logger.debug.log(
      //   `save entity %s with data %O with data %O options %O`,
      //   entity,
      //   data,
      //   options
      // );
      return withDBRetry(
        ctx.logger,
        "save",
        fp.TE.tryCatch(
          () =>
            ctx.connection.manager.save(entity, data, options) as Promise<E[]>,
          handleError(),
        ),
      );
    },
    update: (entity, criteria, data) => {
      ctx.logger.debug.log(
        `update entity %s by criteria %O with data %O`,
        entity.valueOf().constructor.name,
        criteria,
        data,
      );
      return withDBRetry(
        ctx.logger,
        "update",
        fp.TE.tryCatch(
          () => ctx.connection.manager.update(entity, criteria, data),
          handleError(),
        ),
      );
    },
    delete: (entity, criteria) => {
      ctx.logger.debug.log(
        `delete entity %s by criteria %O`,
        getEntityName(entity),
        criteria,
      );
      return withDBRetry(
        ctx.logger,
        "delete",
        fp.TE.tryCatch(
          () => ctx.connection.manager.delete(entity, criteria),
          handleError(),
        ),
      );
    },
    softDelete: (entity, criteria) => {
      ctx.logger.debug.log(
        `delete (soft) entity %s by criteria %O`,
        getEntityName(entity),
        criteria,
      );
      return withDBRetry(
        ctx.logger,
        "softDelete",
        fp.TE.tryCatch(
          () => ctx.connection.manager.softDelete(entity, criteria),
          handleError(),
        ),
      );
    },
    transaction: <T>(
      task: (db: DatabaseClient) => TE.TaskEither<DBError, T>,
    ) => {
      return pipe(
        withDBRetry(
          ctx.logger,
          "transaction",
          fp.TE.tryCatch(
            () =>
              ctx.connection.manager.transaction((e) => {
                const transactionClient = GetDatabaseClient({
                  connection: e.connection,
                  logger: ctx.logger,
                });
                return task(transactionClient)();
              }),
            handleError(),
          ),
        ),
        fp.TE.chain(fp.TE.fromEither),
      );
    },
    close: () =>
      withDBRetry(
        ctx.logger,
        "close",
        fp.TE.tryCatch(() => ctx.connection.destroy(), handleError()),
      ),
  };
};

type DatabaseConnectionOpts = DataSourceOptions;

interface MakeDatabaseClientCtx {
  connectionName: string;
  logger: logger.Logger;
}

type MakeDatabaseClient = (
  ctx: MakeDatabaseClientCtx,
) => (ctx: DataSource) => TE.TaskEither<DBError, DatabaseClient>;

const MakeDatabaseClient: MakeDatabaseClient =
  ({ connectionName, logger }) =>
  (ctx) => {
    const getConnection = (
      dataSource: DataSource,
    ): TE.TaskEither<DBError, DataSource> => {
      logger.debug.log(
        "Connecting to database (%s) %s ...",
        dataSource.driver.database,
      );

      if (dataSource.isInitialized) {
        logger.debug.log("The connection is already initialized...");

        return fp.TE.right(dataSource);
      }

      logger.debug.log("Connection %s not found, creating...", connectionName);

      return withDBRetry(
        logger,
        "initialize",
        fp.TE.tryCatch(
          () => dataSource.initialize(),
          toDBErrorReader(logger)(),
        ),
      );
    };

    return pipe(
      getConnection(ctx),
      fp.TE.map((connection) => {
        return GetDatabaseClient({ connection, logger });
      }),
    );
  };

const GetTypeORMClient: Reader.Reader<
  DataSource,
  TE.TaskEither<DBError, DatabaseClient>
> = MakeDatabaseClient({
  connectionName: "default",
  logger: logger.GetLogger("typeorm"),
});

export {
  type DatabaseClient,
  type GetDatabaseClientCtx,
  GetDatabaseClient,
  type DatabaseConnectionOpts,
  type MakeDatabaseClientCtx,
  MakeDatabaseClient,
  GetTypeORMClient,
};
