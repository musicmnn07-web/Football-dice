import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Brain, TrendingDown } from 'lucide-react';

const points = [
  {
    icon: <Heart className="w-8 h-8 text-accent" />,
    title: 'Controla la Emoción',
    description:
      'El bot es una herramienta analítica, no una bola de cristal. El éxito requiere disciplina y seguir la estrategia sin dejarte llevar por impulsos.',
  },
  {
    icon: <Brain className="w-8 h-8 text-accent" />,
    title: 'Juega con Inteligencia',
    description:
      'Usa el bot como un apoyo para tu estrategia. Gestiona tu capital de forma inteligente y nunca apuestes más de lo que estás dispuesto a perder.',
  },
  {
    icon: <TrendingDown className="w-8 h-8 text-accent" />,
    title: 'Acepta la Realidad',
    description:
      'Las pérdidas son parte del juego. Nuestro sistema está diseñado para gestionar rachas, pero ninguna estrategia es infalible. Juega con responsabilidad.',
  },
];

export function ResponsibleGaming() {
  return (
    <section id="responsible-gaming" className="py-16 md:py-24 bg-card">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-headline tracking-tighter sm:text-4xl md:text-5xl">
            Juega con Inteligencia y Control
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-lg">
            El éxito no solo depende de buenas señales, sino de una mentalidad correcta.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {points.map((point) => (
            <Card key={point.title} className="bg-background border-border/60 hover:border-primary/50 hover:bg-secondary/20 transition-all duration-300 flex flex-col text-center">
              <CardHeader className="flex flex-col items-center p-6">
                <div className="bg-primary/10 p-3 rounded-full mb-4 border border-primary/20">
                    {point.icon}
                </div>
                <CardTitle className="font-headline text-xl">{point.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow p-6 pt-0">
                <p className="text-muted-foreground text-sm">
                  {point.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
