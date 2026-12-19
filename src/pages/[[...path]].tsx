import type { GetStaticPaths, GetStaticProps } from 'next'
import { routes } from '../data/projects'
import { siteOrigin } from '../data/site'
import { Seo, type PageProps } from '../components/Seo'
import { Header, Home, About, Directory, CaseStudy, Footer } from '../components/Portfolio'

// This portfolio uses normal links and no client React state. Keep Next on the build server.
export const config = { runtime: 'nodejs', unstable_runtimeJS: false }

export const getStaticPaths: GetStaticPaths = () => ({
  paths: routes.map((r) => ({ params: { path: r.path.split('/').filter(Boolean) } })),
  fallback: false,
})
export const getStaticProps: GetStaticProps<PageProps, { path?: string[] }> = ({ params }) => {
  const requested = '/' + (params?.path ?? []).map((part) => part + '/').join('')
  const route = routes.find((r) => r.path === requested)
  if (!route) return { notFound: true }
  return { props: { lang: route.lang, page: route.page, origin: siteOrigin() } }
}
export default function Portfolio(props: PageProps) {
  const { lang, page } = props
  return (
    <>
      <Seo {...props} />
      <Header lang={lang} page={page} />
      <main className="wrap" id="content">
        {!page ? (
          <Home lang={lang} />
        ) : page === 'about' ? (
          <About lang={lang} />
        ) : page === 'projects' ? (
          <Directory lang={lang} />
        ) : (
          <CaseStudy lang={lang} page={page} />
        )}
      </main>
      <Footer lang={lang} />
    </>
  )
}
