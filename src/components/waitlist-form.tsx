'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslations } from 'next-intl';
import { Loader2 } from 'lucide-react';

const schema = z.object({
  email: z.string().email(),
});

type FormValues = z.infer<typeof schema>;

export function WaitlistForm({ locale }: { locale: string }) {
  const t = useTranslations('waitlist');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setStatus('loading');
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: values.email, locale }),
      });
      if (!res.ok) throw new Error();
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="mx-auto max-w-xl text-center">
      <h2 className="font-display mb-3 text-3xl font-bold md:text-4xl">{t('title')}</h2>
      <p className="mb-8 text-muted-foreground">{t('subtitle')}</p>

      {status === 'success' ? (
        <p className="rounded-xl border border-green-200 bg-green-50 px-6 py-4 text-green-800">
          {t('success')}
        </p>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <input
              type="email"
              placeholder={t('placeholder')}
              className="h-12 w-full rounded-lg border border-input bg-background px-4 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              {...register('email')}
            />
            {errors.email && (
              <p className="mt-1 text-left text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={status === 'loading'}
            className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            {status === 'loading' && <Loader2 className="h-4 w-4 animate-spin" />}
            {t('button')}
          </button>
        </form>
      )}

      {status === 'error' && (
        <p className="mt-3 text-sm text-red-500">{t('error')}</p>
      )}

      <p className="mt-4 text-xs text-muted-foreground">{t('privacy')}</p>
    </div>
  );
}
