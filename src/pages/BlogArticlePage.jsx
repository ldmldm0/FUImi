import {
  ChevronRight,
  ArrowLeft,
  Calendar,
  Clock,
  Sparkles,
  ArrowRight,
  Tag,
  ArrowUpRight,
} from 'lucide-react'
import { BLOG_POSTS } from '../data/blog'

export default function BlogArticlePage({
  slug,
  lang,
  t,
  onNavigate,
  onSelectTagFilter,
  onAskAi,
  onOpenContact,
}) {
  const post = BLOG_POSTS.find((p) => p.id === slug) || BLOG_POSTS[0]
  const blocks = post.content[lang] || post.content.es
  const related = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3)

  return (
    <div className="bg-white dark:bg-[#0b110f]">
      {/* Article Header */}
      <section
        data-proactive-section={`Artículo: ${post.title[lang]}`}
        className="border-b border-slate-200/80 bg-gradient-to-b from-[#f8fafc] via-white to-white py-10 sm:py-14 dark:border-slate-800/80 dark:from-[#0f1915] dark:via-[#0b110f] dark:to-[#0b110f]"
      >
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="cursor-pointer transition-colors hover:text-[#1e3a2f] dark:hover:text-[#99c047]"
            >
              {t.nav.home}
            </button>
            <ChevronRight className="h-3.5 w-3.5" />
            <button
              type="button"
              onClick={() => onNavigate('/blog')}
              className="cursor-pointer transition-colors hover:text-[#1e3a2f] dark:hover:text-[#99c047]"
            >
              {t.nav.blog}
            </button>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="truncate font-semibold text-slate-900 dark:text-white">
              {post.title[lang]}
            </span>
          </nav>

          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="mb-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#1e3a2f] transition-colors hover:text-[#558b2f] dark:text-[#99c047]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'es' ? 'Volver al Blog' : 'Back to Blog'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="rounded-md bg-[#1e3a2f] px-2.5 py-1 font-semibold text-white dark:bg-[#7cb342] dark:text-[#0b110f]">
              {post.category[lang]}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-[#7cb342]" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-[#7cb342]" />
              {post.readTime[lang]}
            </span>
          </div>

          <h1 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {post.title[lang]}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {post.excerpt[lang]}
          </p>
        </div>
      </section>

      {/* Article Body */}
      <article className="border-b border-slate-200/80 py-10 sm:py-14 dark:border-slate-800/80">
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm dark:border-slate-800">
            <img
              src={post.image}
              alt={post.title[lang]}
              className="max-h-[420px] w-full object-cover"
            />
          </div>

          <div className="mt-9 space-y-5">
            {blocks.map((block, index) => {
              if (block.tag === 'h2') {
                return (
                  <h2
                    key={index}
                    className="pt-4 font-display text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
                  >
                    {block.text}
                  </h2>
                )
              }
              if (block.tag === 'h3' || block.tag === 'h4') {
                return (
                  <h3
                    key={index}
                    className="pt-2 font-display text-lg font-bold text-[#1e3a2f] dark:text-[#99c047]"
                  >
                    {block.text}
                  </h3>
                )
              }
              if (block.tag === 'li') {
                return (
                  <p
                    key={index}
                    className="pl-5 text-sm leading-relaxed text-slate-700 before:mr-2.5 before:font-bold before:text-[#7cb342] before:content-['•'] sm:text-base dark:text-slate-300"
                  >
                    {block.text}
                  </p>
                )
              }
              return (
                <p
                  key={index}
                  className="text-sm leading-relaxed text-slate-700 sm:text-[16px] sm:leading-[1.75] dark:text-slate-300"
                >
                  {block.text}
                </p>
              )
            })}
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-6 dark:border-slate-800">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <Tag className="h-3.5 w-3.5 text-[#7cb342]" />
                {lang === 'es' ? 'Etiquetas:' : 'Tags:'}
              </span>
              {post.tags.map((tg) => (
                <button
                  key={tg}
                  type="button"
                  onClick={() => onSelectTagFilter(tg)}
                  className="cursor-pointer rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-[#7cb342] hover:text-[#1e3a2f] dark:border-slate-700 dark:bg-[#121c18] dark:text-slate-300 dark:hover:text-[#99c047]"
                >
                  #{tg}
                </button>
              ))}
            </div>
          )}

          {/* Contextual CTA Card */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-[#1e3a2f] p-6 text-white sm:p-8 dark:border-slate-800 dark:bg-[#111e19]">
            <h3 className="font-display text-lg font-bold text-white sm:text-xl">
              {lang === 'es'
                ? '¿Quieres aplicar estas estrategias en tu operación?'
                : 'Want to apply these frameworks to your operation?'}
            </h3>
            <p className="mt-2 max-w-2xl text-sm text-slate-200">
              {lang === 'es'
                ? 'Conversa con nuestro Asistente IA o agenda un demo personalizado con un especialista de Fiumi Connect.'
                : 'Chat with our AI Assistant or book a tailored demo with a Fiumi Connect specialist.'}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onAskAi({
                    service: post.category[lang],
                    section: `Blog: ${post.title[lang]}`,
                    proactiveMessage:
                      lang === 'es'
                        ? `Veo que estás leyendo "${post.title.es}". ¿Te gustaría saber cómo implementamos esta estrategia en Fiumi Connect según el tamaño de tu operación?`
                        : `I see you are reading "${post.title.en}". Would you like to see how Fiumi Connect deploys this approach for your team size?`,
                  })
                }
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#7cb342] px-4 py-2.5 text-xs font-semibold text-[#0b110f] transition-colors hover:bg-[#99c047]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t.blog.askAiTopic}</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenContact(post.category[lang])}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/15"
              >
                <span>{t.blog.requestAdvice}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="border-b border-slate-200/80 bg-[#f8fafc] py-14 dark:border-slate-800/80 dark:bg-[#0e1613]">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
            {lang === 'es' ? 'Artículos relacionados' : 'Related articles'}
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((rp) => (
              <article
                key={rp.id}
                onClick={() => onNavigate(`/blog/${rp.id}`)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#7cb342]/70 dark:border-slate-800 dark:bg-[#131e1a]"
              >
                <img
                  src={rp.image}
                  alt={rp.title[lang]}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <span className="text-[11px] font-semibold text-[#558b2f] dark:text-[#99c047]">
                      {rp.category[lang]} · {rp.date}
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 group-hover:text-[#1e3a2f] dark:text-white dark:group-hover:text-[#99c047]">
                      {rp.title[lang]}
                    </h3>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1e3a2f] dark:text-[#99c047]">
                    <span>{t.blog.readArticle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
