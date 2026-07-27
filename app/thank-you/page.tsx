import Link from 'next/link';
import type { Metadata } from 'next';
import { CheckCircle2, Mail, ArrowRight, Clock } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...buildMetadata({
    title: 'Thank You — Order Received',
    description:
      'Your Vehicle Digital PDF order has been received. Your digital document will be delivered to your email within Hours.',
    path: '/thank-you',
    keywords: [],
  }),
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className="relative overflow-hidden bg-grid pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-radial-fade" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[50rem] -translate-x-1/2 rounded-full bg-secondary/20 blur-[140px]" />
      <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-secondary/20 to-primary/20 ring-1 ring-secondary/40">
          <CheckCircle2 className="h-10 w-10 text-secondary" />
        </div>

        <h1 className="mt-8 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Thank You for Your Order
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Your order has been received successfully. Your premium Vehicle
          Digital PDF will be compiled and delivered to your email address
          within Hours.
        </p>

        <div className="glass-card mx-auto mt-10 max-w-md rounded-2xl p-6 text-left">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/20">
              <Mail className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                Check Your Inbox
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Look out for an email from CarDefiner. Remember to check your
                spam or junk folder if you do not see it within a few Hours.
              </p>
            </div>
          </div>
          <div className="mt-5 flex items-start gap-4 border-t border-white/10 pt-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/20">
              <Clock className="h-5 w-5 text-accent" />
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                Processing Time
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Most orders are delivered within a few Hours. If you do not
                receive your PDF within 24 hours, please contact our support.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-primary/40 hover:brightness-110 sm:w-auto"
          >
            Back to Home
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-white/30 hover:bg-white/10 sm:w-auto"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </section>
  );
}
