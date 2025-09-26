import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';

export default function WarningsPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:py-20">
      <Card>
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <AlertTriangle className="w-12 h-12 text-accent" />
          </div>
          <CardTitle className="text-4xl font-headline">
            Important Warnings & Disclaimers
          </CardTitle>
          <CardDescription>
            Please read the following information carefully before using Redzone Rendezvous.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-muted-foreground">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              In-App Purchases
            </h3>
            <p>
              This app contains optional in-app purchases. These can enhance gameplay but are not required to play or win. Please manage your device settings if you wish to restrict in-app purchases.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Addiction & Responsible Gaming
            </h3>
            <p>
              Our game is designed to be engaging, but it's important to play responsibly. Take regular breaks and do not let gaming interfere with your daily responsibilities. If you feel your gaming habits are becoming problematic, please seek help from a professional.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Data Usage
            </h3>
            <p>
              Redzone Rendezvous requires an internet connection for online multiplayer and other features. This may consume data from your mobile plan. Please be aware of your data usage, especially when not connected to Wi-Fi.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Fair Play
            </h3>
            <p>
              The use of third-party software, cheats, or exploits is strictly forbidden. Any account found to be engaging in such activities will be subject to a permanent ban without notice. Let's keep the game fair and fun for everyone.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
