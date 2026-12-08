import Title from './Title'
import { processSteps } from '../data/voyagerData'
import { useReveal } from '../hooks/useReveal'

function ProcessAndEthos() {
  const [gridRef, gridVisible] = useReveal()
  const [ethosRef, ethosVisible] = useReveal()

  return (
    <section
      id="process"
      className="py-20 sm:py-28 px-5 sm:px-10 lg:px-16 max-w-7xl mx-auto"
    >
      <Title
        eyebrow="How we work"
        title="No hand-off, no disappearing act"
        desc="The people who scope your project are the same engineers and designers who build it, launch it and look after it for years."
      />

      <div
        ref={gridRef}
        className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
      >
        {processSteps.map((item, index) => (
          <div
            key={item.step}
            style={{ transitionDelay: gridVisible ? `${index * 80}ms` : '0ms' }}
            className={`reveal ${
              gridVisible ? 'reveal-visible' : ''
            } group rounded-2xl border border-[#0b0b0b]/12 dark:border-[#eceae3]/12 bg-[#f4f4f1] dark:bg-[#0b0d18] p-6 hover:border-[#1d3ee6]/50 dark:hover:border-[#4a6cff]/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#1d3ee6]/8 transition-all duration-300`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-[0.18em] text-[#1d3ee6] dark:text-[#4a6cff]">
                {item.step}
              </span>
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-[#0b0b0b]/20 dark:bg-[#eceae3]/25 group-hover:bg-[#1d3ee6] dark:group-hover:bg-[#4a6cff] group-hover:scale-125 transition-all"
              />
            </div>
            <h3 className="mt-3 text-lg font-semibold text-[#0b0b0b] dark:text-[#eceae3]">
              {item.title}
            </h3>
            <p className="mt-2.5 text-sm text-[#0b0b0b]/75 dark:text-[#eceae3]/75 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {/* Voyager 1 studio philosophy strip */}
      <div
        id="about"
        ref={ethosRef}
        className={`reveal ${
          ethosVisible ? 'reveal-visible' : ''
        } mt-10 sm:mt-14 rounded-3xl bg-[#0b0b0b] dark:bg-[#0b0d18] border border-white/10 text-[#eceae3] p-8 sm:p-12 lg:p-14 relative overflow-hidden`}
      >
        <div
          aria-hidden="true"
          className="animate-float-slow pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-[#1d3ee6]/30 blur-[90px]"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-2.5">
            <div className="inline-flex items-center gap-2.5">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-[#4a6cff]" />
                <span className="relative inline-flex rounded-full size-2 bg-[#4a6cff]" />
              </span>
              <span className="inline-block text-xs font-semibold tracking-[0.18em] uppercase text-[#4a6cff]">
                Voyager 1 · Since 1977
              </span>
            </div>
            <p className="text-sm text-[#eceae3]/75">
              Launched 5 September 1977 · 25+ billion km away &amp; still sending signals home.
            </p>
          </div>

          <blockquote className="lg:col-span-8 text-xl sm:text-2xl lg:text-[26px] font-medium leading-snug text-[#eceae3]">
            &ldquo;Voyager 1 left Earth in 1977 and is still sending signals home. We build
            software the same way — engineered for longevity, and we stay with you long after
            launch.&rdquo;
          </blockquote>
        </div>
      </div>
    </section>
  )
}

export default ProcessAndEthos
