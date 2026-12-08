import { useRef, useState } from 'react'

function ServiceCard({ service, visible = true, index = 0 }) {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const bounds = cardRef.current.getBoundingClientRect()
    setPosition({
      x: e.clientX - bounds.left,
      y: e.clientY - bounds.top,
    })
  }

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      style={{ transitionDelay: visible ? `${index * 70}ms` : '0ms' }}
      className={`reveal ${
        visible ? 'reveal-visible' : ''
      } group relative overflow-hidden rounded-2xl border border-[#0b0b0b]/12 dark:border-[#eceae3]/12 bg-[#f4f4f1] dark:bg-[#0b0d18] p-0.5 shadow-sm hover:shadow-xl hover:shadow-[#1d3ee6]/10 hover:-translate-y-1 transition-all duration-300`}
    >
      {/* Interactive radial spotlight border */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-r from-[#1d3ee6] to-[#4a6cff] blur-2xl transition-opacity duration-500 ${
          hovered ? 'opacity-30 dark:opacity-50' : 'opacity-0'
        }`}
        style={{
          top: position.y - 144,
          left: position.x - 144,
        }}
      />

      <div className="relative z-10 h-full rounded-[14px] bg-[#f4f4f1] dark:bg-[#0b0d18] p-6 sm:p-7 flex flex-col justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="shrink-0 size-14 rounded-full bg-[#eaeae7] dark:bg-[#141728] border border-[#0b0b0b]/10 dark:border-[#eceae3]/12 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:border-[#1d3ee6]/40 dark:group-hover:border-[#4a6cff]/40">
            <img
              src={service.icon}
              alt=""
              className="size-8 transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#0b0b0b] dark:text-[#eceae3] group-hover:text-[#1d3ee6] dark:group-hover:text-[#4a6cff] transition-colors">
              {service.title}
            </h3>
            <p className="mt-2 text-sm text-[#0b0b0b]/75 dark:text-[#eceae3]/75 leading-relaxed">
              {service.description}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-[#0b0b0b]/10 dark:border-[#eceae3]/10 flex items-center justify-between gap-2 text-xs font-medium text-[#0b0b0b]/70 dark:text-[#eceae3]/70">
          <span>{service.stack}</span>
          <span className="font-semibold uppercase tracking-wider text-[#1d3ee6] dark:text-[#4a6cff] shrink-0">
            {service.timeline}
          </span>
        </div>
      </div>
    </div>
  )
}

export default ServiceCard
