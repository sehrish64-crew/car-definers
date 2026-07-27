'use client';

import { motion } from 'framer-motion';
import {
  Zap,
  ShieldCheck,
  FileText,
  Mail,
  Smartphone,
  Lock,
  Search,
  BarChart3,
} from 'lucide-react';
import { SectionHeading } from '@/components/site/section-heading';

const featuresList = [
  {
    icon: Zap,
    title: 'Instant Digital PDF',
    description:
      'Your Vehicle Digital PDF is generated and delivered within Hours of ordering — no waiting required.',
    color: 'from-amber-500/20 to-orange-500/20',
    iconColor: 'text-accent',
  },
  {
    icon: BarChart3,
    title: 'Smart Vehicle Analysis',
    description:
      'Our system compiles a comprehensive data summary covering key vehicle specifications and records.',
    color: 'from-sky-500/20 to-cyan-500/20',
    iconColor: 'text-primary',
  },
  {
    icon: Search,
    title: 'VIN Verification',
    description:
      'Accurate VIN lookup that decodes your vehicle identification number into verified specifications.',
    color: 'from-teal-500/20 to-emerald-500/20',
    iconColor: 'text-secondary',
  },
  {
    icon: FileText,
    title: 'Plate Search',
    description:
      'Enter a UK registration plate to retrieve vehicle data instantly through our secure lookup.',
    color: 'from-sky-500/20 to-blue-500/20',
    iconColor: 'text-primary',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Checkout',
    description:
      'Encrypted checkout process that keeps your personal and payment information fully protected.',
    color: 'from-teal-500/20 to-cyan-500/20',
    iconColor: 'text-secondary',
  },
  {
    icon: Lock,
    title: 'Encrypted Data',
    description:
      'All vehicle data and customer information is handled with industry-standard encryption.',
    color: 'from-amber-500/20 to-yellow-500/20',
    iconColor: 'text-accent',
  },
  {
    icon: Mail,
    title: 'Fast Email Delivery',
    description:
      'Receive your Vehicle Data Summary directly to your inbox the moment processing completes.',
    color: 'from-sky-500/20 to-cyan-500/20',
    iconColor: 'text-primary',
  },
  {
    icon: Smartphone,
    title: 'Mobile Friendly',
    description:
      'Order and view your Vehicle Information PDF on any device, from desktop to mobile.',
    color: 'from-teal-500/20 to-emerald-500/20',
    iconColor: 'text-secondary',
  },
];

export function Features() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Features"
          title="Everything You Need in a Vehicle PDF"
          description="Powerful features designed to give you a complete, verified, and beautifully presented vehicle data summary."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuresList.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="glass-card glass-card-hover group rounded-2xl p-6"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} ring-1 ring-white/10 transition-transform group-hover:scale-110`}
              >
                <feature.icon className={`h-6 w-6 ${feature.iconColor}`} />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
