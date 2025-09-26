import Link from 'next/link';
import { FootballIcon } from '@/components/icons/football-icon';

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 group"
      aria-label="Redzone Rendezvous Inicio"
    >
      <FootballIcon className="h-8 w-8 text-accent transition-transform group-hover:rotate-12" />
      <span className="text-xl font-bold tracking-tighter sm:text-2xl font-headline text-foreground group-hover:text-accent transition-colors">
        Redzone Rendezvous
      </span>
    </Link>
  );
}
