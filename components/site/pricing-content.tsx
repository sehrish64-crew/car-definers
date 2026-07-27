'use client';

import { useState } from 'react';
import { Check, ChevronRight, Star, ShieldCheck, Zap, FileText, Mail, MapPin, Headphones } from 'lucide-react';
import { CheckoutModal } from '@/components/site/checkout-modal';
import { BreadcrumbJsonLd } from '@/components/site/json-ld';
import { siteConfig } from '@/lib/site-config';

const included = [
  { icon: Zap, text: 'Instant Processing' },
  { icon: FileText, text: 'Digital PDF' },
  { icon: ShieldCheck, text: 'VIN & Plate Lookup' },
  { icon: Check, text: 'Secure Checkout' },
  { icon: Mail, text: 'Email Delivery' },
  { icon: MapPin, text: 'UK Vehicle Data' },
  { icon: Headphones, text: 'Fast Support' },
];

export function PricingContent() {
  const [selectedPlan, setSelectedPlan] = useState<typeof siteConfig.plans[number]>(siteConfig.plans[0]);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Pricing', path: '/pricing' },
        ]}
      />
      <section className="relative overflow-hidden bg-grid pt-20 pb-14 sm:pt-40 sm:pb-28">
        <div className="pointer-events-none absolute inset-0 bg-radial-fade" />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            Pricing
          </span>
          <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-6xl">
            Three Plans. <span className="text-gradient-primary">Choose Your Price.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Choose from three Vehicle Digital PDF packages at {siteConfig.currency}{siteConfig.plans[0].price}, {siteConfig.currency}{siteConfig.plans[1].price}, and {siteConfig.currency}{siteConfig.plans[2].price}.
          </p>
        </div>

        <div className="relative mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.plans.map((plan) => (
              <div key={plan.id} className="glass-card relative overflow-hidden rounded-3xl border border-white/10 p-6 shadow-2xl glow-primary sm:p-8">
                <div className="pointer-events-none absolute -right-20 -top-20 h-36 w-36 rounded-full bg-primary/20 blur-3xl" />
                <div className="relative">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                        {plan.badge}
                      </p>
                      <h2 className="mt-4 font-display text-xl font-semibold text-white sm:text-2xl">
                        {plan.title}
                      </h2>
                    </div>
                    <div className="rounded-full bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground ring-1 ring-white/10">
                      {siteConfig.currency}{plan.price}
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {plan.description}
                  </p>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-bold text-white sm:text-5xl">
                      {siteConfig.currency}{plan.price}
                    </span>
                    <span className="text-xs text-muted-foreground sm:text-sm">one-time</span>
                  </div>

                  <ul className="mt-8 space-y-3">
                    {included.map((item) => (
                      <li key={item.text} className="flex items-center gap-3 text-xs sm:text-sm text-white">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-secondary/20">
                          <item.icon className="h-3 w-3 text-secondary" strokeWidth={2.5} />
                        </span>
                        {item.text}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => {
                      setSelectedPlan(plan);
                      setModalOpen(true);
                    }}
                    className="group mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-primary/40 hover:brightness-110 sm:px-6 sm:py-4 sm:text-base"
                  >
                    Choose {plan.id === 'basic' ? 'Basic' : plan.id === 'standard' ? 'Standard' : 'Premium'}
                    <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </button>

                  <p className="mt-4 text-center text-xs text-muted-foreground">
                    Secure checkout — instant email delivery
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CheckoutModal open={modalOpen} onClose={() => setModalOpen(false)} plan={selectedPlan} />
    </>
  );
}
