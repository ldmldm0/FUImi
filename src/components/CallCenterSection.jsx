import {
  Headphones,
  CalendarHeart,
  DatabaseZap,
  ClipboardCheck,
  Filter,
  CalendarCheck,
  BriefcaseBusiness,
  TrendingUp,
  ArrowUpRight,
} from 'lucide-react'
import { CALL_CENTER_SERVICES } from '../data/callCenterServices'

const ICON_MAP = {
  headphones: Headphones,
  'calendar-heart': CalendarHeart,
  'database-zap': DatabaseZap,
  'clipboard-check': ClipboardCheck,
  filter: Filter,
  'calendar-check': CalendarCheck,
  'briefcase-business': BriefcaseBusiness,
  'trending-up': TrendingUp,
}

export default function CallCenterSection({
  lang,
  t,
  onSelectCallCenterService,
  isSubpage = false,
  onNavigate,
}) {
  const sectionBgClass = isSubpage
    ? 'bg-white dark:bg-[#0b110f]'
    : 'bg-[#f8fafc] dark:bg-[#0e1613]'
  const cardBgClass = isSubpage
    ? 'bg-[#f8fafc] hover:bg-white dark:bg-[#121c18] dark:hover:bg-[#16231e]'
    : 'bg-white hover:bg-white dark:bg-[#131e1a] dark:hover:bg-[#172520]'

  return (
    <section
      id="call-center"
      data-proactive-section="Servicios de Call Center"
      className={`scroll-mt-20 border-b border-slate-200/80 py-18 sm:py-22 dark:border-slate-800/80 ${sectionBgClass}`}
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
              {t.callCenter.eyebrow}
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-[2.15rem] dark:text-white">
              {t.callCenter.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.callCenter.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.callCenter.clickHint}
            </p>
            {!isSubpage && onNavigate && (
              <button
                type="button"
                id="home-callcenter-full-btn"
                onClick={() => onNavigate('/call-center')}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1e3a2f] hover:text-[#1e3a2f] dark:border-slate-700 dark:bg-[#131e1a] dark:text-slate-100 dark:hover:border-[#99c047] dark:hover:text-[#99c047]"
              >
                <span>{t.services.viewFullDetail}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 8 Clickable Call Center Cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CALL_CENTER_SERVICES.map((item) => {
            const Icon = ICON_MAP[item.icon] || Headphones
            return (
              <button
                key={item.id}
                id={`callcenter-card-${item.id}`}
                type="button"
                onClick={() => onSelectCallCenterService(item)}
                className={`group flex h-full cursor-pointer flex-col justify-between rounded-xl border border-slate-200/90 p-5 text-left shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#7cb342]/75 hover:shadow-md focus:ring-2 focus:ring-[#7cb342]/40 focus:outline-none dark:border-slate-800 dark:hover:border-[#99c047]/70 ${cardBgClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#1e3a2f]/8 text-[#1e3a2f] transition-colors group-hover:bg-[#1e3a2f] group-hover:text-white dark:bg-[#7cb342]/15 dark:text-[#99c047] dark:group-hover:bg-[#7cb342] dark:group-hover:text-[#0b110f]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-slate-500 dark:border-slate-700/80 dark:bg-[#0d1613] dark:text-slate-400">
                      {item.direction[lang]}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-[15.5px] font-bold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-[#1e3a2f] dark:text-white dark:group-hover:text-[#99c047]">
                    {item.title[lang]}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.shortDesc[lang]}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 text-xs font-semibold text-[#1e3a2f] dark:border-slate-800 dark:text-[#99c047]">
                  <span>{t.callCenter.viewDetail}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
