import assets from '../assets/assets'

function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-14 sm:pt-20 pb-16 sm:pb-24 px-5 sm:px-10 lg:px-16"
    >
      {/* Ambient studio gradients matched to Voyager signal palette */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-28 right-[6%] h-[400px] w-[400px] rounded-full bg-[#1d3ee6]/12 dark:bg-[#4a6cff]/18 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow-reverse pointer-events-none absolute top-32 -left-24 h-[320px] w-[320px] rounded-full bg-[#4a6cff]/10 dark:bg-[#1d3ee6]/14 blur-[100px]"
      />

      <div className="relative max-w-6xl mx-auto flex flex-col items-center text-center">
        {/* Studio status pill */}
        <div
          style={{ animationDelay: '0ms' }}
          className="animate-hero-in inline-flex items-center gap-2.5 rounded-full border border-[#0b0b0b]/12 dark:border-[#eceae3]/15 bg-[#f4f4f1]/90 dark:bg-[#0b0d18]/90 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#0b0b0b]/85 dark:text-[#eceae3]/90 backdrop-blur-md shadow-xs mb-7"
        >
          <img
            src={assets.group_profile}
            alt="Voyager engineering team"
            className="h-6 w-auto"
          />
          <span>Mumbai Software Studio · Working Worldwide</span>
          <span className="relative flex size-2 ml-0.5" aria-hidden="true">
            <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-[#1d3ee6] dark:bg-[#4a6cff]" />
            <span className="relative inline-flex rounded-full size-2 bg-[#1d3ee6] dark:bg-[#4a6cff]" />
          </span>
        </div>

        {/* Display headline */}
        <h1
          style={{ animationDelay: '90ms' }}
          className="animate-hero-in max-w-4xl text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.06] text-[#0b0b0b] dark:text-[#eceae3]"
        >
          Software that{' '}
          <span className="bg-gradient-to-r from-[#1d3ee6] to-[#4a6cff] bg-clip-text text-transparent">
            goes the distance.
          </span>
        </h1>

        <p
          style={{ animationDelay: '180ms' }}
          className="animate-hero-in mt-6 max-w-2xl text-base sm:text-lg text-[#0b0b0b]/75 dark:text-[#eceae3]/75 leading-relaxed"
        >
          Custom CRMs, HRMS, business web apps and websites. Named after Voyager 1, we design,
          build and stay with the software your business runs on long after launch.
        </p>

        {/* Primary & secondary CTAs */}
        <div
          style={{ animationDelay: '260ms' }}
          className="animate-hero-in mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#1d3ee6] hover:bg-[#1633c7] text-white px-7 py-3.5 text-sm font-medium shadow-lg shadow-[#1d3ee6]/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Start a project</span>
            <img
              src={assets.arrow_icon}
              alt=""
              className="w-3.5 transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full border border-[#0b0b0b]/18 dark:border-[#eceae3]/20 bg-[#f4f4f1] dark:bg-[#0b0d18] hover:border-[#1d3ee6] dark:hover:border-[#4a6cff] px-7 py-3.5 text-sm font-medium text-[#0b0b0b] dark:text-[#eceae3] transition-all duration-200 hover:-translate-y-0.5"
          >
            <span>Explore selected work</span>
          </a>
        </div>

        {/* Hero visual showcase */}
        <div
          style={{ animationDelay: '350ms' }}
          className="animate-hero-in group mt-12 sm:mt-16 w-full max-w-5xl rounded-3xl overflow-hidden border border-[#0b0b0b]/12 dark:border-[#eceae3]/12 bg-[#f4f4f1] dark:bg-[#0b0d18] shadow-2xl shadow-black/10 dark:shadow-black/50 transition-all duration-500 hover:border-[#1d3ee6]/35 dark:hover:border-[#4a6cff]/35"
        >
          <div className="relative aspect-[16/9] sm:aspect-[16/8.5] overflow-hidden">
            <img
              src={assets.hero_img}
              alt="Engineers collaborating on custom software architecture at Voyager Studio"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#04050b]/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-left text-[#eceae3]">
              <p className="text-xs sm:text-sm text-[#eceae3]/95 max-w-md">
                Most of what we make lives on a screen like this one — opened by your team every
                working day.
              </p>
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#eceae3]/85 shrink-0">
                Voyager 1 · Since 1977
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
