import { useEffect, useMemo, useState } from 'react'
import {
  ChevronRight,
  Search,
  Calendar,
  Clock,
  ArrowUpRight,
  Tag,
  FolderOpen,
  X,
  ChevronLeft,
} from 'lucide-react'
import { BLOG_POSTS } from '../data/blog'

const POSTS_PER_PAGE = 4

export default function BlogPage({
  lang,
  t,
  onNavigate,
  initialTag = '',
  initialCategory = '',
  onClearExternalFilters,
}) {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'all')
  const [selectedTag, setSelectedTag] = useState(initialTag || '')
  const [page, setPage] = useState(1)

  useEffect(() => {
    if (initialTag) {
      setSelectedTag(initialTag)
      setSelectedCategory('all')
      setPage(1)
      if (onClearExternalFilters) onClearExternalFilters()
    }
  }, [initialTag, onClearExternalFilters])

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory)
      setSelectedTag('')
      setPage(1)
      if (onClearExternalFilters) onClearExternalFilters()
    }
  }, [initialCategory, onClearExternalFilters])

  const categories = useMemo(() => {
    const counts = new Map()
    for (const post of BLOG_POSTS) {
      const catName = post.category[lang]
      counts.set(catName, (counts.get(catName) || 0) + 1)
    }
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }))
  }, [lang])

  const allTags = useMemo(() => {
    const counts = new Map()
    for (const post of BLOG_POSTS) {
      for (const tg of post.tags || []) {
        counts.set(tg, (counts.get(tg) || 0) + 1)
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name)
  }, [])

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase()
    return BLOG_POSTS.filter((post) => {
      if (selectedCategory !== 'all' && post.category[lang] !== selectedCategory) {
        return false
      }
      if (selectedTag && !(post.tags || []).includes(selectedTag)) {
        return false
      }
      if (q) {
        const haystack = [
          post.title[lang],
          post.excerpt[lang],
          post.category[lang],
          ...(post.tags || []),
        ]
          .join(' ')
          .toLowerCase()
        return haystack.includes(q)
      }
      return true
    })
  }, [query, selectedCategory, selectedTag, lang])

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE))
  const safePage = Math.min(page, totalPages)
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  )

  const recentPosts = BLOG_POSTS.slice(0, 4)

  function handleCategoryChange(cat) {
    setSelectedCategory(cat)
    setPage(1)
  }

  function handleTagChange(tg) {
    setSelectedTag((prev) => (prev === tg ? '' : tg))
    setPage(1)
  }

  function clearFilters() {
    setQuery('')
    setSelectedCategory('all')
    setSelectedTag('')
    setPage(1)
  }

  const hasActiveFilters = Boolean(query.trim() || selectedCategory !== 'all' || selectedTag)

  return (
    <div className="bg-white dark:bg-[#0b110f]">
      {/* Header Banner */}
      <section
        data-proactive-section="Blog Portada"
        className="border-b border-slate-200/80 bg-gradient-to-b from-[#f8fafc] via-white to-white py-12 sm:py-14 dark:border-slate-800/80 dark:from-[#0f1915] dark:via-[#0b110f] dark:to-[#0b110f]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="cursor-pointer transition-colors hover:text-[#1e3a2f] dark:hover:text-[#99c047]"
            >
              {t.nav.home}
            </button>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-slate-900 dark:text-white">
              {t.nav.blog}
            </span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
                {lang === 'es' ? 'Últimas Noticias · Conocimiento B2B' : 'Latest Insights · B2B Knowledge'}
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                {lang === 'es' ? 'Blog de Fiumi Connect' : 'Fiumi Connect Blog'}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {t.blog.subtitle}
              </p>
            </div>

            {/* Search bar */}
            <div className="w-full max-w-sm">
              <label htmlFor="blog-search-input" className="sr-only">
                {lang === 'es' ? 'Buscar artículos' : 'Search articles'}
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="blog-search-input"
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    setPage(1)
                  }}
                  placeholder={
                    lang === 'es'
                      ? 'Buscar por tema, BPO, chatbot, leads...'
                      : 'Search BPO, chatbot, leads, routing...'
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1e3a2f] focus:ring-2 focus:ring-[#7cb342]/30 focus:outline-none dark:border-slate-700 dark:bg-[#121c18] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#99c047]"
                />
              </div>
            </div>
          </div>

          {/* Quick Category Pills */}
          <div className="mt-7 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#1e3a2f] text-white dark:bg-[#7cb342] dark:text-[#0b110f]'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-[#121c18] dark:text-slate-300'
              }`}
            >
              {lang === 'es' ? `Todos (${BLOG_POSTS.length})` : `All (${BLOG_POSTS.length})`}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.name}
                type="button"
                onClick={() => handleCategoryChange(cat.name)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCategory === cat.name
                    ? 'bg-[#1e3a2f] text-white dark:bg-[#7cb342] dark:text-[#0b110f]'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-[#121c18] dark:text-slate-300'
                }`}
              >
                {cat.name} ({cat.count})
              </button>
            ))}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
                <span>{lang === 'es' ? 'Limpiar filtros' : 'Clear filters'}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Content Grid + Reusable Sidebar */}
      <section
        data-proactive-section="Blog Artículos"
        className="border-b border-slate-200/80 bg-[#f8fafc] py-12 sm:py-16 dark:border-slate-800/80 dark:bg-[#0e1613]"
      >
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Article Grid + Pagination */}
            <div className="lg:col-span-8">
              {selectedTag && (
                <div className="mb-5 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <span>{lang === 'es' ? 'Filtrando por etiqueta:' : 'Filtered by tag:'}</span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#1e3a2f] px-2.5 py-1 font-semibold text-white dark:bg-[#7cb342] dark:text-[#0b110f]">
                    #{selectedTag}
                    <button
                      type="button"
                      onClick={() => setSelectedTag('')}
                      aria-label="Remove tag filter"
                      className="cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                </div>
              )}

              {paginatedPosts.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-[#131e1a]">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {lang === 'es'
                      ? 'No encontramos artículos con esos criterios.'
                      : 'No articles matched your current filters.'}
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-4 cursor-pointer rounded-lg bg-[#1e3a2f] px-4 py-2 text-xs font-semibold text-white dark:bg-[#7cb342] dark:text-[#0b110f]"
                  >
                    {lang === 'es' ? 'Ver todos los artículos' : 'View all articles'}
                  </button>
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2">
                  {paginatedPosts.map((post) => (
                    <article
                      key={post.id}
                      onClick={() => onNavigate(`/blog/${post.id}`)}
                      className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#7cb342]/70 hover:shadow-md dark:border-slate-800 dark:bg-[#131e1a] dark:hover:border-[#99c047]/65"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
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
                          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5 text-[#7cb342]" />
                              {post.date}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5 text-[#7cb342]" />
                              {post.readTime[lang]}
                            </span>
                          </div>

                          <h2 className="mt-3 font-display text-lg font-bold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-[#1e3a2f] dark:text-white dark:group-hover:text-[#99c047]">
                            {post.title[lang]}
                          </h2>

                          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {post.excerpt[lang]}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-slate-800/80">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1e3a2f] dark:text-[#99c047]">
                            <span>{t.blog.readArticle}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                          <div className="flex gap-1">
                            {(post.tags || []).slice(0, 2).map((tg) => (
                              <span
                                key={tg}
                                className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                              >
                                #{tg}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <nav
                  aria-label="Blog pagination"
                  className="mt-10 flex items-center justify-center gap-2"
                >
                  <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => {
                      setPage((p) => Math.max(1, p - 1))
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#1e3a2f] disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-[#131e1a] dark:text-slate-200"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>{lang === 'es' ? 'Anterior' : 'Previous'}</span>
                  </button>

                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const num = idx + 1
                    const active = num === safePage
                    return (
                      <button
                        key={num}
                        id={`blog-page-${num}`}
                        type="button"
                        onClick={() => {
                          setPage(num)
                          window.scrollTo({ top: 0, behavior: 'smooth' })
                        }}
                        className={`h-9 w-9 cursor-pointer rounded-lg text-xs font-bold transition-colors ${
                          active
                            ? 'bg-[#1e3a2f] text-white dark:bg-[#7cb342] dark:text-[#0b110f]'
                            : 'border border-slate-200 bg-white text-slate-700 hover:border-[#1e3a2f] dark:border-slate-700 dark:bg-[#131e1a] dark:text-slate-200'
                        }`}
                      >
                        {num}
                      </button>
                    )
                  })}

                  <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() => {
                      setPage((p) => Math.min(totalPages, p + 1))
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#1e3a2f] disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-[#131e1a] dark:text-slate-200"
                  >
                    <span>{lang === 'es' ? 'Siguiente' : 'Next'}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </nav>
              )}
            </div>

            {/* Sidebar: Recent Articles, Categories, Tags */}
            <aside className="space-y-6 lg:col-span-4">
              {/* Recent Articles */}
              <div className="rounded-xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#131e1a]">
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {lang === 'es' ? 'Artículos recientes' : 'Recent articles'}
                </h3>
                <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
                  {recentPosts.map((rp) => (
                    <li key={rp.id} className="py-3 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/blog/${rp.id}`)}
                        className="group flex w-full cursor-pointer items-start gap-3 text-left"
                      >
                        <img
                          src={rp.image}
                          alt={rp.title[lang]}
                          className="h-12 w-16 shrink-0 rounded-md object-cover"
                        />
                        <div className="min-w-0">
                          <div className="line-clamp-2 text-xs font-semibold text-slate-800 transition-colors group-hover:text-[#1e3a2f] dark:text-slate-200 dark:group-hover:text-[#99c047]">
                            {rp.title[lang]}
                          </div>
                          <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                            {rp.date}
                          </div>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Categories */}
              <div className="rounded-xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#131e1a]">
                <h3 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                  <FolderOpen className="h-4 w-4 text-[#7cb342]" />
                  <span>{lang === 'es' ? 'Categorías' : 'Categories'}</span>
                </h3>
                <ul className="mt-3.5 space-y-2 text-xs">
                  {categories.map((cat) => (
                    <li key={cat.name}>
                      <button
                        type="button"
                        onClick={() => handleCategoryChange(cat.name)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 transition-colors ${
                          selectedCategory === cat.name
                            ? 'bg-[#1e3a2f]/10 font-semibold text-[#1e3a2f] dark:bg-[#7cb342]/15 dark:text-[#99c047]'
                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <span>{cat.name}</span>
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {cat.count}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags */}
              <div className="rounded-xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#131e1a]">
                <h3 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                  <Tag className="h-4 w-4 text-[#7cb342]" />
                  <span>{lang === 'es' ? 'Etiquetas' : 'Tags'}</span>
                </h3>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {allTags.map((tg) => {
                    const active = selectedTag === tg
                    return (
                      <button
                        key={tg}
                        type="button"
                        onClick={() => handleTagChange(tg)}
                        className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                          active
                            ? 'bg-[#1e3a2f] text-white dark:bg-[#7cb342] dark:text-[#0b110f]'
                            : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#7cb342] dark:border-slate-700 dark:bg-[#0d1613] dark:text-slate-300'
                        }`}
                      >
                        #{tg}
                      </button>
                    )
                  })}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}
