'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { siteConfig } from '@/lib/site-config';

const checkoutSchema = z.object({
  customerName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z
    .string()
    .min(7, 'Please enter a valid phone number')
    .max(20, 'Phone number is too long'),
  city: z.string().min(2, 'Please enter your city'),
  vinPlate: z.string().min(3, 'Please enter a VIN or plate number'),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

interface Plan {
  id: string;
  title: string;
  price: number;
  description: string;
  badge: string;
  checkoutUrl?: string;
}

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
  plan?: Plan;
}

export function CheckoutModal({ open, onClose, plan }: CheckoutModalProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const selectedPlan = plan ?? siteConfig.plans[0];

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = async (values: CheckoutValues) => {
    setSubmitting(true);
    setServerError(null);

    try {
      const apiUrl = '/api/orders';

      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerName: values.customerName,
          email: values.email,
          phone: values.phone,
          city: values.city,
          vinPlate: values.vinPlate,
          planName: selectedPlan.title,
          planPrice: selectedPlan.price,
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `Request failed (${res.status})`);
      }

      if (selectedPlan.checkoutUrl) {
        window.location.href = selectedPlan.checkoutUrl;
        return;
      }

      onClose();
      router.push('/thank-you');
    } catch (err) {
      setSubmitting(false);
      setServerError(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="glass-card relative z-10 w-full max-w-lg overflow-hidden rounded-3xl shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-primary/10 to-secondary/10 px-6 py-5">
              <div>
                <h2 className="font-display text-xl font-semibold text-white">
                  Complete Your Order
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {selectedPlan.title} — {siteConfig.currency}{selectedPlan.price} one-time
                </p>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="customerName" className="text-sm text-white">
                    Customer Name
                  </Label>
                  <Input
                    id="customerName"
                    placeholder="John Smith"
                    className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground/60"
                    {...register('customerName')}
                  />
                  {errors.customerName && (
                    <p className="text-xs text-destructive">{errors.customerName.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm text-white">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.co.uk"
                    className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground/60"
                    {...register('email')}
                  />
                  {errors.email && (
                    <p className="text-xs text-destructive">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm text-white">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    placeholder="07123 456789"
                    className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground/60"
                    {...register('phone')}
                  />
                  {errors.phone && (
                    <p className="text-xs text-destructive">{errors.phone.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city" className="text-sm text-white">
                    City
                  </Label>
                  <Input
                    id="city"
                    placeholder="London"
                    className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground/60"
                    {...register('city')}
                  />
                  {errors.city && (
                    <p className="text-xs text-destructive">{errors.city.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="vinPlate" className="text-sm text-white">
                  VIN / Plate Number
                </Label>
                <Input
                  id="vinPlate"
                  placeholder="AB21 CDE or 17-character VIN"
                  className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground/60"
                  {...register('vinPlate')}
                />
                {errors.vinPlate && (
                  <p className="text-xs text-destructive">{errors.vinPlate.message}</p>
                )}
              </div>

              {serverError && (
                <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  {serverError}
                </div>
              )}

              <div className="flex items-center gap-2 rounded-lg bg-secondary/10 px-4 py-3 text-xs text-muted-foreground">
                <ShieldCheck className="h-4 w-4 shrink-0 text-secondary" />
                Your information is encrypted and securely processed. We never share your data.
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="group w-full bg-gradient-to-r from-primary to-secondary text-base font-semibold text-white shadow-lg shadow-primary/25 hover:brightness-110 disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="mr-2 h-5 w-5" />
                    Continue Payment — {siteConfig.currency}{selectedPlan.price}
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
