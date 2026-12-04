import 'server-only';

import db from '@/core/database';
import { users } from '@/core/database/schema';
import { count, eq } from 'drizzle-orm';
import { cacheLife } from 'next/cache';
import { cacheTag } from 'next/cache';
import { cacheTags } from '@/core/cache/tags';
import { ROLE } from '@/modules/auth/constants';

export async function getMemberStats() {
  'use cache';

  cacheLife('days');
  cacheTag(cacheTags.members.stats);

  const [
    [{ totalMembers }],
    [{ totalActiveMembers }],
    [{ totalOrganizers }],
    [{ totalPlayers }],
  ] = await Promise.all([
    db.select({ totalMembers: count() }).from(users),

    db
      .select({ totalActiveMembers: count() })
      .from(users)
      .where(eq(users.banned, false)),

    db
      .select({ totalOrganizers: count() })
      .from(users)
      .where(eq(users.role, ROLE.ORGANIZER)),

    db
      .select({ totalPlayers: count() })
      .from(users)
      .where(eq(users.role, ROLE.PLAYER)),
  ]);

  return {
    totalMembers,
    totalActiveMembers,
    totalOrganizers,
    totalPlayers,
  };
}
