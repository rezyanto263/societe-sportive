import { cacheTags } from '@/core/cache/tags';
import db from '@/core/database';
import { users } from '@/core/database/schema';
import { SearchMemberParamsData } from '@/modules/members/types';
import { and, count, eq, ilike, or } from 'drizzle-orm';
import { cacheTag } from 'next/cache';
import { cacheLife } from 'next/cache';

export async function getMembers({
  keyword,
  gender,
  role,
  page = 1,
  limit = 10,
}: SearchMemberParamsData) {
  'use cache';

  cacheLife('days');
  cacheTag(cacheTags.members.list);

  const normalizedKeyword = keyword?.trim();

  const [data, [{ total }]] = await Promise.all([
    await db.query.users.findMany({
      with: { avatar: true },
      where: {
        ...(normalizedKeyword && {
          OR: [
            { name: { ilike: `%${normalizedKeyword}%` } },
            { email: { ilike: `%${normalizedKeyword}%` } },
            { phoneNumber: { ilike: `%${normalizedKeyword}%` } },
          ],
        }),
        ...(gender && { gender }),
        ...(role && { role }),
      },
    }),

    await db
      .select({ total: count() })
      .from(users)
      .where(
        and(
          normalizedKeyword
            ? or(
                ilike(users.name, `%${normalizedKeyword}%`),
                ilike(users.email, `%${normalizedKeyword}%`),
                ilike(users.phoneNumber, `%${normalizedKeyword}%`),
              )
            : undefined,
          gender ? eq(users.gender, gender) : undefined,
          role ? eq(users.role, role) : undefined,
        ),
      ),
  ]);

  return {
    data,
    metadata: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page * limit < total,
      hasPreviousPage: page > 1,
    },
  };
}
