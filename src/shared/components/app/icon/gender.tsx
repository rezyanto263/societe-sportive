import { Gender } from '@/modules/auth/types';
import { cn } from '@/shared/lib/utils';
import { LucideProps, MarsIcon, VenusIcon } from 'lucide-react';

const GENDER_ICONS: Record<Gender, React.ComponentType<LucideProps>> = {
  male: MarsIcon,
  female: VenusIcon,
};

type Props = LucideProps & { gender: Gender };

export default function GenderIcon({ gender, className, ...props }: Props) {
  const Icon = GENDER_ICONS[gender];

  return (
    <Icon
      {...props}
      className={cn(
        gender === 'female' && 'text-pink-800',
        gender === 'male' && 'text-sky-800',
        className,
      )}
    />
  );
}
