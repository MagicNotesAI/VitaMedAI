import { HeroSection } from '../../../HeroSection';
import { ModulesSection } from '../../../ModulesSection';
import { TractionSection } from '../../../TractionSection';
import { WhyVitaMedSection } from '../../../WhyVitaMedSection';
import { ProprietaryDataSection } from '../../../ProprietaryDataSection';
import { LogosSection } from '../../../LogosSection';
import { StatsSection } from '../../../StatsSection';
import { VideoSection } from '../../../VideoSection';
import { StakeholdersSection } from '../../../StakeholdersSection';
import { BetaAccessSection } from '../../../BetaAccessSection';
import { TestimonialsSection } from '../../../TestimonialsSection';
import { Footer } from '../../../Footer';
import { FooterBanner } from '../../../FooterBanner';
export function Home() {
  return (
    <>
      <HeroSection />
      <TractionSection />
      <ModulesSection />
      <ProprietaryDataSection />
      <Footer />
      <LogosSection />
      <VideoSection />
      <StakeholdersSection />
      <WhyVitaMedSection />
      <StatsSection />
      <TestimonialsSection />
      <BetaAccessSection />
      <FooterBanner />
    </>
  );
}