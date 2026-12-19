export const locales = ['en', 'ru'] as const
export type Locale = (typeof locales)[number]
export const site = {
  defaultOrigin: 'https://glebovaveronika.github.io',
  linkedin: 'https://www.linkedin.com/in/veronika-glebova-2b946983/',
  github: 'https://github.com/glebovaveronika',
  photo: '/images/veronika-glebova.jpg',
  paralect: 'https://www.paralect.com/',
  product: 'https://ensorahealth.com/product/theranest-mental-health/',
  sources: [
    ['Paralect', 'https://www.paralect.com/portfolio/theranest'],
    [
      'Greater Sum Ventures',
      'https://greatersumventures.com/case-studies/rewiring-the-therapy-stack-one-platform-at-a-time',
    ],
    ['Ensora Health', 'https://ensorahealth.com/product/theranest-mental-health/features/scheduling/'],
  ],
}
export function siteOrigin() {
  const url = new URL(process.env.SITE_URL?.trim() || site.defaultOrigin)
  if (
    url.protocol !== 'https:' ||
    url.pathname !== '/' ||
    url.search ||
    url.hash ||
    url.username ||
    url.password
  )
    throw new Error('SITE_URL must be an HTTPS origin without a path, e.g. https://glebovaveronika.com')
  return url.origin
}
export const pathFor = (lang: Locale, page = '') =>
  (lang === 'ru' ? '/ru/' : '/') + (page ? page + '/' : '')
export const cvFile = (lang: Locale, extension: 'pdf' | 'txt' = 'pdf') =>
  '/cv/Veronika-Glebova-' + lang.toUpperCase() + '.' + extension
export const projectPath = (slug: string) => 'projects/' + slug
