import { useEffect, useState } from 'react'
import assets from '../assets/assets'
import VoyagerLogo from './VoyagerLogo'
import ThemeToggleBtn from './ThemeToggleBtn'

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

function Navbar({ theme, setTheme }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const updateScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      if (scrollable <= 0) {
        setScrollProgress(0)
        return
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)))
    }

    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-30 border-b border-[#0b0b0b]/10 dark:border-[#eceae3]/10 bg-[#eaeae7]/85 dark:bg-[#04050b]/85 backdrop-blur-xl transition-all duration-300 ${
        scrollProgress > 0.01 ? 'shadow-sm shadow-black/5 dark:shadow-black/40' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-5 sm:px-10 lg:px-16 py-3.5 text-sm font-medium">
        <a
          href="#hero"
          className="text-[#0b0b0b] dark:text-[#eceae3] flex items-center gap-2 transition-opacity hover:opacity-80 focus-visible:outline-1 focus-visible:outline-[#1d3ee6]"
          aria-label="Voyager home"
        >
          <VoyagerLogo className="h-9 sm:h-10 w-auto" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[#0b0b0b]/80 dark:text-[#eceae3]/80"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#1d3ee6] dark:hover:text-[#4a6cff] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#1d3ee6] dark:after:bg-[#4a6cff] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggleBtn theme={theme} setTheme={setTheme} />

          <a
            href="#contact"
            className="group hidden sm:inline-flex items-center gap-2 rounded-full bg-[#1d3ee6] hover:bg-[#1633c7] text-white px-5 py-2.5 text-xs sm:text-sm font-medium shadow-sm shadow-[#1d3ee6]/20 transition-all duration-200 hover:scale-[1.02] active:scale-[0.99]"
          >
            <span>Start a project</span>
            <img
              src={assets.arrow_icon}
              alt=""
              className="w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </a>

          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
            aria-expanded={sidebarOpen}
            className="md:hidden p-1.5 rounded-lg hover:bg-[#0b0b0b]/5 dark:hover:bg-[#eceae3]/10 transition-colors cursor-pointer"
          >
            <img
              src={theme === 'dark' ? assets.menu_icon_dark : assets.menu_icon}
              alt=""
              className="w-7"
            />
          </button>
        </div>
      </div>

      {/* Subtle hairline scroll progress bar */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-[#1d3ee6] to-[#4a6cff] transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress * 100}%` }}
      />

      {/* Mobile slide-over drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/45 backdrop-blur-xs md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Mobile menu"
        className={`fixed top-0 right-0 bottom-0 z-50 w-72 bg-[#04050b] text-[#eceae3] flex flex-col justify-between p-8 transition-transform duration-300 ease-out md:hidden ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div>
          <div className="flex items-center justify-between mb-10">
            <VoyagerLogo className="h-8 w-auto text-[#eceae3]" />
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close menu"
              className="p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            >
              <img src={assets.close_icon} alt="" className="w-4" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 text-lg font-medium">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setSidebarOpen(false)}
                className="py-1 text-[#eceae3]/85 hover:text-white hover:translate-x-1 border-b border-white/10 pb-3 transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-white/10 space-y-4">
          <a
            href="#contact"
            onClick={() => setSidebarOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1d3ee6] hover:bg-[#4a6cff] text-white px-5 py-3 text-sm font-medium transition-colors"
          >
            <span>Start a project</span>
            <img src={assets.arrow_icon} alt="" className="w-3.5" />
          </a>
          <p className="text-xs font-medium tracking-wider uppercase text-[#eceae3]/60">
            Mumbai, India · Since 1977
          </p>
        </div>
      </aside>
    </header>
  )
}

export default Navbar
