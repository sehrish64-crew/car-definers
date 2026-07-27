import { Hero } from '@/components/site/sections/hero';
import { HowItWorks } from '@/components/site/sections/how-it-works';
import { Benefits } from '@/components/site/sections/benefits';
import { Features } from '@/components/site/sections/features';
import { WhyChooseUs } from '@/components/site/sections/why-choose-us';
import { PricingPreview } from '@/components/site/sections/pricing-preview';
import { Testimonials } from '@/components/site/sections/testimonials';
import { Faq } from '@/components/site/sections/faq';
import { CtaBanner } from '@/components/site/sections/cta-banner';
import { LocalBusinessJsonLd, FaqJsonLd } from '@/components/site/json-ld';
import { faqs } from '@/lib/faqs';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Premium Vehicle Digital PDFs Delivered Within Hours',
  description:
    'CarDefiner delivers premium Vehicle Digital PDFs within Hours. Instant VIN and plate lookup with secure checkout and fast email delivery across the United Kingdom.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <LocalBusinessJsonLd />
      <FaqJsonLd faqs={faqs} />
      <Hero />
      <HowItWorks />
      <Benefits />
      <Features />
      <WhyChooseUs />
      <PricingPreview />
      <Testimonials />
      <Faq />
      <CtaBanner />
    </>
  );
}
