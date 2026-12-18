import { Calendar, Clock, ArrowUpRight, ArrowRight } from 'lucide-react'
import { BLOG_POSTS } from '../data/blog'

export default function BlogSection({ lang, t, onSelectPost, onNavigate }) {
  const featuredPosts = BLOG_POSTS.slice(0, 4)

  return (
    <section
      id="blog"
      data-proactive-section="Blog Inicio"
      className="scroll-mt-20 border-b border-slate-200/80 bg-[#f8fafc] py-18 sm:py-22 dark:border-slate-800/80 dark:bg-[#0e1613]"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {t.blog.eyebrow}
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-[2.15rem] dark:text-white">
              {t.blog.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.blog.subtitle}
            </p>
          </div>

          {onNavigate && (
            <button
              type="button"
              id="home-blog-view-all"
              onClick={() => onNavigate('/blog')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] hover:text-[#1e3a2f] dark:border-slate-700 dark:bg-[#131e1a] dark:text-slate-100 dark:hover:border-[#99c047] dark:hover:text-[#99c047]"
            >
              <span>{lang === 'es' ? 'Ver todo el Blog' : 'Explore full Blog'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* 4 Latest Real Blog Articles */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {featuredPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => onSelectPost(post)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#7cb342]/70 hover:shadow-md dark:border-slate-800 dark:bg-[#131e1a] dark:hover:border-[#7cb342]/60"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                <img
                  src={post.image}
                  alt={post.title[lang]}
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-3 rounded-md bg-[#1e3a2f]/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                  {post.category[lang]}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#7cb342]" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#7cb342]" />
                      {post.readTime[lang]}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-[#1e3a2f] dark:text-white dark:group-hover:text-[#99c047]">
                    {post.title[lang]}
                  </h3>

                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {post.excerpt[lang]}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800/80">
                  <button
                    type="button"
                    id={`blog-read-${post.id}`}
                    onClick={(e) => {
                      e.stopPropagation()
                      onSelectPost(post)
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#1e3a2f] transition-colors group-hover:text-[#558b2f] dark:text-[#99c047]"
                  >
                    <span>{t.blog.readArticle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
