import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dices, BrainCog, Trophy } from 'lucide-react';
import { FootballIcon } from '../icons/football-icon';

const features = [
  {
    icon: <FootballIcon className="w-8 h-8 text-accent" />,
    title: 'Dynamic Playcalling',
    description:
      'Experience a revolutionary way to call plays. Your decisions shape the outcome of every down.',
  },
  {
    icon: <Dices className="w-8 h-8 text-accent" />,
    title: 'Strategic Dice Rolls',
    description:
      'Luck meets strategy. Use dice rolls to gain advantages, but be wary of unpredictable fumbles and penalties.',
  },
  {
    icon: <BrainCog className="w-8 h-8 text-accent" />,
    title: 'AI Opponents',
    description:
      'Challenge yourself against smart AI that adapts to your playstyle, providing a unique challenge every game.',
  },
  {
    icon: <Trophy className="w-8 h-8 text-accent" />,
    title: 'League & Tournaments',
    description:
      'Compete against players worldwide. Climb the leaderboards and prove you are the ultimate football mastermind.',
  },
];

export function Features() {
  return (
    <section id="features" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-headline tracking-tighter sm:text-4xl md:text-5xl">
            Why You'll Love It
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-lg">
            A fresh take on football simulation that keeps you on the edge of your seat.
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
