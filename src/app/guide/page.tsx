import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen } from 'lucide-react';

export default function GuidePage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:py-20">
      <Card>
        <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
                <BookOpen className="w-12 h-12 text-accent" />
            </div>
          <CardTitle className="text-4xl font-headline">User Guide</CardTitle>
          <CardDescription>
            Your official playbook for mastering Redzone Rendezvous.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-lg font-headline">Getting Started</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Welcome to Redzone Rendezvous! Your first step is to create your team and customize your coach profile. From the main menu, select 'My Team' to choose your logo, colors, and initial player roster. Don't worry, you can make changes later!
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-lg font-headline">Understanding the Game Screen</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                The game screen shows the current down, distance, score, and time remaining. Your play-calling interface is at the bottom. You'll see options for offense, defense, and special teams. Your available dice rolls and special abilities are displayed on the right side.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-lg font-headline">Calling a Play</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                On offense, choose from run, pass, or trick plays. Each play has a risk/reward level. On defense, you'll need to anticipate your opponent's move. A successful prediction can lead to a turnover! After selecting a play, you will roll dice to determine the outcome.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-lg font-headline">Using Dice and Special Abilities</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                You earn dice rolls by completing objectives and winning games. Use them to influence a play's outcome, such as adding extra yards to a run or increasing the chance of a completed pass. Special abilities are powerful, single-use actions that can turn the tide of a game. Use them wisely!
              </AccordionContent>
            </AccordionItem>
             <AccordionItem value="item-5">
              <AccordionTrigger className="text-lg font-headline">Leagues and Progression</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Join a league to compete against other players in a season format. Winning games earns you experience points (XP) to level up your team, unlocking new players, plays, and special abilities. Check the 'League' tab to see standings and upcoming matches.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
