import { unstable_setRequestLocale } from 'next-intl/server';

export default function TermsPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);

  return (
    <main className="container mx-auto max-w-3xl px-4 py-24">
      <h1 className="font-display mb-8 text-4xl font-bold">Terms of Service</h1>
      <div className="prose prose-neutral max-w-none">
        <p className="text-muted-foreground">Last updated: April 2026</p>
        <h2>Acceptance of Terms</h2>
        <p>
          By joining the Stylo AI waitlist or using our services, you agree to these
          Terms of Service.
        </p>
        <h2>Waitlist</h2>
        <p>
          Joining the waitlist grants you the right to be notified about Stylo AI&apos;s
          launch. It does not guarantee access to any specific features or pricing.
        </p>
        <h2>Intellectual Property</h2>
        <p>
          All content, trademarks, and intellectual property on this site are owned
          by Stylo AI and may not be used without explicit permission.
        </p>
        <h2>Limitation of Liability</h2>
        <p>
          Stylo AI is provided &quot;as is&quot; without warranties of any kind.
          We are not liable for any damages arising from use of our services.
        </p>
        <h2>Contact</h2>
        <p>
          For legal inquiries, contact us at{' '}
          <a href="mailto:legal@stylo.ai">legal@stylo.ai</a>.
        </p>
      </div>
    </main>
  );
}
