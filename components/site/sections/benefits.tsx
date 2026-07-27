'use client';

import { motion } from 'framer-motion';
import { Clock, FileBadge, Mail, ShieldCheck } from 'lucide-react';
import { SectionHeading } from '@/components/site/section-heading';

const benefits = [
  {
    icon: Clock,
    title: 'Save Time',
    description:
      'Skip lengthy research. Your Vehicle Digital Record is compiled and sent to you within Hours, not days.',
  },
  {
    icon: FileBadge,
    title: 'Professional Quality',
    description:
      'Each Vehicle Verification PDF is presented in a clean, professional layout you can save and share.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Data',
    description:
      'We compile verified UK vehicle data so you can make informed decisions with confidence.',
  },
  {
    icon: Mail,
    title: 'Convenient Delivery',
    description:
      'Your Vehicle Information PDF arrives straight to your email — ready to open on any device.',
  },
];

export function Benefits() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Benefits"
          title="Why a Vehicle Digital PDF Matters"
          description="A Vehicle Data PDF gives you a clear, organised summary of key vehicle information — fast, secure, and easy to understand."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card glass-card-hover flex items-start gap-5 rounded-2xl p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 ring-1 ring-primary/30">
                <benefit.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
