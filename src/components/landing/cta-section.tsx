import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function CtaSection() {
  return (
    <section id="download" className="py-20 md:py-32">
      <div className="container text-center">
        <h2 className="text-3xl font-headline tracking-tighter sm:text-4xl md:text-5xl">
          ¿Listo para unirte?
        </h2>
        <p className="mt-4 max-w-xl mx-auto text-muted-foreground md:text-lg">
          Accede a nuestra comunidad y recibe las señales del bot. Tu próxima victoria podría estar a un clic de distancia. Juega con responsabilidad.
        </p>
        <div className="mt-8 flex justify-center">
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            Unirme Ahora
            <ArrowRight className="mr-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
