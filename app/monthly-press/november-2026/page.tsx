import Link from 'next/link'
import post from '@/content/monthly-press/2026-11.json'

const description = '3,011 pushups, two Reddit posts, and a fix for Apple Health prompts. November’s update from Justin at Git Pushups.'

export const metadata = {
  title: post.title,
  description,
  alternates: { canonical: post.url },
  openGraph: { title: post.title, description, url: post.url, type: 'article' },
}

export default function NovemberMonthlyPress() {
  return <main className="content-page monthly-press-post">
    <Link className="monthly-press-back" href="/monthly-press">← The Monthly Press</Link>
    <article>
      <header>
        <h1 className="page-heading">{post.title}</h1>
        <img className="monthly-press-banner" src="/newsletter-assets/2026-11/assets/banner-november.png" alt="Git Pushups logo beside the pushup mascot wearing an orange knit hat with an autumn leaf" width={1200} height={400} />
      </header>
      {/* Generated from the trusted newsletter issue, with raw HTML disabled. */}
      <div className="monthly-press-body" dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  </main>
}
