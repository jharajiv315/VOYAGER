import { stackHighlights } from '../data/voyagerData'
import { useReveal } from '../hooks/useReveal'

function StackGlyph({ label }) {
  if (label.includes('React &')) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="size-5 text-[#1d3ee6] dark:text-[#4a6cff]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      >
        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    )
  }
  if (label.includes('Native')) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="size-5 text-[#1d3ee6] dark:text-[#4a6cff]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
        <path d="M10.5 18h3" />
      </svg>
    )
  }
  if (label.includes('Node.js')) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="size-5 text-[#1d3ee6] dark:text-[#4a6cff]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z" />
        <path d="m9 10 2.5 2L9 14m4 0h2.5" />
      </svg>
    )
  }
  if (label.includes('PostgreSQL')) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="size-5 text-[#1d3ee6] dark:text-[#4a6cff]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
        <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
      </svg>
    )
  }
  if (label.includes('OpenAI')) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="size-5 text-[#1d3ee6] dark:text-[#4a6cff]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    )
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5 text-[#1d3ee6] dark:text-[#4a6cff]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" />
    </svg>
  )
}

function TrustedBy() {
  const [ref, visible] = useReveal()

  return (
    <section
      aria-label="Core stack and capabilities"
      className="py-12 sm:py-14 px-5 sm:px-10 lg:px-16 border-y border-[#0b0b0b]/10 dark:border-[#eceae3]/10 bg-[#e2e2de]/65 dark:bg-[#080a14]"
    >
      <div ref={ref} className="max-w-6xl mx-auto flex flex-col items-center gap-7">
        <p
          className={`reveal ${
            visible ? 'reveal-visible' : ''
          } text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#0b0b0b]/75 dark:text-[#eceae3]/80 text-center`}
        >
          Built with modern architecture · Serving India, Canada &amp; Europe
        </p>

        <div className="w-full flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-12 gap-y-5">
          {stackHighlights.map((item, index) => (
            <div
              key={item.label}
              style={{ transitionDelay: visible ? `${index * 60}ms` : '0ms' }}
              className={`reveal ${
                visible ? 'reveal-visible' : ''
              } group flex items-center gap-3 px-2 py-1 transition-transform duration-300 hover:-translate-y-0.5`}
            >
              <span className="size-10 rounded-xl bg-[#f4f4f1] dark:bg-[#0b0d18] border border-[#0b0b0b]/12 dark:border-[#eceae3]/12 flex items-center justify-center group-hover:border-[#1d3ee6]/50 dark:group-hover:border-[#4a6cff]/50 transition-colors">
                <StackGlyph label={item.label} />
              </span>
              <div className="text-left">
                <p className="text-sm font-semibold text-[#0b0b0b] dark:text-[#eceae3] leading-tight">
                  {item.label}
                </p>
                <p className="text-xs font-medium text-[#0b0b0b]/65 dark:text-[#eceae3]/65 mt-0.5">
                  {item.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustedBy
