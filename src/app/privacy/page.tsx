import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:py-20">
      <Card>
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Shield className="w-12 h-12 text-accent" />
          </div>
          <CardTitle className="text-4xl font-headline">Privacy Policy</CardTitle>
          <CardDescription>
            Last Updated: {new Date().toLocaleDateString()}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-muted-foreground">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Introduction
            </h3>
            <p>
              Redzone Rendezvous ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Information We Collect
            </h3>
            <p>
              We may collect information about you in a variety of ways. The information we may collect via the Application includes:
              <br />- <strong>Personal Data:</strong> Personally identifiable information, such as your username, email address, and profile picture, that you voluntarily give to us when choosing to participate in various activities related to the Application.
              <br />- <strong>Gameplay Data:</strong> We collect data related to your in-game activity, such as your game progress, player stats, and match history to improve your experience.
              <br />- <strong>Device Data:</strong> Information about your mobile device, including device ID, model, and operating system, to optimize performance and troubleshoot issues.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Use of Your Information
            </h3>
            <p>
              Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Application to:
              <br />- Create and manage your account.
              <br />- Personalize and improve your gaming experience.
              <br />- Monitor and analyze usage and trends to improve the Application.
              <br />- Notify you of updates to the Application.
            </p>
          </div>
           <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Data Security
            </h3>
            <p>
              We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold font-headline text-foreground">
              Contact Us
            </h3>
            <p>
              If you have questions or comments about this Privacy Policy, please contact us at: privacy@redzonerendezvous.com
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
