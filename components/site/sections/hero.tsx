'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight, FileText, ShieldCheck, Zap, Play } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-grid pt-20 pb-12 sm:pt-40 sm:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-radial-fade" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[50rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" />
      <div className="pointer-events-none absolute top-40 -right-20 h-72 w-72 rounded-full bg-secondary/20 blur-[120px]" />
      <div className="pointer-events-none absolute top-60 -left-20 h-72 w-72 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Trusted UK Vehicle Data Service
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 font-display text-2xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-7xl"
          >
            Premium Vehicle{' '}
            <span className="text-gradient-primary">Digital PDFs</span>{' '}
            Delivered Within Hours
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Get a comprehensive Vehicle Digital PDF with VIN and plate lookup,
            smart vehicle analysis, and verified UK data — delivered to your
            inbox instantly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link
              href="/pricing"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-2 text-xs font-semibold text-white shadow-xl shadow-primary/25 transition-all hover:shadow-primary/40 hover:brightness-110 sm:px-6 sm:py-3 sm:text-sm sm:w-auto"
            >
              Get Your Vehicle PDF
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#how-it-works"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-all hover:border-white/30 hover:bg-white/10 sm:px-6 sm:py-3 sm:text-sm sm:w-auto"
            >
              <Play className="h-4 w-4" />
              See How It Works
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs sm:text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-accent" />
              Instant Processing
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-secondary" />
              Secure Checkout
            </div>
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              Digital PDF Delivery
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative mx-auto mt-10 max-w-full sm:max-w-6xl"
        >
          <div className="grid gap-6 rounded-3xl bg-white/5 p-4 sm:p-6 shadow-2xl shadow-black/20 ring-1 ring-white/10 backdrop-blur-xl grid-cols-1">
            <div className="flex flex-col justify-center gap-4">
              <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between sm:gap-0">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
                    <FileText className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-display text-sm font-semibold text-white">
                    Vehicle Digital PDF Preview
                  </span>
                </div>
                <span className="rounded-full bg-secondary/20 px-2.5 py-0.5 text-[10px] font-semibold text-secondary">
                  Verified
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: 'VIN', value: 'WF0KXX***K5***' },
                  { label: 'Plate', value: 'AB21 CDE' },
                  { label: 'Make', value: 'Ford' },
                  { label: 'Model', value: 'Focus' },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl bg-slate-950/70 p-3 ring-1 ring-white/10">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="mt-1 truncate font-mono text-sm font-semibold text-white">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { label: 'MOT Status', value: 'Valid', tone: 'text-secondary' },
                  { label: 'Tax Status', value: 'Taxed', tone: 'text-secondary' },
                  { label: 'Keeper', value: '4 Owners', tone: 'text-accent' },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl bg-slate-950/70 p-3 text-center ring-1 ring-white/10">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </p>
                    <p className={`mt-1 text-sm font-semibold ${item.tone}`}>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
