import { CLIENTS } from '../data/clients'

export default function ClientsCarousel({ t }) {
  const doubledClients = [...CLIENTS, ...CLIENTS]

  return (
    <section
      id="clientes"
      className="scroll-mt-20 border-b border-slate-200/80 bg-[#f8fafc] py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0e1613]"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#558b2f] dark:text-[#99c047]">
            {t.clients.eyebrow}
          </p>
          <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {t.clients.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {t.clients.subtitle}
          </p>
        </div>
      </div>

      {/* Continuous logo marquee with edge fades and dark-mode contrast safety */}
      <div className="fiumi-marquee-wrapper relative mt-10 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#f8fafc] to-transparent sm:w-28 dark:from-[#0e1613]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#f8fafc] to-transparent sm:w-28 dark:from-[#0e1613]" />

        <div className="fiumi-marquee-track items-center gap-5 py-2">
          {doubledClients.map((client, idx) => (
            <div
              key={`${client.name}-${idx}`}
              className="flex h-20 w-44 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white px-5 py-3 shadow-2xs transition-all hover:border-[#7cb342]/60 hover:shadow-sm dark:border-white/10 dark:bg-white/95"
              title={client.name}
            >
              <img
                src={client.logo}
                alt={client.name}
                decoding="async"
                className="max-h-11 max-w-full object-contain opacity-90 transition-opacity hover:opacity-100"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
