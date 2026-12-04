'use client';

import { Metadata } from '@/core/types/query';
import { roleLabels } from '@/modules/auth/constants';
import { Role, User } from '@/modules/auth/types';
import MemberPagination from '@/modules/members/components/member-list/member-pagination';
import CopyButton from '@/shared/components/app/copy-button';
import GenderIcon from '@/shared/components/app/icon/gender';
import RoleIcon from '@/shared/components/app/icon/role';
import SportIcon from '@/shared/components/app/icon/sports';
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from '@/shared/components/ui/avatar';
import { Badge } from '@/shared/components/ui/badge';
import { Button } from '@/shared/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/shared/components/ui/card';
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from '@/shared/components/ui/progress';
import { getInitials } from '@/shared/lib/string';
import {
  CalendarIcon,
  ChevronRightIcon,
  Edit2Icon,
  MailIcon,
  PhoneIcon,
  Trash2Icon,
} from 'lucide-react';
import { use } from 'react';

type Props = {
  membersPromise: Promise<{ data: User[]; metadata: Metadata }>;
  currentUserPromise: Promise<User | null>;
};

export default function MemberList({
  membersPromise,
  currentUserPromise,
}: Props) {
  const currentUser = use(currentUserPromise);
  const { data: members, metadata } = use(membersPromise);

  return (
    <div className="space-y-8">
      <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {members.map((member) => (
          <Card key={member.id} className="gap-4">
            <CardHeader className="flex items-center gap-2">
              <Avatar className="size-14 shrink-0">
                <AvatarBadge className="size-4!">
                  <GenderIcon className="size-2.5!" gender={member.gender} />
                </AvatarBadge>
                <AvatarImage
                  src={
                    member.avatar?.url ??
                    `https://api.dicebear.com/10.x/notionists/svg?seed=${member.id ?? 'user'}`
                  }
                />
                <AvatarFallback>{getInitials(member.name)}</AvatarFallback>
              </Avatar>
              <div className="space-y-1 overflow-hidden flex-1">
                <CardTitle className="truncate">{member.name}</CardTitle>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="capitalize">
                    <RoleIcon roleName={member.role as Role} />{' '}
                    {roleLabels[member.role as Role]}
                  </Badge>
                  {currentUser && member.id === currentUser.id && (
                    <Badge>Anda</Badge>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  size="icon-xs"
                  variant="secondary"
                  className="cursor-pointer"
                >
                  <Edit2Icon />
                </Button>
                <Button
                  size="icon-xs"
                  variant="secondary"
                  className="cursor-pointer"
                >
                  <Trash2Icon />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1 text-muted-foreground">
                {member.emailVerified && (
                  <span className="flex items-center gap-2 text-xs">
                    <MailIcon className="size-4" /> {member.email}
                  </span>
                )}
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-xs">
                    <PhoneIcon className="size-4" /> {member.phoneNumber}
                  </span>
                  <CopyButton
                    size="icon-xs"
                    variant="ghost"
                    className="cursor-pointer"
                    value={member.phoneNumber!}
                  />
                </div>
                <span className="flex items-center gap-2 text-xs">
                  <CalendarIcon className="size-4" /> Gabung:{' '}
                  {member.createdAt.toLocaleDateString('id-ID', {
                    dateStyle: 'medium',
                  })}
                </span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="secondary" className="capitalize">
                  <SportIcon sportName="badminton" /> Badminton
                </Badge>
                <Badge variant="secondary" className="capitalize">
                  <SportIcon sportName="basketball" /> Basketball
                </Badge>
              </div>
              <div className="rounded-3xl bg-accent p-3 space-y-3">
                <Progress
                  value={75}
                  className="w-full *:data-[slot=progress-track]:h-2 **:text-xs *:data-[slot=progress-value]:text-white"
                >
                  <ProgressLabel>Tingkat Kehadiran:</ProgressLabel>
                  <ProgressValue />
                </Progress>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <p>
                    Total Pertandingan:{' '}
                    <span className="font-semibold text-primary">12</span>
                  </p>
                </div>
              </div>
            </CardContent>
            <CardFooter className="mt-auto justify-end">
              <Button size="xs" variant="secondary" className="cursor-pointer">
                Lihat Selengkapnya <ChevronRightIcon />
              </Button>
            </CardFooter>
          </Card> 
        ))}
      </div>

      <MemberPagination metadata={metadata} />
    </div>
  );
}
