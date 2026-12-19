import Head from 'next/head'
import { profile } from '../data/profile'
import { labels } from '../data/labels'
import { projects, studyFor } from '../data/projects'
import { site, locales, cvFile, pathFor, projectPath, type Locale } from '../data/site'

export interface PageProps {
  lang: Locale
  page: string
  origin: string
}

export function Seo({ lang, page, origin }: PageProps) {
  const person = profile[lang],
    t = labels[lang],
    project = studyFor(page),
    study = project?.[lang]
  const home = origin + pathFor(lang),
    canonical = origin + pathFor(lang, page)
  const title = page
    ? (study?.title ?? (page === 'about' ? t.aboutMe : t.projects)) + ' | ' + person.name
    : person.title
  const description =
    study?.summary ??
    (page === 'about' ? person.bio : page === 'projects' ? t.projectsIntro : person.description)
  const photo = origin + site.photo,
    cover = project ? origin + '/images/' + project.slug + '.webp' : photo
  const id = origin + '/#veronika-glebova'
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': id,
        name: person.name,
        alternateName: profile[lang === 'en' ? 'ru' : 'en'].name,
        url: home,
        image: photo,
        jobTitle: person.role,
        description: person.intro,
        sameAs: [site.linkedin, site.github],
        knowsLanguage: ['en', 'ru'],
        knowsAbout: person.skills.flatMap(([, items]) => items.split(', ')),
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Belarusian State University of Informatics and Radioelectronics',
        },
        affiliation: { '@type': 'Organization', name: 'Paralect', url: site.paralect },
      },
      {
        '@type': 'WebSite',
        '@id': origin + '/#site',
        url: origin + '/',
        name: profile.en.name,
        inLanguage: locales,
      },
      {
        '@type': study
          ? 'Article'
          : page === 'projects'
            ? 'CollectionPage'
            : page === 'about'
              ? 'AboutPage'
              : 'ProfilePage',
        '@id': canonical + '#page',
        name: title,
        url: canonical,
        inLanguage: lang,
        description,
        image: cover,
        isPartOf: { '@id': origin + '/#site' },
        author: { '@id': id },
        ...(study
          ? {
              headline: study.title,
              keywords: study.tags,
              articleSection: t.projects,
              ...(project?.slug === 'theranest'
                ? {
                    about: {
                      '@type': 'SoftwareApplication',
                      name: 'TheraNest',
                      url: site.product,
                      applicationCategory: 'HealthApplication',
                    },
                    citation: site.sources.map(([, url]) => url),
                  }
                : {}),
            }
          : page === 'projects'
            ? {
                mainEntity: {
                  '@type': 'ItemList',
                  itemListElement: projects.map((p, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    name: p[lang].name,
                    url: origin + pathFor(lang, projectPath(p.slug)),
                  })),
                },
              }
            : {
                mainEntity: { '@id': id },
                associatedMedia: {
                  '@type': 'DigitalDocument',
                  encodingFormat: 'application/pdf',
                  contentUrl: origin + cvFile(lang),
                },
              }),
      },
      ...(page
        ? [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                [person.name, home],
                ...(study ? [[t.projects, origin + pathFor(lang, 'projects')]] : []),
                [study?.name ?? (page === 'about' ? t.aboutMe : t.projects), canonical],
              ].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
            },
          ]
        : []),
    ],
  }
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content={person.name} />
      <meta name="robots" content="index,follow,max-image-preview:large" />
      <link rel="canonical" href={canonical} />
      {locales.map((l) => (
        <link key={l} rel="alternate" hrefLang={l} href={origin + pathFor(l, page)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={origin + pathFor('en', page)} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={study ? 'article' : page ? 'website' : 'profile'} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content={person.name} />
      <meta property="og:locale" content={lang === 'en' ? 'en_US' : 'ru_RU'} />
      <meta property="og:locale:alternate" content={lang === 'en' ? 'ru_RU' : 'en_US'} />
      <meta property="og:image" content={origin + '/social/' + lang + '.jpg'} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={person.name + ' — ' + person.role} />
      <meta name="twitter:card" content="summary_large_image" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
    </Head>
  )
}
