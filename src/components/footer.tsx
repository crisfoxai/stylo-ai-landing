import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export function Footer({ locale }: { locale: string }) {
  const t = useTranslations('footer');

  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto flex flex-col items-center gap-4 px-4 text-center md:flex-row md:justify-between">
        <div>
          <span className="font-display font-bold text-primary">Stylo AI</span>
          <p className="mt-1 text-xs text-muted-foreground">{t('tagline')}</p>
        </div>
        <nav className="flex gap-6 text-sm text-muted-foreground">
          <Link href="/privacy" locale={locale} className="hover:text-foreground transition-colors">
            {t('privacy')}
          </Link>
          <Link href="/terms" locale={locale} className="hover:text-foreground transition-colors">
            {t('terms')}
          </Link>
        </nav>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Stylo AI. {t('rights')}
        </p>
      </div>
    </footer>
  );
}
