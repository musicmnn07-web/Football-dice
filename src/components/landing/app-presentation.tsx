import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

export function AppPresentation() {
  const screenshots = PlaceHolderImages.filter(p => p.id.startsWith('screenshot'));

  return (
    <section id="presentation" className="py-16 md:py-24 bg-card">
      <div className="container">
        <div className="text-center mb-12 px-4">
          <h2 className="text-3xl font-headline tracking-tighter sm:text-4xl md:text-5xl">
            Visualiza tus Ganancias
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-lg">
            Explora una interfaz diseñada para que sigas las señales y gestiones tu estrategia de forma clara y sencilla.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {screenshots.map((screenshot) => (
            <div key={screenshot.id} className="group flex justify-center">
              <Card className="w-[280px] h-[560px] bg-secondary rounded-[2rem] p-2 border-4 border-secondary overflow-hidden shadow-2xl transform transition-transform duration-500 group-hover:scale-105">
                <CardContent className="p-0 rounded-[1.5rem] overflow-hidden h-full w-full relative">
                  <Image
                    src={screenshot.imageUrl}
                    alt={screenshot.description}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover h-full w-full"
                    data-ai-hint={screenshot.imageHint}
                  />
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
