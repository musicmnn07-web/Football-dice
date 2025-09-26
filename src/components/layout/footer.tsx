import Link from 'next/link';
import { Youtube } from 'lucide-react';
import { Logo } from '../logo';

export function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="container flex flex-col items-center justify-between gap-6 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Logo />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © {new Date().getFullYear()} Football Dice. Todos los derechos
            reservados.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="YouTube"
          >
            <Youtube className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
