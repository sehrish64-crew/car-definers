import { PageHero } from '@/components/site/page-hero';
import { BreadcrumbJsonLd } from '@/components/site/json-ld';

interface LegalPageProps {
  title: string;
  breadcrumbName: string;
  path: string;
  lastUpdated?: string;
  sections: { heading: string; body: string[] }[];
}

export function LegalPage({
  title,
  breadcrumbName,
  path,
  lastUpdated = '26 July 2026',
  sections,
}: LegalPageProps) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: breadcrumbName, path },
        ]}
      />
      <PageHero
        title={title}
        breadcrumb={[{ name: 'Home', href: '/' }, { name: breadcrumbName }]}
      />
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="mb-10 text-sm text-muted-foreground">
            Last updated: {lastUpdated}
          </p>
          <div className="space-y-10">
            {sections.map((section, i) => (
              <div key={i}>
                <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.body.map((paragraph, j) => (
                    <p key={j} className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
