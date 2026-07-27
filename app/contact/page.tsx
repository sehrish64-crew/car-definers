import { PageHero } from '@/components/site/page-hero';
import { ContactForm } from '@/components/site/contact-form';
import { BreadcrumbJsonLd } from '@/components/site/json-ld';
import { Mail, MapPin, Clock, MessageSquare } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata = buildMetadata({
  title: 'Contact Us',
  description:
    'Get in touch with the CarDefiner team. We are here to help with any questions about your Vehicle Digital PDF, VIN lookup, or UK vehicle data.',
  path: '/contact',
});

export default function ContactPage() {
  const contactCards = [
    { icon: Mail, title: 'Email Us', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: MapPin, title: 'Location', value: 'Covent Garden, London, United Kingdom' },
    { icon: Clock, title: 'Response Time', value: 'Within 24 hours, usually much faster' },
    { icon: MessageSquare, title: 'Support', value: 'Friendly UK-based customer support' },
  ];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ]}
      />
      <PageHero
        eyebrow="Contact Us"
        title="Get in Touch With CarDefiner"
        description="Have a question about your Vehicle Digital PDF or need help with an order? Our team is ready to assist you."
        breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Contact Us' }]}
      />

      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
                Send Us a Message
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                Fill out the form below and we will get back to you as soon as possible.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
                Other Ways to Reach Us
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                We are committed to providing responsive, helpful support to every customer.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {contactCards.map((card) => (
                  <div key={card.title} className="glass-card glass-card-hover rounded-2xl p-4 sm:p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 ring-1 ring-primary/30">
                      <card.icon className="h-4 w-4 text-primary" />
                    </div>
                    <h3 className="mt-4 font-display text-sm font-semibold text-white">
                      {card.title}
                    </h3>
                    {card.href ? (
                      <a href={card.href} className="mt-1.5 block text-xs text-muted-foreground hover:text-primary sm:text-sm">
                        {card.value}
                      </a>
                    ) : (
                      <p className="mt-1.5 text-xs text-muted-foreground sm:text-sm">{card.value}</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="glass-card mt-6 rounded-2xl p-4 sm:p-6">
                <h3 className="font-display text-sm font-semibold text-white">
                  Our Address
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {siteConfig.address}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
