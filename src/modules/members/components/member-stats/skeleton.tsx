import { Card } from '@/shared/components/ui/card';
import { Skeleton } from '@/shared/components/ui/skeleton';

export default function MemberStatsSkeleton() {
  return (
    <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-6">
      {Array.from({ length: 4 }).map((_, index) => (
        <Card key={index}>
          <div className="flex flex-col gap-1.5 px-6">
            <div className='flex items-center justify-between'>
              <Skeleton className="h-4 w-2/5" />
              <Skeleton className="rounded-xl size-7.5 shrink-0" />
            </div>
            <Skeleton className="h-10 w-8 rounded-xl" />
            <Skeleton className="h-4 w-3/5" />
          </div>
        </Card>
      ))}
    </div>
  );
}
