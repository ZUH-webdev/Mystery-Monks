import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const goals = [
  {
    id: 'brand-video',
    title: 'Brand Video',
    description: 'Position your brand with a cinematic story that builds trust quickly.',
  },
  {
    id: 'performance-ads',
    title: 'Performance Ads',
    description: 'Creative built for clicks, conversions, and measurable ROI.',
  },
  {
    id: 'saas-demo',
    title: 'SaaS Demo',
    description: 'Turn complex products into sharp demos that drive qualified leads.',
  },
]

const stepVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
  exit: { opacity: 0, y: -12, transition: { duration: 0.25 } },
}

const ProjectDiscoveryModal = ({ isOpen, onClose, activeStep, setActiveStep, selectedGoal, setSelectedGoal }) => {
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      window.addEventListener('keydown', handleEscape)
    }

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  const handleSelectGoal = (goalId) => {
    setSelectedGoal(goalId)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onClose()
    setActiveStep(1)
    setSelectedGoal('')

    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto px-4 py-4 sm:py-6"
        >
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/55 backdrop-blur-xl"
            onClick={onClose}
            aria-label="Close modal"
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 130, damping: 18 }}
            role="dialog"
            aria-modal="true"
            className="relative z-10 my-2 w-full max-w-4xl overflow-hidden rounded-[1.5rem] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,.98),rgba(245,247,255,.96))] shadow-[0_30px_100px_rgba(15,23,42,0.22)] sm:my-4 sm:rounded-[2rem]"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,90,60,.12),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(124,58,237,.12),transparent_32%),radial-gradient(circle_at_50%_90%,rgba(59,130,246,.08),transparent_28%)]" />
            <div className="modal-noise pointer-events-none absolute inset-0 opacity-25 mix-blend-multiply" />

            <div className="relative z-10 border-b border-slate-200 px-5 py-4 sm:px-6">
              <div className="mb-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-orange-600/90">Elite Concierge</p>
                  <h2 className="mt-1 text-xl font-semibold text-slate-900 sm:text-2xl">Project Discovery</h2>
                </div>

                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-semibold text-emerald-700 shadow-sm">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                  Replied in &lt; 15 mins
                </div>
              </div>

              <div className="h-1 overflow-hidden rounded-full bg-slate-200">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-orange-400 via-orange-500 to-red-500"
                  initial={false}
                  animate={{ width: activeStep === 1 ? '48%' : '100%' }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                />
              </div>
            </div>

            <div className="relative z-10 grid max-h-[82vh] gap-0 overflow-y-auto lg:max-h-[86vh] lg:grid-cols-[1.08fr_.92fr]">
              <div className="p-4 sm:p-6 lg:p-7">
                <AnimatePresence mode="wait">
                  {activeStep === 1 ? (
                    <motion.div key="step-1" variants={stepVariants} initial="hidden" animate="visible" exit="exit" className="space-y-5">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Step 01</p>
                        <h3 className="mt-2 text-2xl font-semibold text-slate-900">What&apos;s your primary goal?</h3>
                        <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">Choose the outcome you want most. We&apos;ll tailor the strategy, scope, and next steps around that objective.</p>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                        {goals.map((goal) => {
                          const isSelected = selectedGoal === goal.id
                          return (
                            <button
                              key={goal.id}
                              type="button"
                              onClick={() => handleSelectGoal(goal.id)}
                              aria-pressed={isSelected}
                              className={`group cursor-pointer rounded-[1.25rem] border px-4 py-4 text-left transition-all duration-300 ${
                                isSelected
                                  ? 'border-orange-300 bg-orange-50 shadow-[0_14px_40px_rgba(255,90,60,.10)] ring-1 ring-orange-200'
                                  : 'border-slate-200 bg-white hover:border-orange-200 hover:bg-orange-50/60'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 text-sm font-semibold text-white shadow-lg">
                                    {goal.title[0]}
                                  </div>
                                  <h4 className="text-sm font-semibold text-slate-900">{goal.title}</h4>
                                </div>
                                <span className={`mt-1 h-2.5 w-2.5 rounded-full ${isSelected ? 'bg-orange-400 shadow-[0_0_14px_rgba(251,146,60,.9)]' : 'bg-slate-300'}`} />
                              </div>
                              <p className="mt-3 text-xs leading-5 text-slate-500">{goal.description}</p>
                              <p className={`mt-3 text-[10px] font-semibold uppercase tracking-[0.18em] ${isSelected ? 'text-orange-600' : 'text-transparent'}`}>
                                Selected
                              </p>
                            </button>
                          )
                        })}
                      </div>

                      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-500 sm:flex-row sm:items-center">
                        <span>Choose one to continue.</span>
                        <button
                          type="button"
                          className="rounded-full bg-slate-900 px-4 py-2 font-semibold text-white transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-45"
                          onClick={() => setActiveStep(2)}
                          disabled={!selectedGoal}
                        >
                          Continue
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form key="step-2" variants={stepVariants} initial="hidden" animate="visible" exit="exit" className="space-y-5" onSubmit={handleSubmit}>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Step 02</p>
                        <h3 className="mt-2 text-2xl font-semibold text-slate-900">Tell us where to reach you.</h3>
                        <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">No pressure. No hard sell. Just enough detail to prepare the right strategy before we reply.</p>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <FloatingField label="Full name" type="text" />
                        <FloatingField label="Email address" type="email" />
                        <FloatingField label="Phone number" type="tel" />
                        <FloatingSelect label="Budget tier" />
                      </div>

                      <FloatingField label="Tell us about your project" type="text" as="textarea" />

                      <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3">
                        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />
                        <p className="text-xs text-emerald-700">No commitment. No pressure. Replies typically land within 15 minutes.</p>
                      </div>

                      <div className="flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:items-center">
                        <button
                          type="submit"
                          className="liquid-button group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-orange-500 via-orange-400 to-red-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(255,90,60,.26)] transition-transform hover:scale-[1.02]"
                        >
                          Claim My Strategy
                          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveStep(1)}
                          className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                        >
                          Back
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              <div className="border-t border-slate-200 bg-white/[0.55] p-4 sm:p-6 lg:border-l lg:border-t-0 lg:p-7">
                <div className="rounded-[1.4rem] border border-slate-200 bg-white p-5 shadow-[0_16px_50px_rgba(15,23,42,.10)]">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="h-12 w-12 overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 shadow-sm">
                      <img
                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
                        alt="Client portrait"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Aman Verma</p>
                      <p className="text-xs text-slate-500">Head of Growth, DTC Brand</p>
                    </div>
                    <span className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-sky-600 shadow-sm">in</span>
                  </div>

                  <p className="text-sm leading-7 text-slate-600">“The strategy call was the fastest we&apos;ve ever seen. They turned a vague brief into a clear roadmap and improved our ad conversion quality within weeks.”</p>
                </div>

                <div className="mt-5 rounded-[1.4rem] border border-slate-200 bg-white p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">What happens next</p>
                  <div className="mt-3 space-y-3 text-sm text-slate-600">
                    <p>1. We review your goals.</p>
                    <p>2. We recommend the right offer structure.</p>
                    <p>3. We send the cleanest next step.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

const FloatingField = ({ label, type, as = 'input' }) => {
  return (
    <label className="group relative block">
      {as === 'textarea' ? (
        <textarea
          rows={4}
          className="peer h-full min-h-[112px] w-full rounded-[1.25rem] border border-slate-200 bg-white px-4 pb-3 pt-6 text-[16px] text-slate-900 outline-none transition-all placeholder-transparent focus:border-orange-300 focus:shadow-[0_0_0_4px_rgba(255,90,60,.08)]"
          placeholder={label}
        />
      ) : (
        <input
          type={type}
          className="peer h-14 w-full rounded-[1.25rem] border border-slate-200 bg-white px-4 pt-5 text-[16px] text-slate-900 outline-none transition-all placeholder-transparent focus:border-orange-300 focus:shadow-[0_0_0_4px_rgba(255,90,60,.08)]"
          placeholder={label}
        />
      )}
      <span className="pointer-events-none absolute left-4 top-4 text-xs text-slate-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-slate-500 peer-focus:top-2 peer-focus:text-xs peer-focus:text-orange-600">{label}</span>
    </label>
  )
}

const FloatingSelect = ({ label }) => {
  return (
    <label className="group relative block">
      <select className="peer h-14 w-full rounded-[1.25rem] border border-slate-200 bg-white px-4 pt-5 text-[16px] text-slate-900 outline-none transition-all focus:border-orange-300 focus:shadow-[0_0_0_4px_rgba(255,90,60,.08)]">
        <option value="" className="text-slate-900">Choose a tier</option>
        <option className="text-slate-900">Growth</option>
        <option className="text-slate-900">Scale</option>
        <option className="text-slate-900">Dominance</option>
      </select>
      <span className="pointer-events-none absolute left-4 top-2 text-xs text-orange-600">{label}</span>
    </label>
  )
}

export default ProjectDiscoveryModal
