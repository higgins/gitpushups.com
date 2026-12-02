import Link from 'next/link'
import octoberPost from '@/content/monthly-press/2026-10.json'
import novemberPost from '@/content/monthly-press/2026-11.json'

export const metadata = { title: 'The Monthly Press · GitPushups' }

const issues = [
  { post: novemberPost, slug: 'november-2026', banner: 'banner-november.png', alt: 'Git Pushups November banner', description: '3,011 pushups, two Reddit posts, and a fix for Apple Health prompts.', month: 'November' },
  { post: octoberPost, slug: 'october-2026', banner: 'banner-halloween.png', alt: 'Git Pushups Halloween banner', description: 'Free features, Apple Watch, flexible schedules, and a fresh website.', month: 'October' },
]

export default function MonthlyPressPage() {
  return <main className="content-page">
    <h1 className="page-heading">The Monthly Press</h1>
    <p>Updates from Justin on Git Pushups and the developers getting stronger together.</p>
    {issues.map(({ post, slug, banner, alt, description, month }) => <Link key={post.month} className="monthly-press-issue" href={`/monthly-press/${slug}`}>
      <img src={`/newsletter-assets/${post.month}/assets/${banner}`} alt={alt} />
      <h2>{new Date(`${post.month}-01T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })}</h2>
      <p>{description}</p>
      <span>Read the {month} update →</span>
    </Link>)}
  </main>
}
