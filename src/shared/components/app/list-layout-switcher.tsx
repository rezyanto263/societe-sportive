'use client';

import { cn } from '@/shared/lib/utils';
import { LayoutGridIcon, LayoutList } from 'lucide-react';

type Layout = 'card' | 'table';

type Props = {
  layout: Layout | null;
  handleChangeLayout: (value: Layout) => void;
};

export default function ListLayoutSwitcher({
  layout,
  handleChangeLayout,
}: Props) {
  return (
    <div className="flex items-center gap-2 bg-input/50 py-1.5 px-2 rounded-3xl">
      <span
        onClick={() => handleChangeLayout('table')}
        className={cn(
          'cursor-pointer rounded-3xl p-1',
          layout === 'table' && 'bg-primary text-primary-foreground',
        )}
      >
        <LayoutList className="size-4" />
      </span>
      <span
        onClick={() => handleChangeLayout('card')}
        className={cn(
          'cursor-pointer rounded-3xl p-1',
          layout === 'card' && 'bg-primary text-primary-foreground',
        )}
      >
        <LayoutGridIcon className="size-4" />
      </span>
    </div>
  );
}
