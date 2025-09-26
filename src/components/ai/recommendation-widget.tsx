'use client';
import { useState, useEffect, useTransition } from 'react';
import { usePathname } from 'next/navigation';
import { BrainCircuit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { getPersonalizedRecommendations } from '@/ai/flows/personalized-recommendations';
import { Skeleton } from '../ui/skeleton';

export function RecommendationWidget() {
  const [history, setHistory] = useState<string[]>([]);
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname();

  useEffect(() => {
    setHistory((prev) => {
      const newHistory = [...prev, pathname];
      // Keep history to a reasonable length
      if (newHistory.length > 10) {
        return newHistory.slice(newHistory.length - 10);
      }
      return newHistory;
    });
  }, [pathname]);

  const handleGenerate = () => {
    startTransition(async () => {
      const uniqueHistory = [...new Set(history)];
      const result = await getPersonalizedRecommendations({
        userHistory: uniqueHistory.join(', '),
      });
      setRecommendations(result.recommendations);
    });
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      setRecommendations(null); // Reset on close
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          variant="default"
          size="icon"
          className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-2xl bg-accent hover:bg-accent/90 text-accent-foreground z-50 animate-pulse"
          aria-label="Obtener recomendaciones personalizadas"
        >
          <BrainCircuit className="h-8 w-8" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">
            Consejos Personalizados
          </DialogTitle>
          <DialogDescription>
            Basado en tu navegación, aquí hay algunas cosas que podrías haberte perdido.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 min-h-[100px] flex items-center justify-center">
          {isPending ? (
            <div className="w-full space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ) : recommendations ? (
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">
              {recommendations}
            </p>
          ) : (
            <p className="text-sm text-center text-muted-foreground">
              Haz clic en &quot;Generar&quot; para obtener tus consejos personalizados.
            </p>
          )}
        </div>
        <DialogFooter>
          <Button
            onClick={handleGenerate}
            disabled={isPending || history.length === 0}
            className="w-full"
            variant="secondary"
          >
            {isPending ? 'Generando...' : 'Generar Mis Consejos'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
