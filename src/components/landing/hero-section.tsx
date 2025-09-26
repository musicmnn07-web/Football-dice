import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Download } from 'lucide-react';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero');

  return (
    <section className="relative w-full h-[70vh] md:h-[80vh]">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="container px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-headline tracking-tighter text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              Domina el Campo de Juego
            </h1>
            <p className="mt-4 max-w-xl mx-auto text-lg text-muted-foreground md:text-xl">
              Redzone Rendezvous es tu libro de jugadas definitivo. Combina estrategia,
              suerte y habilidad para superar a tus oponentes y llevar a tu equipo a
              la gloria.
            </p>
            <div className="mt-8 flex justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Download className="mr-2 h-5 w-5" />
                Descargar para Android
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
