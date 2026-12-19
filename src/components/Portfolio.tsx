import { ArrowUp, ArrowUpRight, ArrowRight, ArrowLeft, Download, Moon, Sun } from 'lucide-react'
import { LinkedIn } from './LinkedIn'
import { labels } from '../data/labels'
import { profile } from '../data/profile'
import { projects, studyFor, type Study } from '../data/projects'
import { site, cvFile, locales, pathFor, projectPath, type Locale } from '../data/site'

type Language = { lang: Locale }
type Page = Language & { page: string }

export function Header({ lang, page }: Page) {
  const t = labels[lang],
    home = pathFor(lang)
  return (
    <>
      <a className="skip" href="#content">
        {t.skip}
      </a>
      <header className="bar wrap" id="top">
        <a className="brand" aria-label={profile[lang].name} href={home}>
          <img src="/favicon.svg" width="36" height="36" alt="" />
          {profile[lang].name}
        </a>
        <nav aria-label={t.nav}>
          <a href={pathFor(lang, 'projects')} aria-current={page === 'projects' ? 'page' : undefined}>
            {t.projects}
          </a>
          <a href={home + '#experience'}>{t.experience}</a>
          <a href={home + '#skills'}>{t.skills}</a>
          <a href={pathFor(lang, 'about')} aria-current={page === 'about' ? 'page' : undefined}>
            {t.about}
          </a>
        </nav>
        <div className="tools">
          <div role="group" aria-label={t.language} className="switch">
            {locales.map((l) =>
              l === lang ? (
                <span aria-current="true" key={l}>
                  {l.toUpperCase()}
                </span>
              ) : (
                <a
                  data-language=""
                  key={l}
                  lang={l}
                  hrefLang={l}
                  href={pathFor(l, page)}
                  aria-label={l === 'en' ? 'EN — English' : 'RU — Русский'}
                >
                  {l.toUpperCase()}
                </a>
              ),
            )}
          </div>
          <button id="theme" type="button" aria-label={t.theme} title={t.theme}>
            <Moon className="moon" size={20} />
            <Sun className="sun" size={20} />
          </button>
          <a className="button small" href="#contact">
            {t.contact}
            <ArrowUpRight />
          </a>
        </div>
      </header>
    </>
  )
}

function DownloadCV({ lang }: Language) {
  return (
    <a className="button accent" href={cvFile(lang)} download>
      {labels[lang].cv}
      <Download size={19} />
    </a>
  )
}

function Portrait({ lang }: Language) {
  return (
    <div className="portrait">
      <img src={site.photo} width="240" height="240" alt={profile[lang].name} fetchPriority="high" />
    </div>
  )
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="tags">
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  )
}

function projectImage({ slug, width }: (typeof projects)[number]) {
  const src = '/images/' + slug + '.webp'
  const candidates = [440, 760].map((w) => '/images/thumbs/' + slug + '-' + w + '.webp ' + w + 'w')
  return { src, srcSet: [...candidates, src + ' ' + width + 'w'].join(', ') }
}

function CaseGrid({ lang, omit }: Language & { omit?: string }) {
  return (
    <div className={'grid' + (omit ? ' pair' : '')}>
      {projects
        .filter((p) => p.slug !== omit)
        .map((p) => {
          const study = p[lang]
          return (
            <article className="card" key={p.slug}>
              <div className={'cover ' + p.slug}>
                <img
                  {...projectImage(p)}
                  sizes="auto, (max-width: 44rem) 90vw, (max-width: 66rem) 45vw, 36rem"
                  loading="lazy"
                  decoding="async"
                  alt=""
                  width={p.width}
                  height={p.height}
                />
              </div>
              <h3>
                <a href={pathFor(lang, projectPath(p.slug))}>
                  {study.name}
                  <ArrowUpRight size={22} />
                </a>
              </h3>
              <p>{study.summary}</p>
              <Tags tags={study.tags} />
            </article>
          )
        })}
    </div>
  )
}
function Facts({ entries }: { entries: [string, string][] }) {
  return (
    <dl>
      {entries.map(([key, value]) => (
        <div key={key} className="split">
          <dt>{key}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
function Education({ lang }: Language) {
  return (
    <>
      <h3>{labels[lang].education}</h3>
      <p>{profile[lang].education}</p>
    </>
  )
}

export function Home({ lang }: Language) {
  const t = labels[lang],
    p = profile[lang]
  return (
    <>
      <section className="intro">
        <div className="intro-copy">
          <h1>{p.name}</h1>
          <p className="role">{p.role}</p>
          <p className="focus">{p.focus}</p>
          <p className="summary">{p.intro}</p>
          <div className="actions">
            <DownloadCV lang={lang} />
            <a className="network" href={site.linkedin} rel="me">
              <LinkedIn />
              LinkedIn
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <Portrait lang={lang} />
      </section>
      <section className="section" id="projects">
        <div className="heading">
          <h2>{t.cases}</h2>
          <a className="link" href={pathFor(lang, 'projects')}>
            {t.all}
            <ArrowRight />
          </a>
        </div>
        <CaseGrid lang={lang} />
      </section>
      <section className="section" id="experience">
        <div className="heading">
          <h2>{t.experience}</h2>
          <a className="link" href={cvFile(lang, 'txt')} download>
            {t.plain}
            <Download />
          </a>
        </div>
        {p.experience.map((job, i) => (
          <article key={job.role} className="job split">
            <div>
              <h3>{job.role}</h3>
              {i === 0 ? (
                <a className="link company" href={site.paralect}>
                  {job.context}
                  <ArrowUpRight />
                </a>
              ) : (
                <p className="company">{job.context}</p>
              )}
            </div>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <section className="section" id="skills">
        <h2>{t.skills}</h2>
        <Facts entries={p.skills} />
      </section>
      <section className="section split" id="about">
        <h2>{t.aboutMe}</h2>
        <div className="bio">
          <p>{p.bio}</p>
          <a className="link" href={pathFor(lang, 'about')}>
            {t.work}
            <ArrowRight />
          </a>
          <Education lang={lang} />
        </div>
      </section>
    </>
  )
}

export function Directory({ lang }: Language) {
  const t = labels[lang]
  return (
    <>
      <header className="heading-page">
        <h1>{t.projects}</h1>
        <p className="lede">{t.projectsIntro}</p>
      </header>
      <section className="section">
        <h2 className="visually-hidden">{t.cases}</h2>
        <CaseGrid lang={lang} />
      </section>
      <section className="section">
        <h2>{t.other}</h2>
        <Facts entries={profile[lang].other} />
      </section>
    </>
  )
}

function Chapters({ entries }: { entries: [string, string][] }) {
  return (
    <div className="chapters">
      {entries.map(([name, body]) => (
        <section key={name}>
          <h2>{name}</h2>
          <p>{body}</p>
        </section>
      ))}
    </div>
  )
}

export function About({ lang }: Language) {
  const p = profile[lang],
    t = labels[lang]
  return (
    <>
      <section className="intro about-intro">
        <div>
          <h1>{t.aboutMe}</h1>
          <p className="lede">{p.bio}</p>
          <div className="actions">
            <DownloadCV lang={lang} />
          </div>
        </div>
        <Portrait lang={lang} />
      </section>
      <div className="section split">
        <aside className="info">
          <h2>{p.name}</h2>
          <p>{p.role}</p>
          <Education lang={lang} />
        </aside>
        <Chapters entries={p.about} />
      </div>
    </>
  )
}
export function CaseStudy({ lang, page }: Page) {
  const project = studyFor(page)
  if (!project) throw new Error('Missing case study ' + page)
  const t = labels[lang],
    study: Study = project[lang],
    isProduct = project.slug === 'theranest'
  return (
    <>
      <article className="case">
        <header className="heading-page">
          <a href={pathFor(lang, 'projects')} className="link back">
            <ArrowLeft />
            {t.all}
          </a>
          <h1>{study.title}</h1>
          <p className="lede">{study.summary}</p>
          <Tags tags={study.tags} />
        </header>
        <div className="case-layout">
          <div className="case-art">
            <img
              className={'detail ' + project.slug}
              width={project.width}
              height={project.height}
              {...projectImage(project)}
              sizes="(max-width: 44rem) 90vw, 32rem"
              fetchPriority="high"
              alt={isProduct ? t.diagram : ''}
            />
            {isProduct && (
              <a href={site.product} className="link">
                {t.product}
                <ArrowUpRight />
              </a>
            )}
          </div>
          <Chapters entries={study.sections} />
        </div>
        {study.milestones && (
          <>
            <section className="section">
              <h2>{t.context}</h2>
              <Facts entries={study.milestones} />
            </section>
            <figure>
              <img
                src="/images/scheduling.webp"
                width="1080"
                height="608"
                loading="lazy"
                decoding="async"
                alt={t.screen}
              />
              <figcaption>{t.caption}</figcaption>
            </figure>
            <aside className="references">
              <h3>{t.sources}</h3>
              {site.sources.map(([label, href]) => (
                <a className="link" key={href} href={href}>
                  {label}
                  <ArrowUpRight />
                </a>
              ))}
            </aside>
          </>
        )}
      </article>
      <section className="section">
        <div className="heading">
          <h2>{t.more}</h2>
        </div>
        <CaseGrid lang={lang} omit={project.slug} />
      </section>
    </>
  )
}
export function Footer({ lang }: Language) {
  const t = labels[lang]
  return (
    <div className="wrap">
      <section className="section split contact" id="contact">
        <h2>{t.get}</h2>
        <div>
          <p>{profile[lang].contact}</p>
          <div className="actions">
            <a className="button accent" href={site.linkedin} rel="me">
              <LinkedIn />
              {t.message}
              <ArrowUpRight size={18} />
            </a>
            <a className="link" href={cvFile(lang)} download>
              {t.cv}
              <Download />
            </a>
          </div>
        </div>
      </section>
      <footer>
        <small>
          © {new Date().getFullYear()} {profile[lang].name}
        </small>
        <div>
          <a href={site.linkedin} rel="me">
            LinkedIn
            <ArrowUpRight />
          </a>
          <a href={site.github} rel="me">
            GitHub
            <ArrowUpRight />
          </a>
        </div>
        <a href="#top">
          {t.top}
          <ArrowUp />
        </a>
      </footer>
    </div>
  )
}
