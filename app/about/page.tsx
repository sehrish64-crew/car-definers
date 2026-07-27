import { PageHero } from '@/components/site/page-hero';
import { CtaBanner } from '@/components/site/sections/cta-banner';
import { BreadcrumbJsonLd } from '@/components/site/json-ld';
import { Target, Eye, ShieldCheck, Zap, Lock, MapPin } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'About Us',
  description:
    'CarDefiner is a UK-focused vehicle information service delivering premium Vehicle Digital PDFs within Hours. Learn about our mission and why customers trust us.',
  path: '/about',
});

const values = [
  {
    icon: Zap,
    title: 'Fast Service',
    description: 'We deliver Vehicle Digital PDFs within Hours so you never have to wait for the information you need.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Ordering',
    description: 'Every order is processed through encrypted checkout to keep your personal data fully protected.',
  },
  {
    icon: Lock,
    title: 'Data Privacy',
    description: 'We handle all customer information with care and follow UK data protection standards.',
  },
  {
    icon: MapPin,
    title: 'UK Focused',
    description: 'Built specifically for the United Kingdom, with vehicle data tailored to UK registrations and standards.',
  },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />
      <PageHero
        eyebrow="About Us"
        title="Who We Are at CarDefiner"
        description="CarDefiner is a premium UK vehicle information service built to deliver clear, professional Vehicle Digital PDFs within Hours."
        breadcrumb={[{ name: 'Home', href: '/' }, { name: 'About Us' }]}
      />

      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                Our Story
              </span>
              <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                A Modern Approach to Vehicle Information
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  CarDefiner was founded with a simple goal: to make vehicle
                  information clear, fast, and accessible to everyone in the
                  United Kingdom. We saw that drivers deserved a premium
                  experience when ordering a Vehicle Digital PDF — not a
                  confusing, outdated process.
                </p>
                <p>
                  Our team combines automotive knowledge with modern technology
                  to compile a comprehensive Vehicle Data Summary for every
                  customer. From VIN verification to plate lookup, we present
                  the information in a clean, professional PDF that is easy to
                  read and share.
                </p>
                <p>
                  Today, thousands of UK drivers trust CarDefiner to deliver
                  their Vehicle Information PDF within Hours of ordering —
                  and we are just getting started.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {values.map((value) => (
                <div key={value.title} className="glass-card glass-card-hover rounded-2xl p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 ring-1 ring-primary/30">
                    <value.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-white">
                    {value.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="glass-card rounded-2xl p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 ring-1 ring-primary/30">
                <Target className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">Our Mission</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                To provide every UK driver with fast, reliable, and beautifully
                presented vehicle information through premium digital PDFs.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary/20 to-primary/20 ring-1 ring-secondary/30">
                <Eye className="h-7 w-7 text-secondary" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">Our Vision</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                To become the most trusted name in UK vehicle information by
                combining speed, security, and a premium customer experience.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-primary/20 ring-1 ring-accent/30">
                <ShieldCheck className="h-7 w-7 text-accent" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">Why Trust Us</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Encrypted checkout, verified data, and a commitment to
                delivering your Vehicle Digital PDF within Hours, every time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
