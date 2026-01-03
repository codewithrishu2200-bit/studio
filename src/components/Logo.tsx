import { Book } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Book className="h-7 w-7 text-primary" />
      <h1 className="text-xl font-bold font-headline text-foreground tracking-tight">
        Student Library
      </h1>
    </div>
  );
}
