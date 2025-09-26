import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Signal, ShieldCheck, BarChart, Clock } from 'lucide-react';

const features = [
  {
    icon: <Signal className="w-8 h-8 text-accent" />,
    title: 'Señales 24/7',
    description:
      'Recibe indicaciones de apuesta (Rojo/Azul) en cualquier momento, directamente en tu dispositivo.',
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-accent" />,
    title: 'Estrategia Martingala',
    description:
      'Optimiza tus oportunidades con nuestro sistema de Martingala de dos niveles, diseñado para maximizar ganancias.',
  },
  {
    icon: <BarChart className="w-8 h-8 text-accent" />,
    title: 'Análisis de Patrones',
    description:
      'El bot analiza rachas, colores y probabilidades para generar las señales más fiables del mercado.',
  },
  {
    icon: <Clock className="w-8 h-8 text-accent" />,
    title: 'Protección al Empate',
    description:
      'Cada señal incluye una recomendación de protección al empate para una estrategia de apuestas más segura y completa.',
  },
];

export function Features() {
  return (
    <section id="features" className="py-16 md:py-24 bg-background">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-headline tracking-tighter sm:text-4xl md:text-5xl">
            La Ventaja que Necesitas
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-lg">
            Descubre por qué nuestro bot de señales es la herramienta definitiva para Football Studio Dice.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 md:gap-8">
          {features.map((feature) => (
            <Card key={feature.title} className="bg-card border-border/60 hover:border-accent/50 hover:bg-accent/5 transition-all duration-300 transform hover:-translate-y-1 flex flex-col">
              <CardHeader className="flex flex-col items-center text-center p-6">
                <div className="bg-primary/10 p-3 rounded-full mb-4 border border-primary/20">
                    {feature.icon}
                </div>
                <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow p-6 pt-0">
                <p className="text-muted-foreground text-center text-sm">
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
