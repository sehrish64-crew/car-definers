'use client';

import { motion } from 'framer-motion';
import {
  Zap,
  ShieldCheck,
  FileText,
  Award,
  Headphones,
  Sparkles,
  Lock,
  Cpu,
} from 'lucide-react';
import { SectionHeading } from '@/components/site/section-heading';

const reasons = [
  { icon: Zap, title: 'Fast Delivery', description: 'Vehicle PDF delivered within Hours.' },
  { icon: ShieldCheck, title: 'Secure Data', description: 'Encrypted handling of your details.' },
  { icon: FileText, title: 'Professional PDF', description: 'Clean, presentable digital document.' },
  { icon: Award, title: 'Trusted Service', description: 'Reliable UK vehicle information service.' },
  { icon: Headphones, title: 'Responsive Support', description: 'Friendly help when you need it.' },
  { icon: Sparkles, title: 'Premium Experience', description: 'A polished, high-end ordering flow.' },
  { icon: Lock, title: 'Encrypted Information', description: 'Your data stays private and safe.' },
  { icon: Cpu, title: 'Modern Technology', description: 'Built on fast, dependable systems.' },
];

export function WhyChooseUs() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose CarDefiner"
          title="A Premium Vehicle Data Experience"
          description="We combine speed, security, and presentation to deliver a vehicle information service that feels premium from start to finish."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
              className="glass-card glass-card-hover rounded-2xl p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 ring-1 ring-primary/30">
                <reason.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-white">
                {reason.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
