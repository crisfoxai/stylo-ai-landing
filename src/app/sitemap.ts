import { MetadataRoute } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://stylo.ai';

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ['en', 'es'];
  const routes = ['', '/privacy', '/terms'];

  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${siteUrl}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: route === '' ? 1.0 : 0.5,
    }))
  );
}
