import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dices, BrainCog, Trophy } from 'lucide-react';
import { FootballIcon } from '../icons/football-icon';

const features = [
  {
    icon: <FootballIcon className="w-8 h-8 text-accent" />,
    title: 'Llamadas de Jugada Dinámicas',
    description:
      'Experimenta una forma revolucionaria de llamar jugadas. Tus decisiones dan forma al resultado de cada down.',
  },
  {
    icon: <Dices className="w-8 h-8 text-accent" />,
    title: 'Tiradas de Dados Estratégicas',
    description:
      'La suerte se encuentra con la estrategia. Usa tiradas de dados para obtener ventajas, pero ten cuidado con fumbles y penalizaciones impredecibles.',
  },
  {
    icon: <BrainCog className="w-8 h-8 text-accent" />,
    title: 'Oponentes de IA',
    description:
      'Desafíate contra una IA inteligente que se adapta a tu estilo de juego, proporcionando un desafío único en cada partido.',
  },
  {
    icon: <Trophy className="w-8 h-8 text-accent" />,
    title: 'Ligas y Torneos',
    description:
      'Compite contra jugadores de todo el mundo. Sube en las tablas de clasificación y demuestra que eres el maestro del fútbol americano definitivo.',
  },
];

export function Features() {
  return (
    <section id="features" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-headline tracking-tighter sm:text-4xl md:text-5xl">
            Por Qué Te Encantará
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-lg">
            Una nueva versión de la simulación de fútbol americano que te mantiene al borde de tu asiento.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="bg-card border-border/60 hover:border-accent/50 hover:bg-accent/5 transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader className="flex flex-col items-center text-center">
                <div className="bg-primary/10 p-3 rounded-full mb-4 border border-primary/20">
                    {feature.icon}
                </div>
                <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
