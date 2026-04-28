import { unstable_setRequestLocale } from 'next-intl/server';
import { Hero } from '@/components/hero';
import { Features } from '@/components/features';
import { WaitlistForm } from '@/components/waitlist-form';
import { Faq } from '@/components/faq';
import { Footer } from '@/components/footer';
import { LanguageSwitcher } from '@/components/language-switcher';

export default function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);

  return (
    <>
      <header className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <span className="font-display text-xl font-bold text-primary">Stylo AI</span>
          <LanguageSwitcher />
        </div>
      </header>

      <main className="pt-16">
        <Hero />
        <Features />
        <section id="waitlist" className="bg-primary/5 py-24">
          <div className="container mx-auto px-4">
            <WaitlistForm locale={locale} />
          </div>
        </section>
        <section id="faq" className="py-24">
          <div className="container mx-auto px-4">
            <Faq />
          </div>
        </section>
      </main>

      <Footer locale={locale} />
    </>
  );
}
