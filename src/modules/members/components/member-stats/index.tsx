import { getMemberStats } from '@/modules/members/queries/get-member-stats';
import { Card, CardContent } from '@/shared/components/ui/card';
import { delay } from '@/shared/lib/delay';
import {
  CheckCircle2Icon,
  ShieldCheckIcon,
  UserRoundIcon,
  UsersRoundIcon,
} from 'lucide-react';

export default async function MemberStats() {
  await delay(3000);
  const { totalMembers, totalActiveMembers, totalOrganizers, totalPlayers } =
    await getMemberStats();

  return (
    <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-6">
      <Card>
        <CardContent className="flex flex-col gap-1 text-muted-foreground">
          <div className="flex items-center justify-between">
            <span>TOTAL ANGGOTA</span>
            <div className="text-muted-foreground flex flex-col gap-1">
              <div className="p-1.5 bg-green-700/20 rounded-xl">
                <UsersRoundIcon className="text-green-700 size-4.5" />
              </div>
            </div>
          </div>
          <span className="text-primary font-bold text-3xl">
            {totalMembers}
          </span>
          <span>Anggota aktif komunitas</span>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex flex-col gap-1 text-muted-foreground">
          <div className="flex items-center justify-between">
            <span>STATUS AKTIF</span>
            <div className="p-1.5 bg-blue-700/20 rounded-xl">
              <CheckCircle2Icon className="text-blue-700 size-4.5" />
            </div>
          </div>
          <span className="text-primary font-bold text-3xl">
            {totalActiveMembers}
          </span>
          <span>100% dari seluruh anggota</span>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex flex-col gap-1 text-muted-foreground">
          <div className="flex items-center justify-between">
            <span>PENGELOLA</span>
            <div className="p-1.5 bg-orange-700/20 rounded-xl">
              <ShieldCheckIcon className="text-orange-700 size-4.5" />
            </div>
          </div>
          <span className="text-primary font-bold text-3xl">
            {totalOrganizers}
          </span>
          <span>Hak akses Organizer</span>
          <div className="text-muted-foreground flex flex-col gap-1"></div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex flex-col gap-1 text-muted-foreground">
          <div className="flex items-center justify-between">
            <span>PEMAIN</span>
            <div className="p-1.5 bg-yellow-700/20 rounded-xl">
              <UserRoundIcon className="text-yellow-700 size-4.5" />
            </div>
          </div>
          <span className="text-primary font-bold text-3xl">
            {totalPlayers}
          </span>
          <span>Hak akses Player</span>
          <div className="text-muted-foreground flex flex-col gap-1"></div>
        </CardContent>
      </Card>
    </div>
  );
}
