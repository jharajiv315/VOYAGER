import { useReveal } from '../hooks/useReveal'

function Title({ eyebrow, title, desc }) {
  const [ref, visible] = useReveal()

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'reveal-visible' : ''} flex flex-col items-center text-center max-w-2xl mx-auto`}
    >
      {eyebrow && (
        <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1d3ee6] dark:text-[#4a6cff] mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#0b0b0b] dark:text-[#eceae3]">
        {title}
      </h2>
      {desc && (
        <p className="mt-4 text-sm sm:text-base text-[#0b0b0b]/75 dark:text-[#eceae3]/75 leading-relaxed max-w-xl">
          {desc}
        </p>
      )}
    </div>
  )
}

export default Title
