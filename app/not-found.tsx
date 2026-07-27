import Link from 'next/link';
import { Home, Search } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found.',
  path: '/404',
});

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-grid pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-radial-fade" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[50rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" />
      <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-display text-7xl font-bold text-gradient-primary sm:text-9xl">
          404
        </p>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-muted-foreground">
          The page you are looking for may have been moved or no longer exists.
          Let us help you find your way back.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-primary/40 hover:brightness-110 sm:w-auto"
          >
            <Home className="h-5 w-5" />
            Back to Home
          </Link>
          <Link
            href="/pricing"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-white/30 hover:bg-white/10 sm:w-auto"
          >
            <Search className="h-5 w-5" />
            View Pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
