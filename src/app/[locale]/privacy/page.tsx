import { unstable_setRequestLocale } from 'next-intl/server';

export default function PrivacyPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);

  return (
    <main className="container mx-auto max-w-3xl px-4 py-24">
      <h1 className="font-display mb-8 text-4xl font-bold">Privacy Policy</h1>
      <div className="prose prose-neutral max-w-none">
        <p className="text-muted-foreground">Last updated: April 2026</p>
        <h2>Information We Collect</h2>
        <p>
          We collect the email address you provide when joining the waitlist, along
          with metadata such as your preferred language and the source of your signup.
        </p>
        <h2>How We Use Your Information</h2>
        <p>
          Your email is used solely to notify you about Stylo AI&apos;s launch and
          provide early access. We will never sell or share your personal data with
          third parties for marketing purposes.
        </p>
        <h2>Data Security</h2>
        <p>
          All data is encrypted in transit and at rest. We use industry-standard
          security practices to protect your information.
        </p>
        <h2>Contact</h2>
        <p>
          For privacy inquiries, contact us at{' '}
          <a href="mailto:privacy@stylo.ai">privacy@stylo.ai</a>.
        </p>
      </div>
    </main>
  );
}
