'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Faq() {
  const t = useTranslations('faq');
  const items = t.raw('items') as Array<{ question: string; answer: string }>;
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="mx-auto max-w-2xl">
      <h2 className="font-display mb-12 text-center text-3xl font-bold md:text-4xl">{t('title')}</h2>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="rounded-xl border border-border">
            <button
              className="flex w-full items-center justify-between px-6 py-4 text-left font-medium"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span>{item.question}</span>
              <ChevronDown
                className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform', {
                  'rotate-180': open === i,
                })}
              />
            </button>
            {open === i && (
              <div className="border-t border-border px-6 py-4 text-sm text-muted-foreground">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
