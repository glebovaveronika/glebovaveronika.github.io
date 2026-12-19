import Head from 'next/head'
export const config = { runtime: 'nodejs', unstable_runtimeJS: false }
export default function NotFound() {
  return (
    <main className="wrap empty">
      <Head>
        <title>404 | Veronika Glebova</title>
        <meta name="robots" content="noindex" />
      </Head>
      <h1>Page not found</h1>
      <p lang="ru">Страница не найдена</p>
      <div className="actions">
        <a className="button accent" href="/">
          Home
        </a>
        <a href="/ru/" lang="ru" className="link">
          На главную
        </a>
      </div>
    </main>
  )
}
