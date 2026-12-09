// import 'reflect-metadata' as first
import "reflect-metadata";
// other imports
import * as fs from "fs";
import * as path from "path";
import * as TE from "fp-ts/lib/TaskEither.js";
import { DataSource, type DataSourceOptions, type EntityTarget } from "typeorm";
import { ActorEntity } from "../entities/Actor.entity.js";
import { ActorRelationEntity } from "../entities/ActorRelation.entity.js";
import { AreaEntity } from "../entities/Area.entity.js";
import { ChatConversationEntity } from "../entities/ChatConversation.entity.js";
import { EntityEdgeEntity } from "../entities/EntityEdge.entity.js";
import { EventV2Entity } from "../entities/Event.v2.entity.js";
import { EventSuggestionEntity } from "../entities/EventSuggestion.entity.js";
import { GraphEntity } from "../entities/Graph.entity.js";
import { GroupEntity } from "../entities/Group.entity.js";
import { GroupMemberEntity } from "../entities/GroupMember.entity.js";
import { KeywordEntity } from "../entities/Keyword.entity.js";
import { LinkEntity } from "../entities/Link.entity.js";
import { MediaEntity } from "../entities/Media.entity.js";
import { NationEntity } from "../entities/Nation.entity.js";
import { PageEntity } from "../entities/Page.entity.js";
import { QueueEntity } from "../entities/Queue.entity.js";
import { SettingEntity } from "../entities/Setting.entity.js";
import { SocialPostEntity } from "../entities/SocialPost.entity.js";
import { StoryEntity } from "../entities/Story.entity.js";
import { UserEntity } from "../entities/User.entity.js";
import { type DATABASE_ENV } from "../io/ENV.js";
import { toDBError, type DBError } from "../providers/orm/database.provider.js";

/**
 * All TypeORM entities used in the application
 * Exported for reuse in test configurations
 */
export const ALL_ENTITIES: EntityTarget<unknown>[] = [
  PageEntity,
  ActorEntity,
  ActorRelationEntity,
  GroupEntity,
  GroupMemberEntity,
  StoryEntity,
  AreaEntity,
  EventV2Entity,
  MediaEntity,
  LinkEntity,
  KeywordEntity,
  UserEntity,
  EventSuggestionEntity,
  NationEntity,
  SocialPostEntity,
  GraphEntity,
  SettingEntity,
  QueueEntity,
  ChatConversationEntity,
  EntityEdgeEntity,
];

/**
 * Create ORM configuration with custom options
 * @param baseConfig - Base configuration options
 * @param overrides - Optional overrides for specific properties
 */
export const createORMConfig = (
  baseConfig: Partial<DataSourceOptions>,
  overrides?: Partial<DataSourceOptions>,
): DataSourceOptions => {
  return {
    entities: ALL_ENTITIES,
    synchronize: false,
    ...baseConfig,
    ...overrides,
  } as DataSourceOptions;
};

export const getORMConfig = (
  env: DATABASE_ENV & { readonly NODE_ENV: string },
): DataSourceOptions => {
  const ssl =
    env.DB_SSL_MODE === "require"
      ? {
          ca: fs.readFileSync(path.join(process.cwd(), env.DB_SSL_CERT_PATH), {
            encoding: "utf-8",
          }),
        }
      : false;

  return createORMConfig({
    type: "postgres",
    host: env.DB_HOST,
    username: env.DB_USERNAME,
    password: env.DB_PASSWORD,
    database: env.DB_DATABASE,
    port: env.DB_PORT,
    synchronize: env.NODE_ENV === "test",
    ssl,
  });
};

export const getDataSource = (
  config: DataSourceOptions,
): TE.TaskEither<DBError, DataSource> => {
  return TE.tryCatch(async () => {
    const dataSource = new DataSource(config);
    return Promise.resolve(dataSource);
  }, toDBError());
};
