import { AppPresentation } from '@/components/landing/app-presentation';
import { CtaSection } from '@/components/landing/cta-section';
import { Features } from '@/components/landing/features';
import { HeroSection } from '@/components/landing/hero-section';
import { ResponsibleGaming } from '@/components/landing/responsible-gaming';
import { VideoSection } from '@/components/landing/video-section';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <Features />
      <VideoSection />
      <AppPresentation />
      <ResponsibleGaming />
      <CtaSection />
    </div>
  );
}
