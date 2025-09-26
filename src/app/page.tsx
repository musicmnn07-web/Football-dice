import { AppPresentation } from '@/components/landing/app-presentation';
import { CtaSection } from '@/components/landing/cta-section';
import { Features } from '@/components/landing/features';
import { HeroSection } from '@/components/landing/hero-section';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <Features />
      <AppPresentation />
      <CtaSection />
    </div>
  );
}
