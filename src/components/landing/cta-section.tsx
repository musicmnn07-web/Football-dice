import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function CtaSection() {
  return (
    <section id="download" className="py-20 md:py-32">
      <div className="container text-center">
        <h2 className="text-3xl font-headline tracking-tighter sm:text-4xl md:text-5xl">
          Descubre el Ecosistema Corpthia
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-lg">
          En Corpthia, creamos soluciones innovadoras para tu día a día. Explora nuestra gama de aplicaciones y bots diseñados para potenciar tus finanzas, mejorar tu fitness, disfrutar de la música y mucho más.
        </p>
        <div className="mt-8 flex justify-center">
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            Explorar el Universo Corpthia
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
