import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const portfolioItems = [
  {
    id: 'aether-fintech',
    title: 'Aether Cloud Product Film',
    category: 'SaaS',
    metric: '+72% qualified leads',
    proof: '6-week sprint  |  LinkedIn + YouTube  |  CAC down 28%',
    industry: 'SaaS',
    resultBadge: '$2.3M Pipeline Influenced',
    video: 'https://cdn.coverr.co/videos/coverr-working-on-laptop-1579/1080p.mp4',
    image: '/images/portfolio/aether-cloud.svg',
  },
  {
    id: 'nova-dtc',
    title: 'Nova Skin Launch Creatives',
    category: 'E-commerce',
    metric: '+49% revenue in 45 days',
    proof: '4-week launch  |  Meta + UGC  |  ROAS 3.8x',
    industry: 'E-commerce',
    resultBadge: '5.1M Qualified Views',
    video: 'https://cdn.coverr.co/videos/coverr-lady-doing-skincare-routine-1572/1080p.mp4',
    image: '/images/portfolio/nova-skin.svg',
  },
  {
    id: 'forge-industrial',
    title: 'Forge Industrial Brand Story',
    category: 'Brand Films',
    metric: '+38% deal velocity',
    proof: '5-week production  |  Web + Sales Deck  |  Better close rate',
    industry: 'B2B',
    resultBadge: '31% Faster Sales Cycles',
    video: 'https://cdn.coverr.co/videos/coverr-industrial-worker-5147/1080p.mp4',
    image: '/images/portfolio/forge-industrial.svg',
  },
  {
    id: 'pulse-health',
    title: 'Pulse Health Growth Explainer',
    category: 'Performance Ads',
    metric: '+61% trial signups',
    proof: '3-part sequence  |  Product + Lifecycle  |  CPL down 24%',
    industry: 'Healthcare',
    resultBadge: 'CPL Reduced by 24%',
    video: 'https://cdn.coverr.co/videos/coverr-hospital-team-discussing-5227/1080p.mp4',
    image: '/images/portfolio/pulse-health.svg',
  },
  {
    id: 'summit-aviation',
    title: 'Summit Aviation Trust Campaign',
    category: 'Brand Films',
    metric: '+33% inbound opportunities',
    proof: '7-week campaign  |  Social + Landing  |  SQL quality up',
    industry: 'Aviation',
    resultBadge: '11 Enterprise Deals Won',
    video: 'https://cdn.coverr.co/videos/coverr-airplane-landing-1571/1080p.mp4',
    image: '/images/portfolio/summit-aviation.svg',
  },
]

const categoryFilters = ['All', 'SaaS', 'E-commerce', 'Performance Ads', 'Brand Films']

const cardFade = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

const PremiumPortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredItems = useMemo(() => {
    const items = portfolioItems.filter(
      (item) =>
        activeCategory === 'All' ||
        item.category === activeCategory ||
        item.industry === activeCategory,
    )

    return items.length ? items : portfolioItems
  }, [activeCategory])

  const bentoItems = filteredItems.slice(0, 5)

  return (
    <section id="portfolio" className="relative py-14 md:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,rgba(255,90,60,.12),transparent_35%),radial-gradient(circle_at_85%_10%,rgba(124,58,237,.10),transparent_36%),linear-gradient(180deg,rgba(255,255,255,.5),rgba(247,248,252,.95))]" />

      <div className="mx-auto w-[min(1360px,94%)]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
          }}
          className="space-y-8"
        >
          <motion.div variants={cardFade} className="max-w-4xl space-y-4">
            <p className="inline-flex rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-orange-700">
              Portfolio
            </p>
            <h2 className="font-['Bricolage_Grotesque',sans-serif] text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] text-slate-900 sm:text-4xl md:text-5xl lg:text-6xl">
              Proven Systems. Measurable Results.
            </h2>
            <p className="text-base leading-8 text-slate-600 md:text-lg">
              We don&apos;t just create content; we build assets that drive growth for category leaders.
            </p>
          </motion.div>

          <motion.div variants={cardFade} className="z-20 w-full overflow-x-auto pb-1 md:sticky md:top-24 md:w-fit md:overflow-visible md:pb-0">
            <div className="flex w-max items-center gap-1.5 rounded-full border border-white/70 bg-white/84 p-1.5 shadow-[0_16px_44px_rgba(15,23,42,.08)] backdrop-blur-xl">
              {categoryFilters.map((filter) => {
                const isActive = activeCategory === filter
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveCategory(filter)}
                    className={`relative whitespace-nowrap rounded-full px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors sm:px-4 sm:text-xs md:text-sm ${
                      isActive ? 'text-orange-700' : 'text-slate-600 hover:text-slate-800'
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="portfolio-filter-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-orange-50 ring-1 ring-orange-200"
                        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                      />
                    ) : null}
                    {filter}
                  </button>
                )
              })}
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-8 lg:grid-cols-12 lg:gap-12"
            >
              {bentoItems.map((item, index) => (
                <PortfolioBentoCard
                  key={item.id}
                  item={item}
                  index={index}
                  className={getBentoClass(index)}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          <motion.div variants={cardFade} className="flex flex-col gap-5 rounded-[1.6rem] border border-slate-200 bg-white/86 p-6 shadow-[0_16px_46px_rgba(15,23,42,.08)] backdrop-blur md:flex-row md:items-center md:justify-between">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-slate-900">Trusted by growth teams from SaaS, DTC, healthcare, and enterprise B2B.</p>
              <div className="flex items-center gap-2">
                {['AN', 'KR', 'LM', 'TJ', 'RV'].map((name, index) => (
                  <span
                    key={name}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold text-white shadow-sm ${
                      ['bg-orange-500', 'bg-violet-500', 'bg-sky-500', 'bg-emerald-500', 'bg-rose-500'][index]
                    }`}
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <MagneticCta />
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                View Full Portfolio
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

const PortfolioBentoCard = ({ item, className, index }) => {
  const [isHovering, setIsHovering] = useState(false)
  const [cursor, setCursor] = useState({ x: 0, y: 0 })
  const videoRef = useRef(null)

  const handleEnter = () => {
    setIsHovering(true)
    if (videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }

  const handleLeave = () => {
    setIsHovering(false)
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    setCursor({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    })
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.46, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onMouseMove={handleMove}
      className={`group relative overflow-hidden rounded-3xl border border-white/50 bg-white/78 shadow-[0_30px_70px_rgba(15,23,42,.12)] backdrop-blur ${className}`}
    >
      <div className="relative h-full min-h-[240px] overflow-hidden sm:min-h-[290px] md:min-h-[320px] lg:min-h-[360px]">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
        />
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          src={item.video}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-350 ${isHovering ? 'opacity-100' : 'opacity-0 md:opacity-0'}`}
        />

        <div className="absolute right-4 top-4 rounded-full border border-white/50 bg-white/72 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-700 backdrop-blur">
          {item.resultBadge}
        </div>

        <motion.div
          animate={{
            x: cursor.x - 36,
            y: cursor.y - 36,
            opacity: isHovering ? 1 : 0,
            scale: isHovering ? 1 : 0.85,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 30, mass: 0.2 }}
          className="pointer-events-none absolute z-20 hidden h-[72px] w-[72px] items-center justify-center rounded-full border border-white/50 bg-white/70 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-900 shadow-xl backdrop-blur md:flex"
        >
          Play
        </motion.div>

        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            isHovering ? 'opacity-100' : 'opacity-100 md:opacity-0'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-slate-900/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 rounded-t-3xl border-t border-white/20 bg-white/14 p-4 backdrop-blur-xl sm:p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-orange-200">{item.category}</p>
            <h3 className="mt-2 text-base font-semibold leading-tight text-white sm:text-lg md:text-xl">{item.title}</h3>
            <p className="mt-2 text-sm font-semibold text-orange-200">{item.metric}</p>
            <p className="mt-1 text-xs leading-5 text-slate-100/90">{item.industry}  |  {item.proof}</p>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 rounded-3xl border border-white/10" />
      </div>
    </motion.article>
  )
}

const MagneticCta = () => {
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left - rect.width / 2) * 0.16
    const y = (event.clientY - rect.top - rect.height / 2) * 0.18
    setOffset({ x, y })
  }

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 })
  }

  return (
    <motion.button
      type="button"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 220, damping: 18, mass: 0.4 }}
      className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-red-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(255,90,60,.33)]"
    >
      Get Info & Pricing
      <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
    </motion.button>
  )
}

const getBentoClass = (index) => {
  const map = [
    'col-span-1 md:col-span-2 lg:col-span-8 lg:row-span-2',
    'col-span-1 md:col-span-1 lg:col-span-4 lg:row-span-1',
    'col-span-1 md:col-span-1 lg:col-span-4 lg:row-span-1',
    'col-span-1 md:col-span-1 lg:col-span-4 lg:row-span-1',
    'col-span-1 md:col-span-2 lg:col-span-8 lg:row-span-1',
  ]

  return map[index] || 'col-span-1 md:col-span-1 lg:col-span-4'
}

export default PremiumPortfolioSection
