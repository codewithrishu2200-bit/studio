import { BookHeart } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
  isCentered?: boolean;
};

export default function Logo({ className, isCentered = false }: LogoProps) {
  return (
    <div className={cn(
      'flex items-center gap-3',
      isCentered && 'flex-col text-center',
      className
    )}>
      <div className={cn(
        'rounded-full bg-primary/10 p-3 shadow-inner',
        isCentered && 'bg-primary/20 animate-hero-glow'
      )}>
         <BookHeart className={cn(
          'text-primary',
          isCentered ? 'h-12 w-12' : 'h-8 w-8'
          )} />
      </div>
      <h1 className={cn(
        'font-bold font-headline tracking-tight',
        isCentered ? 'text-4xl mt-2' : 'text-2xl'
        )}>
        Student Library
      </h1>
    </div>
  );
}
