import { useEffect } from 'react'
import { X, Calendar, Clock, Sparkles, ArrowRight, ExternalLink } from 'lucide-react'

export default function BlogModal({ post, lang, t, onClose, onAskAi, onOpenContact }) {
  useEffect(() => {
    if (!post) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [post, onClose])

  if (!post) return null

  const blocks = post.content[lang] || post.content.es

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#111c18]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-[#558b2f] dark:text-[#99c047]">
                {post.category[lang]}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime[lang]}
              </span>
            </div>
            <h3
              id="blog-modal-title"
              className="mt-1.5 font-display text-lg font-extrabold leading-snug tracking-tight text-slate-900 sm:text-2xl dark:text-white"
            >
              {post.title[lang]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.services.close}
            className="inline-flex h-8.5 w-8.5 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Article Reader Body */}
        <div className="fiumi-scroll overflow-y-auto px-6 py-6">
          <div className="mb-6 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
            <img
              src={post.image}
              alt={post.title[lang]}
              className="max-h-72 w-full object-cover"
            />
          </div>

          <div className="space-y-4">
            {blocks.map((block, index) => {
              if (block.tag === 'h2') {
                return (
                  <h4
                    key={index}
                    className="pt-3 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white"
                  >
                    {block.text}
                  </h4>
                )
              }
              if (block.tag === 'h3' || block.tag === 'h4') {
                return (
                  <h5
                    key={index}
                    className="pt-1 font-display text-base font-bold text-[#1e3a2f] dark:text-[#99c047]"
                  >
                    {block.text}
                  </h5>
                )
              }
              if (block.tag === 'li') {
                return (
                  <p
                    key={index}
                    className="pl-4 text-sm leading-relaxed text-slate-700 before:mr-2 before:text-[#7cb342] before:content-['•'] dark:text-slate-300"
                  >
                    {block.text}
                  </p>
                )
              }
              return (
                <p
                  key={index}
                  className="text-sm leading-relaxed text-slate-700 sm:text-[15px] dark:text-slate-300"
                >
                  {block.text}
                </p>
              )
            })}
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-[#0c1411]">
          <a
            href={post.originalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-[#1e3a2f] dark:text-slate-400 dark:hover:text-[#99c047]"
          >
            <span>{t.blog.sourceLink}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                onClose()
                onAskAi(
                  lang === 'es'
                    ? `Acabo de leer el artículo "${post.title.es}" y quiero saber cómo Fiumi Connect puede implementarlo en mi empresa.`
                    : `I just read the article "${post.title.en}" and want to learn how Fiumi Connect can implement this for my company.`,
                  `Blog: ${post.title[lang]}`
                )
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-[#99c047]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#7cb342]" />
              <span>{t.blog.askAiTopic}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose()
                onOpenContact('')
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#1e3a2f] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2d351f] dark:bg-[#7cb342] dark:text-[#0b110f] dark:hover:bg-[#99c047]"
            >
              <span>{t.blog.requestAdvice}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
