import { motion } from 'framer-motion'

const trustTickerItems = [
  'Trusted by 3,500+ Brands',
  'Featured in Forbes',
  'Meta Ads Performance Specialists',
  '10+ Years Scaling Video ROI',
  'DTC and SaaS Growth Partner',
]

const valuePoints = [
  'Turn cold traffic into paying customers with conversion lifts up to 80%',
  'Build repeatable video funnels that can raise campaign revenue by 49%',
  'Go live in 5 days with strategy, scripting, production, and deployment handled',
  'Launch with confidence backed by our 100% money-back performance promise',
]

const parentVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.12,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.62,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

const imageVariants = {
  hidden: { opacity: 0, y: 28, rotateX: 8, rotateY: -10 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    rotateY: 0,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.48,
    },
  },
}

const EliteHero = () => {
  return (
    <section id="home" className="relative isolate overflow-hidden py-20 md:py-28">
      <div className="hero-mesh pointer-events-none absolute inset-0 -z-20" />
      <div className="hero-grain pointer-events-none absolute inset-0 -z-10 opacity-40" />

      <div className="pointer-events-none absolute -left-28 top-28 h-72 w-72 rounded-full bg-orange-300/30 blur-3xl" />
      <div className="pointer-events-none absolute left-1/3 top-8 h-72 w-72 rounded-full bg-cyan-200/25 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-44 h-80 w-80 rounded-full bg-violet-300/28 blur-3xl" />

      <div className="mx-auto w-[min(1240px,92%)]">
        <div className="mb-7 overflow-hidden rounded-full border border-slate-200/80 bg-white/70 py-2 backdrop-blur-md md:mb-8 md:py-2.5">
          <div className="hero-ticker flex min-w-max items-center gap-6 whitespace-nowrap text-xs font-medium uppercase tracking-[0.18em] text-slate-600">
            {[...trustTickerItems, ...trustTickerItems].map((item, index) => (
              <span key={`${item}-${index}`} className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-400/90" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-12 items-center gap-y-14 lg:gap-x-10 xl:gap-x-14">
          <motion.div
            className="col-span-12 lg:col-span-7"
            variants={parentVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="space-y-9">
              <motion.h1
                variants={itemVariants}
                className="max-w-3xl font-['Bricolage_Grotesque',sans-serif] text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-slate-900 sm:text-5xl md:text-6xl xl:text-[5.5rem]"
              >
                We Do Not Make Videos,
                <span className="mt-2 block text-slate-900">
                  We Engineer <span className="text-orange-500">Revenue Machines</span>
                </span>
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="max-w-2xl text-pretty text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 md:text-xl md:leading-9"
              >
                Conversion-first video systems for growth-stage brands that need more pipeline, more sales velocity, and measurable ROI.
              </motion.p>

              <motion.div variants={itemVariants} className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {valuePoints.map((point) => (
                  <div
                    key={point}
                    className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/78 p-4 text-sm leading-relaxed text-slate-700 shadow-[0_12px_28px_rgba(15,23,42,.08)] backdrop-blur-lg"
                  >
                    <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-300/90 to-transparent opacity-80 transition-all duration-500 group-hover:via-cyan-300" />
                    {point}
                  </div>
                ))}
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-3">
                <p className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-orange-700">
                  Limited: 2 Spots Left This Week
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    className="hero-cta-shine group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-orange-500 to-red-500 px-6 py-3.5 text-sm font-semibold tracking-[0.05em] text-white shadow-[0_16px_40px_rgba(255,90,60,.35)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_24px_60px_rgba(255,90,60,.42)] sm:px-8 sm:py-4"
                  >
                    Get Your Free Growth Strategy Call
                    <span className="transition-transform duration-300 group-hover:translate-x-1">-&gt;</span>
                  </button>

                  <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-6 py-3.5 text-sm font-semibold tracking-[0.05em] text-slate-700 backdrop-blur-lg transition-all duration-300 hover:border-cyan-300/45 hover:bg-white sm:px-7 sm:py-4"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-violet-100 text-[11px] text-violet-700">Play</span>
                    See How It Works
                  </button>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white/82 px-4 py-3 backdrop-blur-md">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex -space-x-2">
                      {['AM', 'KT', 'RA', 'NV', 'LS'].map((item, index) => (
                        <span
                          key={item}
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold text-white ${
                            ['bg-orange-500', 'bg-violet-500', 'bg-cyan-500', 'bg-blue-500', 'bg-pink-500'][index]
                          }`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-800">4.9/5 average client satisfaction</p>
                      <p className="text-xs text-slate-500">3,500+ brands already scaling with us</p>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-500">No commitment. No pressure. Strategy call only.</p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            className="col-span-12 lg:col-span-5"
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            whileHover={{ y: -6, rotateY: -2 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <div className="hero-device relative mx-auto w-full max-w-[560px] rounded-[1.6rem] border border-white/70 bg-white/76 p-2.5 shadow-[0_30px_80px_rgba(15,23,42,.12)] backdrop-blur-xl sm:rounded-[2rem] sm:p-3">
              <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-orange-200/35 blur-3xl" />
              <div className="absolute -bottom-10 -right-8 h-44 w-44 rounded-full bg-violet-200/35 blur-3xl" />

              <div className="relative overflow-hidden rounded-[1.45rem] border border-slate-200 bg-gradient-to-b from-slate-100 via-white to-slate-50">
                <div className="flex items-center gap-1.5 border-b border-slate-200 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                  <span className="ml-3 text-[10px] uppercase tracking-[0.18em] text-slate-500">Revenue Creative Dashboard</span>
                </div>

                <div className="relative">
                  <div className="aspect-[16/10] bg-[linear-gradient(122deg,rgba(255,90,60,.18),rgba(56,189,248,.18),rgba(168,85,247,.18)),url('https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center" />
                  <button
                    type="button"
                    className="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-white/90 bg-white/90 px-5 py-2 text-xs font-semibold tracking-wide text-slate-900 shadow-xl backdrop-blur"
                  >
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[9px] text-white">▶</span>
                    Play Case Reel
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2.5 p-4 text-center">
                  <div className="rounded-lg border border-slate-200 bg-white/80 px-2 py-2.5 text-xs text-slate-600">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">CTR</p>
                    <p className="mt-1 font-semibold text-slate-800">+46%</p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white/80 px-2 py-2.5 text-xs text-slate-600">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">Leads</p>
                    <p className="mt-1 font-semibold text-slate-800">+80%</p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white/80 px-2 py-2.5 text-xs text-slate-600">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">Revenue</p>
                    <p className="mt-1 font-semibold text-slate-800">+49%</p>
                  </div>
                </div>
              </div>

              <div className="float-soft absolute -left-2 top-8 rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-[11px] font-semibold text-slate-700 shadow-lg backdrop-blur sm:-left-5 sm:top-12 sm:px-4 sm:py-3 sm:text-xs">
                +72% conversions in 30 days
              </div>
              <div className="float-soft-delayed absolute -bottom-3 right-3 rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-[11px] font-semibold text-slate-700 shadow-lg backdrop-blur sm:-bottom-4 sm:right-6 sm:px-4 sm:py-3 sm:text-xs">
                Best ROI we have seen
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default EliteHero
