import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://flowfix.com';

  const staticRoutes = [
    '',
    '/about',
    '/pricing',
    '/faq',
    '/contact',
    '/services',
    '/resources',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const services = [
    'plumbing-repairs',
    'leak-detection',
    'drain-cleaning',
    'bathroom-installation',
    'water-tank-installation',
    'general-repairs'
  ].map((service) => ({
    url: `${baseUrl}/services/${service}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const posts = [
    'identify-hidden-water-leaks',
    'signs-drain-needs-cleaning',
    'emergency-plumbing-tips',
    'bathroom-renovation-guide',
    'maintain-overhead-water-tanks',
    'common-plumbing-mistakes'
  ].map((post) => ({
    url: `${baseUrl}/resources/${post}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...services, ...posts];
}
