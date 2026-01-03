import { BookHeart } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <BookHeart className="h-8 w-8 text-primary" />
      <h1 className="text-2xl font-bold font-headline tracking-tight">
        Student Library
      </h1>
    </div>
  );
}