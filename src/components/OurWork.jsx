import Title from './Title'
import { workData } from '../data/voyagerData'
import { useReveal } from '../hooks/useReveal'

function OurWork() {
  const [ref, visible] = useReveal()

  return (
    <section
      id="work"
      className="py-20 sm:py-28 px-5 sm:px-10 lg:px-16 max-w-7xl mx-auto"
    >
      <Title
        eyebrow="Selected work"
        title="Our latest work"
        desc="Recent client launches and custom software built to be reliable, fast and opened every working day."
      />

      <div
        ref={ref}
        className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-7"
      >
        {workData.map((project, index) => {
          const isExternal = project.href.startsWith('http')

          return (
            <article
              key={project.title}
              style={{ transitionDelay: visible ? `${index * 90}ms` : '0ms' }}
              className={`reveal ${
                visible ? 'reveal-visible' : ''
              } group flex flex-col justify-between rounded-2xl border border-[#0b0b0b]/12 dark:border-[#eceae3]/12 bg-[#f4f4f1] dark:bg-[#0b0d18] overflow-hidden shadow-xs hover:shadow-xl hover:border-[#1d3ee6]/35 dark:hover:border-[#4a6cff]/35 hover:-translate-y-1.5 transition-all duration-300`}
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#e2e2de] dark:bg-[#141728]">
                  <img
                    src={project.image}
                    alt={`${project.title} showcase`}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#0b0b0b]/65 dark:text-[#eceae3]/65 mb-2">
                    <span>{project.category}</span>
                    <span className="uppercase tracking-wider text-[11px]">
                      {project.location}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-[#0b0b0b] dark:text-[#eceae3] group-hover:text-[#1d3ee6] dark:group-hover:text-[#4a6cff] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#0b0b0b]/75 dark:text-[#eceae3]/75 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <a
                  href={project.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1d3ee6] dark:text-[#4a6cff] hover:underline"
                >
                  <span>{project.linkLabel}</span>
                  <span
                    aria-hidden="true"
                    className={`inline-block transition-transform duration-200 ${
                      isExternal
                        ? 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                        : 'group-hover:translate-x-1'
                    }`}
                  >
                    {isExternal ? '↗' : '→'}
                  </span>
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default OurWork
