'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Check, ChevronRight } from 'lucide-react';
import { SectionHeading } from '@/components/site/section-heading';
import { siteConfig } from '@/lib/site-config';

const included = [
  'Instant Processing',
  'Digital PDF',
  'VIN & Plate Lookup',
  'Secure Checkout',
  'Email Delivery',
  'UK Vehicle Data',
  'Fast Support',
];

export function PricingPreview() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Three Plans, One Great Service"
          description="Choose from Basic, Standard, and Premium Vehicle Digital PDF packages, with no subscriptions or hidden fees."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-16 grid gap-6 sm:grid-cols-2"
        >
          {siteConfig.plans.map((plan) => (
            <div key={plan.id} className="glass-card relative overflow-hidden rounded-3xl p-8 shadow-2xl glow-primary">
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-white">{plan.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
                  </div>
                  <div className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground ring-1 ring-white/10">
                    {siteConfig.currency}{plan.price}
                  </div>
                </div>

                <div className="mt-8 space-y-3.5">
                  {included.map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm text-white">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-secondary/20">
                        <Check className="h-3 w-3 text-secondary" strokeWidth={3} />
                      </span>
                      {item}
                    </div>
                  ))}
                </div>

                <Link
                  href="/pricing"
                  className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-4 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-primary/40 hover:brightness-110"
                >
                  View {plan.id === 'premium' ? 'Premium' : 'Standard'}
                  <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
