'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { SectionHeading } from '@/components/site/section-heading';

const testimonials = [
  {
    name: 'James Whitfield',
    location: 'Manchester',
    text: 'The Vehicle Digital PDF arrived within Hours. Clean, professional, and exactly what I needed before purchasing my next car.',
  },
  {
    name: 'Sophie Carter',
    location: 'London',
    text: 'CarDefiner made the whole process effortless. The Vehicle Data Summary was clear and easy to read on my phone.',
  },
  {
    name: 'Daniel Hughes',
    location: 'Birmingham',
    text: 'I needed a quick VIN lookup and the digital document was in my inbox before I finished my coffee. Excellent service.',
  },
  {
    name: 'Emily Roberts',
    location: 'Leeds',
    text: 'Premium experience from start to finish. The Vehicle Verification PDF looked professional and gave me real peace of mind.',
  },
  {
    name: 'Oliver Bennett',
    location: 'Bristol',
    text: 'Fast, secure, and straightforward. I have already recommended CarDefiner to friends looking for vehicle information.',
  },
  {
    name: 'Grace Thompson',
    location: 'Glasgow',
    text: 'The plate lookup worked perfectly and the PDF was delivered instantly. Exactly the kind of service I was hoping for.',
  },
];

export function Testimonials() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by Drivers Across the UK"
          description="Thousands of customers rely on CarDefiner for fast, professional Vehicle Digital PDFs."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="glass-card glass-card-hover relative rounded-2xl p-6"
            >
              <Quote className="absolute right-5 top-5 h-8 w-8 text-primary/20" />
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-sm font-semibold text-white">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
