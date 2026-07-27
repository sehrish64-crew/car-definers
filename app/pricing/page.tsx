import { PricingContent } from '@/components/site/pricing-content';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Pricing — Vehicle Digital PDF from £40',
  description:
    'Choose a Vehicle Digital PDF plan from £40. Instant processing, VIN and plate lookup, secure checkout, and fast email delivery across the UK.',
  path: '/pricing',
  keywords: ['Vehicle PDF Download', 'Vehicle Verification PDF Price', 'Buy Vehicle Data PDF UK'],
});

export default function PricingPage() {
  return <PricingContent />;
}
