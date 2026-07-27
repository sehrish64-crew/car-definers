'use client';

import { motion } from 'framer-motion';
import { Search, CreditCard, Mail } from 'lucide-react';
import { SectionHeading } from '@/components/site/section-heading';

const steps = [
  {
    icon: Search,
    title: 'Enter VIN or Plate',
    description:
      'Submit your vehicle identification number or UK plate number through our secure checkout form.',
  },
  {
    icon: CreditCard,
    title: 'Secure Payment',
    description:
      'Complete your order with our encrypted checkout. Your details are protected end to end.',
  },
  {
    icon: Mail,
    title: 'Receive Your PDF',
    description:
      'Your premium Vehicle Digital PDF is compiled and delivered to your email within Hours.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="Three Simple Steps to Your Vehicle PDF"
          description="From lookup to delivery, the entire process takes just Hours. No accounts, no waiting, no hassle."
        />

        <div className="relative mt-16">
          <div className="pointer-events-none absolute left-0 right-0 top-16 hidden h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent lg:block" />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative"
              >
                <div className="glass-card glass-card-hover rounded-2xl p-8 text-center">
                  <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 ring-1 ring-primary/30">
                    <step.icon className="h-8 w-8 text-primary" />
                    <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-xs font-bold text-white shadow-lg">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
