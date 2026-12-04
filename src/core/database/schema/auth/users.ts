import { medias } from '@/core/database/schema/medias/medias';
import { timestamps } from '@/core/database/utils';
import {
  boolean,
  pgEnum,
  snakeCase,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

export const gender = pgEnum('gender', ['male', 'female']);

export const users = snakeCase.table('users', {
  id: uuid().defaultRandom().primaryKey(),
  avatarId: uuid().references(() => medias.id, { onDelete: 'set null' }),
  name: text().notNull(),
  gender: gender().notNull(),
  email: text().unique(),
  emailVerified: boolean().default(false).notNull(),
  phoneNumber: text().unique(),
  phoneNumberVerified: boolean().default(false).notNull(),
  image: text(),
  role: text().notNull(),
  banned: boolean(),
  banReason: text(),
  banExpires: timestamp({ precision: 6, withTimezone: true }),
  ...timestamps,
});
