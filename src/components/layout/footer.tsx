import { Dices, Facebook, Twitter, Instagram } from 'lucide-react';
import { Logo } from '../logo';

export function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="container py-8 px-4 md:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center sm:items-start gap-4">
            <Logo />
            <p className="text-sm text-muted-foreground text-center sm:text-left">
                © {new Date().getFullYear()} Football Dice. Todos los derechos reservados.
            </p>
        </div>
        <div className="flex items-center gap-4 mt-4 sm:mt-0">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
            </a>
        </div>
      </div>
    </footer>
  );
}
