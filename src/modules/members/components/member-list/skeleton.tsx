import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/shared/components/ui/card';
import { Skeleton } from '@/shared/components/ui/skeleton';

export default function MemberListSkeleton() {
  return (
    <div className="space-y-8">
      <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <Card key={index} className="gap-4">
            <CardHeader className="flex items-center gap-2">
              <Skeleton className="size-14 shrink-0 rounded-full" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-5 w-4/5" />
                <Skeleton className="h-5 w-2/5" />  
              </div>
              <div className="flex items-center gap-3">
                <Skeleton className="size-5 shrink-0" />
                <Skeleton className="size-5 shrink-0" />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Skeleton className="h-3 w-4/10" />
                <Skeleton className="h-3 w-2/10" />
                <Skeleton className="h-3 w-3/10" />
              </div>
              <div className="flex items-center gap-3">
                <Skeleton className="h-3 w-1/4" />
                <Skeleton className="h-3 w-1/4" />
                <Skeleton className="h-3 w-1/4" />
              </div>
              <Skeleton className="h-22 w-full" />
            </CardContent>
            <CardFooter className="justify-end gap-3">
              <Skeleton className="h-5 w-2/5" />
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
