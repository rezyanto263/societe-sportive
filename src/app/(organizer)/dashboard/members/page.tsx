import { getCurrentUser } from '@/core/auth/session';
import CreateMemberDialog from '@/modules/members/components/create-dialog';
import MemberFilters from '@/modules/members/components/member-filters';
import MemberFiltersSkeleton from '@/modules/members/components/member-filters/skeleton';
import MemberList from '@/modules/members/components/member-list';
import MemberListSkeleton from '@/modules/members/components/member-list/skeleton';
import MemberStats from '@/modules/members/components/member-stats';
import MemberStatsSkeleton from '@/modules/members/components/member-stats/skeleton';
import { getMembers } from '@/modules/members/queries/get-members';
import { MembersSchema } from '@/modules/members/schema';
import RefreshButton from '@/shared/components/app/refresh-button';
import { Card } from '@/shared/components/ui/card';
import { UsersRoundIcon } from 'lucide-react';
import { Suspense } from 'react';

type Props = {
  searchParams: Promise<{
    keyword?: string;
    type?: string;
    page?: string;
    limit?: string;
  }>;
};

export const instant = false;

export default async function MemberListPage({ searchParams }: Props) {
  const { page, limit, ...params } = await searchParams;

  const search = MembersSchema.searchParams.safeParse({
    page: Number(page ?? 1),
    limit: Number(limit ?? 10),
    ...params,
  });

  const filters = search.success
    ? search.data
    : MembersSchema.searchParams.parse({});

  const queryString = new URLSearchParams({
    ...filters,
    page: String(filters.page),
    limit: String(filters.limit),
  }).toString();

  const membersPromise = getMembers(filters);
  const currentUserPromise = getCurrentUser();

  return (
    <div className="p-6 space-y-8">
      <Card className="p-6 flex-row justify-between max-lg:flex-col">
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-green-700 font-bold uppercase">
            <UsersRoundIcon className="size-5" />
            DATA KEANGGOTAAN KOMUNITAS
          </div>
          <h1 className="inline-block text-3xl font-bold">
            Manajemen Anggota Komunitas
          </h1>
          <p className="text-muted-foreground">
            Kelola data anggota komunitas untuk memudahkan pengelolaan
            keanggotaan, pemantauan informasi anggota, dan pengelolaan
            partisipasi dalam berbagai kegiatan komunitas.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <RefreshButton />

          <CreateMemberDialog />
        </div>
      </Card>

      <Suspense fallback={<MemberStatsSkeleton />}>
        <MemberStats />
      </Suspense>

      <Suspense fallback={<MemberFiltersSkeleton />}>
        <MemberFilters membersPromise={membersPromise} queryString={queryString} />
      </Suspense>

      <Suspense fallback={<MemberListSkeleton />}>
        <MemberList membersPromise={membersPromise} currentUserPromise={currentUserPromise} />
      </Suspense>
    </div>
  );
}
