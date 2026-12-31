import type { MetadataRoute } from 'next';

// A review deployment is not the approved launch. Do not emit an unapproved
// canonical domain or sitemap. Revisit this together with the legal gate.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', disallow: '/' } };
}
