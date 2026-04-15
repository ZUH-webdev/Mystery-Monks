import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import EliteHero from './components/EliteHero'
import PremiumPortfolioSection from './components/PremiumPortfolioSection'
import ProjectDiscoveryModal from './components/ProjectDiscoveryModal'
import RevenueStrategySection from './components/RevenueStrategySection'

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'services', label: 'Services' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'about', label: 'About' },
  { id: 'testimonials', label: 'Testimonials' },
]

const scrollToSection = (id) => {
  const target = document.getElementById(id)
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const App = () => {
  const [activeSection, setActiveSection] = useState('home')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isDiscoveryOpen, setIsDiscoveryOpen] = useState(false)
  const [discoveryStep, setDiscoveryStep] = useState(1)
  const [selectedGoal, setSelectedGoal] = useState('')
  const { scrollY } = useScroll()
  const navScale = useTransform(scrollY, [0, 220], [1, 0.975])
  const navOpacity = useTransform(scrollY, [0, 220], [1, 0.9])
  const navY = useTransform(scrollY, [0, 220], [0, -5])
  const navPaddingY = useTransform(scrollY, [0, 220], [12, 8])

  const currentYear = useMemo(() => new Date().getFullYear(), [])

  useEffect(() => {
    const onScroll = () => {
      const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean)

      for (const section of sections) {
        const rect = section.getBoundingClientRect()
        if (rect.top <= 140 && rect.bottom >= 140) {
          setActiveSection(section.id)
          break
        }
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen || isDiscoveryOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen, isDiscoveryOpen])

  const openDiscovery = () => {
    setDiscoveryStep(1)
    setIsDiscoveryOpen(true)
  }

  const closeDiscovery = () => {
    setIsDiscoveryOpen(false)
  }

  return (
    <div className="relative min-h-screen bg-[radial-gradient(circle_at_20%_10%,rgba(126,34,206,.08),transparent_42%),radial-gradient(circle_at_85%_15%,rgba(255,90,60,.11),transparent_45%),linear-gradient(180deg,#fbfbfe_0%,#f6f7fc_48%,#f5f6fb_100%)] text-slate-900">
      <div className="pointer-events-none absolute left-10 top-28 h-56 w-56 rounded-full bg-orange-300/25 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-72 h-80 w-80 rounded-full bg-violet-300/25 blur-3xl" />

      <motion.header
        initial={{ y: -42, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 100, damping: 16 }}
        className="fixed inset-x-0 top-3 z-50 sm:top-4 md:top-6"
      >
        <motion.div
          style={{ scale: navScale, opacity: navOpacity, y: navY, paddingTop: navPaddingY, paddingBottom: navPaddingY }}
          className="premium-nav-shell mx-auto flex w-[min(1240px,90%)] items-center justify-between rounded-[1.35rem] border border-white/75 bg-white/72 px-3.5 shadow-[0_20px_50px_rgba(15,23,42,0.14)] backdrop-blur-md sm:w-[min(1240px,94%)] sm:px-4 md:rounded-[1.6rem] lg:px-5"
        >
          <button
            type="button"
            className="group inline-flex items-center gap-3.5"
            onClick={() => scrollToSection('home')}
          >
            <span className="nav-logo-pulse inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-500 text-sm font-bold text-white shadow-[0_10px_24px_rgba(255,90,60,.45)] transition-transform duration-300 group-hover:scale-105">
              M
            </span>
            <span className="text-base font-semibold tracking-tight text-slate-800 transition-colors group-hover:text-orange-600 sm:text-lg">
              MysteryMonks
            </span>
            <span className="hidden h-5 w-px bg-slate-300 md:inline-block" />
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.2em] text-slate-500 md:inline-block">Creative Studio</span>
          </button>

          <nav className="hidden items-center gap-1 rounded-full border border-slate-200/90 bg-white/75 p-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className={`relative z-10 rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${
                  activeSection === link.id ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {activeSection === link.id ? (
                  <motion.span
                    layoutId="active-nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-slate-900/8"
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  />
                ) : null}
                {link.label}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white/85 px-3.5 py-2 text-[11px] font-semibold tracking-wide text-slate-700 xl:flex">
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-orange-100 text-orange-600">*</span>
              Trusted by 3,500+ Brands
            </div>
            <button
              type="button"
              className="nav-cta-shimmer group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-orange-500 to-red-500 px-5 py-2.5 text-sm font-semibold tracking-wide text-white shadow-[0_12px_28px_rgba(255,90,60,.36)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_20px_42px_rgba(255,90,60,.46)]"
              onClick={openDiscovery}
            >
              Get Info & Pricing
              <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">✦</span>
            </button>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/85 text-slate-700 shadow-sm lg:hidden"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-5 bg-current transition-all ${isMobileMenuOpen ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`block h-0.5 w-5 bg-current transition-all ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 w-5 bg-current transition-all ${isMobileMenuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
            </div>
          </button>
        </motion.div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#f5f7ff]/92 backdrop-blur-2xl lg:hidden"
          >
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 100, damping: 16 }}
              className="mx-auto flex h-full w-[min(840px,92%)] flex-col pt-9"
            >
              <div className="mb-10 flex items-center justify-between">
                <div>
                  <p className="text-lg font-semibold text-slate-900">Navigation</p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Creative Studio</p>
                </div>
                <button
                  type="button"
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-slate-700"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Close
                </button>
              </div>

              <motion.div
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.08 } },
                }}
                className="space-y-2"
              >
                {NAV_LINKS.map((link) => (
                  <motion.button
                    key={link.id}
                    variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    type="button"
                    onClick={() => {
                      scrollToSection(link.id)
                      setIsMobileMenuOpen(false)
                    }}
                    className={`flex w-full items-center justify-between rounded-2xl border px-5 py-4 text-left text-lg font-medium transition-colors ${
                      activeSection === link.id
                        ? 'border-orange-300/60 bg-orange-50 text-orange-700'
                        : 'border-slate-200 bg-white/80 text-slate-800'
                    }`}
                  >
                    {link.label}
                    <span className="text-slate-500">-&gt;</span>
                  </motion.button>
                ))}
              </motion.div>

              <div className="mt-auto pb-10">
                <div className="rounded-2xl border border-slate-200 bg-white/82 p-4 text-slate-700 backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Creative Studio</p>
                  <p className="mt-2 text-sm text-slate-700">Trusted by 3,500+ brands for conversion-first video systems.</p>
                </div>
                <button
                  type="button"
                  className="nav-cta-shimmer mt-4 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-orange-500 to-red-500 px-5 py-3 text-sm font-semibold tracking-wide text-white shadow-[0_14px_32px_rgba(255,90,60,.4)]"
                  onClick={() => {
                    setIsMobileMenuOpen(false)
                    openDiscovery()
                  }}
                >
                  Get Info & Pricing
                  <span>✦</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <main>
        <EliteHero />

        <PremiumPortfolioSection />

        <section id="services" className="mx-auto w-[min(1140px,92%)] py-10 md:py-14">
          <div className="grid gap-4 sm:grid-cols-3">
            {['Performance Ads', 'Product Explainers', 'Founder Stories'].map((item) => (
              <article key={item} className="rounded-2xl border border-white/70 bg-white/72 p-6 shadow-sm">
                <h3 className="font-semibold text-slate-900">{item}</h3>
                <p className="mt-2 text-sm text-slate-600">Built to improve trust, shorten decision time, and increase conversion velocity.</p>
              </article>
            ))}
          </div>
        </section>

        <section id="case-studies" className="mx-auto w-[min(1140px,92%)] py-14 md:py-20">
          <div className="rounded-3xl border border-violet-100 bg-violet-50/60 p-8">
            <h2 className="font-['Poppins',sans-serif] text-3xl font-semibold text-slate-900">Case Studies</h2>
            <p className="mt-3 max-w-2xl text-slate-700">See how paid campaigns and landing pages performed after upgrading video creative strategy.</p>
          </div>
        </section>

        <section id="about" className="mx-auto w-[min(1140px,92%)] py-10 md:py-14">
          <div className="rounded-3xl border border-white/60 bg-white/70 p-8">
            <h2 className="font-['Poppins',sans-serif] text-3xl font-semibold text-slate-900">About</h2>
            <p className="mt-3 max-w-2xl text-slate-600">A senior production team with 10+ years of cross-industry storytelling and direct-response execution.</p>
          </div>
        </section>

        <section id="testimonials" className="mx-auto w-[min(1140px,92%)] pb-24 pt-14 md:pb-28 md:pt-20">
          <div className="rounded-3xl border border-white/60 bg-white/70 p-8 shadow-[0_18px_44px_rgba(15,23,42,.08)]">
            <h2 className="font-['Poppins',sans-serif] text-3xl font-semibold text-slate-900">Testimonials</h2>
            <p className="mt-3 max-w-2xl text-slate-600">"The most consistent video ROI partner we have worked with."</p>
            <p className="mt-2 text-sm text-slate-500">Growth Lead, DTC Brand</p>
          </div>
        </section>

        <RevenueStrategySection />
      </main>

      <div className="fixed inset-x-4 bottom-4 z-40 md:hidden">
        <button
          type="button"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-red-500 px-5 py-3.5 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(255,90,60,.38)]"
          onClick={openDiscovery}
        >
          Get Info & Pricing
          <span>-&gt;</span>
        </button>
      </div>

      <ProjectDiscoveryModal
        isOpen={isDiscoveryOpen}
        onClose={closeDiscovery}
        activeStep={discoveryStep}
        setActiveStep={setDiscoveryStep}
        selectedGoal={selectedGoal}
        setSelectedGoal={setSelectedGoal}
      />

      <footer className="border-t border-white/70 bg-white/50 py-6 text-center text-xs text-slate-500">
        Copyright {currentYear} MysteryMonks. Conversion-first video production.
      </footer>
    </div>
  )
}

export default App
