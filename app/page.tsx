import { Navbar } from '@/components/sections/navbar';
import { Hero } from '@/components/sections/hero';
import { LogoCloud } from '@/components/sections/logo-cloud';
import { Problem } from '@/components/sections/problem';
import { Solution } from '@/components/sections/solution';
import { DashboardPreview } from '@/components/sections/dashboard-preview';
import { Features } from '@/components/sections/features';
import { AssetClasses } from '@/components/sections/asset-classes';
import { AISection } from '@/components/sections/ai-section';
import { Security } from '@/components/sections/security';
import { HowItWorks } from '@/components/sections/how-it-works';
import { Benefits } from '@/components/sections/benefits';
import { Testimonials } from '@/components/sections/testimonials';
import { PricingSection } from '@/components/sections/pricing-section';
import { FAQ } from '@/components/sections/faq';
import { CTA } from '@/components/sections/cta';
import { Footer } from '@/components/sections/footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoCloud />
        <Problem />
        <Solution />
        <DashboardPreview />
        <Features />
        <AssetClasses />
        <AISection />
        <Security />
        <HowItWorks />
        <Benefits />
        <Testimonials />
        <PricingSection />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
