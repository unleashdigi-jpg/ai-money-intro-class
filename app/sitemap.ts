import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://aimoney.unleashdg.com';
  return [
    {
      url: `${baseUrl}/eng-1`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: {
          'en-IN': `${baseUrl}/eng-1`,
          'ml-IN': `${baseUrl}/ml-1`,
        },
      },
    },
    {
      url: `${baseUrl}/ml-1`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: {
        languages: {
          'en-IN': `${baseUrl}/eng-1`,
          'ml-IN': `${baseUrl}/ml-1`,
        },
      },
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ];
}
