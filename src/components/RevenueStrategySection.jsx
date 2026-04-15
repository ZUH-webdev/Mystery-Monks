const checklistItems = [
  'Ironclad payment protection',
  'Dedicated senior strategist assigned',
  'Replied to within 15 minutes',
  'Conversion-first creative roadmap',
]

const RevenueStrategySection = () => {
  return (
    <section id="contact" className="relative mx-auto w-[min(1240px,92%)] py-14 md:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,rgba(255,90,60,.12),transparent_28%),radial-gradient(circle_at_85%_12%,rgba(124,58,237,.12),transparent_30%),linear-gradient(180deg,rgba(255,255,255,.7),rgba(245,247,255,.94))]" />
      <div className="paper-noise pointer-events-none absolute inset-0 -z-10 opacity-35 mix-blend-multiply" />

      <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-10">
        <div className="space-y-8 rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-[0_24px_70px_rgba(15,23,42,.09)] backdrop-blur-xl sm:p-7 md:p-10">
          <div className="inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-orange-700">
            Revenue Strategy
          </div>

          <div className="space-y-4">
            <h2 className="max-w-2xl font-['Bricolage_Grotesque',sans-serif] text-3xl font-extrabold leading-[1.04] tracking-[-0.03em] text-slate-900 sm:text-4xl md:text-5xl">
              Let&apos;s Build Your Next Revenue Machine.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
              A quiet, executive consultation flow for growth-stage teams who want a clear offer, a cleaner roadmap, and a partner who can move quickly.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {checklistItems.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white/80 p-4">
                <MinimalCheckIcon />
                <span className="text-sm font-medium text-slate-700">{item}</span>
              </div>
            ))}
          </div>

          <div className="rounded-[1.4rem] border border-slate-200/90 bg-white/85 p-5 shadow-[0_14px_36px_rgba(15,23,42,.08)] backdrop-blur-md">
            <div className="mb-4 flex items-center gap-4">
              <div className="h-14 w-14 overflow-hidden rounded-2xl bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=220&q=80"
                  alt="Client headshot"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Maya Chopra</p>
                <p className="text-xs text-slate-500">Founder, Scale Studio</p>
              </div>
              <span className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-sky-600 shadow-sm">in</span>
            </div>
            <p className="text-sm leading-7 text-slate-600">
              “They made the process feel precise and premium. We had a clear plan, a strong message, and a faster path to launch than we expected.”
            </p>
          </div>
        </div>

        <div className="relative rounded-[2rem] border border-white/70 bg-white/85 p-4 shadow-[0_28px_80px_rgba(15,23,42,.16)] backdrop-blur-xl md:p-5">
          <div className="pointer-events-none absolute inset-0 rounded-[2rem] border border-white/40 opacity-60" />
          <div className="pointer-events-none absolute inset-[1px] rounded-[1.95rem] border border-transparent bg-[linear-gradient(135deg,rgba(255,90,60,.0),rgba(255,90,60,.18),rgba(255,255,255,.05),rgba(124,58,237,.14),rgba(255,90,60,.0))] opacity-70 [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude]" />

          <div className="relative overflow-hidden rounded-[1.7rem] border border-slate-200 bg-white p-5 sm:p-6">
            <div className="mb-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">High-Trust Form</p>
                <p className="mt-1 text-sm text-slate-600">Share the basics. We will prepare the right next step.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-semibold text-emerald-700 sm:text-xs">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                Our team is currently online. Average response: 8 minutes.
              </div>
            </div>

            <form className="space-y-4">
              <FloatingLabelField label="Full name" type="text" />
              <FloatingLabelField label="Email address" type="email" />
              <FloatingLabelField label="Phone number" type="tel" />
              <FloatingTextArea label="What are you looking to build?" />

              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>Project tier</span>
                  <span className="font-semibold text-slate-900">Scale</span>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {['Growth', 'Scale', 'Dominance'].map((tier) => (
                    <button key={tier} type="button" className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition-all hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700">
                      {tier}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="border-beam liquid-button group relative mt-2 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-orange-500 via-orange-400 to-red-500 px-6 py-4 text-sm font-semibold text-white shadow-[0_18px_50px_rgba(255,90,60,.28)] transition-transform hover:scale-[1.01]"
              >
                Start My Transformation
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>

              <p className="text-center text-xs text-slate-500">No commitment. No pressure. We&apos;ll guide the next step.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

const MinimalCheckIcon = () => (
  <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6L9 17l-5-5" />
  </svg>
)

const FloatingLabelField = ({ label, type }) => {
  return (
    <label className="group relative block">
      <input
        type={type}
        placeholder=" "
        className="peer h-14 w-full rounded-[1.15rem] border border-slate-200 bg-white px-4 pt-5 text-[16px] text-slate-900 outline-none transition-all placeholder-transparent focus:border-orange-300 focus:shadow-[0_0_0_4px_rgba(255,90,60,.08)]"
      />
      <span className="pointer-events-none absolute left-4 top-4 text-sm text-slate-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-orange-600">
        {label}
      </span>
    </label>
  )
}

const FloatingTextArea = ({ label }) => {
  return (
    <label className="group relative block">
      <textarea
        rows={4}
        placeholder=" "
        className="peer min-h-[120px] w-full rounded-[1.15rem] border border-slate-200 bg-white px-4 pt-5 text-[16px] text-slate-900 outline-none transition-all placeholder-transparent focus:border-orange-300 focus:shadow-[0_0_0_4px_rgba(255,90,60,.08)]"
      />
      <span className="pointer-events-none absolute left-4 top-4 text-sm text-slate-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-orange-600">
        {label}
      </span>
    </label>
  )
}

export default RevenueStrategySection
