'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Loader2, CheckCircle2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(3, 'Please enter a subject'),
  message: z.string().min(10, 'Please enter at least 10 characters'),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (values: ContactValues) => {
    setSubmitting(true);
    setServerError(null);
    setSuccess(false);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
        }),
      });

      const body = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(body.error || `Request failed (${res.status})`);
      }

      setSuccess(true);
      reset();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card rounded-2xl p-8 text-center sm:p-10"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary/20">
          <CheckCircle2 className="h-6 w-6 text-secondary" />
        </div>
        <h3 className="mt-5 font-display text-base font-semibold text-white sm:text-lg">
          Message Sent
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Thank you for reaching out. Our team will get back to you shortly.
        </p>
        <Button
          onClick={() => setSuccess(false)}
          variant="outline"
          className="mt-6 border-white/15 bg-white/5 text-white hover:bg-white/10 text-sm"
        >
          Send Another Message
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass-card space-y-4 rounded-2xl p-4 sm:p-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm text-white">Name</Label>
          <Input
            id="name"
            placeholder="Your name"
            className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground/60"
            {...register('name')}
          />
          {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-xs sm:text-sm text-white">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.co.uk"
            className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground/60"
            {...register('email')}
          />
          {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="subject" className="text-xs sm:text-sm text-white">Subject</Label>
        <Input
          id="subject"
          placeholder="How can we help?"
          className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground/60"
          {...register('subject')}
        />
        {errors.subject && <p className="text-[11px] text-destructive">{errors.subject.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="text-xs sm:text-sm text-white">Message</Label>
        <Textarea
          id="message"
          rows={5}
          placeholder="Tell us a bit more..."
          className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground/60 resize-none"
          {...register('message')}
        />
        {errors.message && <p className="text-[11px] text-destructive">{errors.message.message}</p>}
      </div>

      {serverError && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs text-destructive">
          {serverError}
        </div>
      )}

      <Button
        type="submit"
        disabled={submitting}
        className="w-full bg-gradient-to-r from-primary to-secondary text-sm font-semibold text-white shadow-lg shadow-primary/25 hover:brightness-110 disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" />
            Send Message
          </>
        )}
      </Button>
    </form>
  );
}
