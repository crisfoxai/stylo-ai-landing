'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export function Hero() {
  const t = useTranslations('hero');

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background py-24 md:py-36">
      <div className="container mx-auto px-4 text-center">
        <span className="mb-6 inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
          {t('badge')}
        </span>

        <h1 className="font-display mx-auto mb-6 max-w-4xl text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
          {t('headline')}
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground md:text-xl">
          {t('subheadline')}
        </p>

        <Link
          href="#waitlist"
          className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-base font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {t('cta')}
        </Link>

        <p className="mt-4 text-sm text-muted-foreground">{t('disclaimer')}</p>
      </div>
    </section>
  );
}
