import { useEffect, useState } from 'react'
import assets from '../assets/assets'
import VoyagerLogo from './VoyagerLogo'

function getMumbaiTime() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date())
}

function Footer({ onNotify }) {
  const [email, setEmail] = useState('')
  const [istTime, setIstTime] = useState(getMumbaiTime)

  useEffect(() => {
    const timer = setInterval(() => setIstTime(getMumbaiTime()), 30000)
    return () => clearInterval(timer)
  }, [])

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    onNotify?.('Subscribed to Voyager Studio dispatches.')
    setEmail('')
  }

  return (
    <footer className="border-t border-[#0b0b0b]/10 dark:border-[#eceae3]/10 bg-[#e2e2de]/75 dark:bg-[#060812] pt-14 pb-8 px-5 sm:px-10 lg:px-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#0b0b0b]/10 dark:border-[#eceae3]/10">
          {/* Brand & Studio telemetry */}
          <div className="lg:col-span-5 space-y-5">
            <a
              href="#hero"
              className="inline-block text-[#0b0b0b] dark:text-[#eceae3]"
              aria-label="Back to top"
            >
              <VoyagerLogo className="h-9 w-auto" />
            </a>

            <p className="text-sm text-[#0b0b0b]/75 dark:text-[#eceae3]/75 max-w-sm leading-relaxed">
              We go the distance with you. Custom CRMs, HRMS, business web apps, AI workflows and
              websites crafted in Mumbai.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#0b0b0b]/75 dark:text-[#eceae3]/75">
              <a
                href="mailto:voyagertalk@gmail.com"
                className="text-[#1d3ee6] dark:text-[#4a6cff] hover:underline font-semibold"
              >
                voyagertalk@gmail.com
              </a>
              <span className="uppercase tracking-wider">
                Mumbai, India · {istTime} IST
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0b0b0b]/60 dark:text-[#eceae3]/60 mb-4">
              Studio
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-[#0b0b0b]/85 dark:text-[#eceae3]/85">
              <li>
                <a href="#hero" className="hover:text-[#1d3ee6] dark:hover:text-[#4a6cff] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#1d3ee6] dark:hover:text-[#4a6cff] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-[#1d3ee6] dark:hover:text-[#4a6cff] transition-colors">
                  Selected Work
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#1d3ee6] dark:hover:text-[#4a6cff] transition-colors">
                  Process &amp; About
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#1d3ee6] dark:hover:text-[#4a6cff] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold text-[#0b0b0b] dark:text-[#eceae3]">
              Subscribe to studio notes
            </h3>
            <p className="mt-2 text-sm text-[#0b0b0b]/70 dark:text-[#eceae3]/70">
              Occasional launches, architecture lessons and product notes — zero noise.
            </p>

            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email address for studio notes"
                className="w-full rounded-xl border border-[#0b0b0b]/15 dark:border-[#eceae3]/15 bg-[#f4f4f1] dark:bg-[#0b0d18] px-3.5 py-2.5 text-sm outline-none text-[#0b0b0b] dark:text-[#eceae3] placeholder:text-[#0b0b0b]/45 dark:placeholder:text-[#eceae3]/40 focus:border-[#1d3ee6] dark:focus:border-[#4a6cff] transition-colors"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-[#1d3ee6] hover:bg-[#1633c7] text-white px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#0b0b0b]/70 dark:text-[#eceae3]/70">
          <p>Copyright © {new Date().getFullYear()} Voyager Studio · All rights reserved.</p>

          <div className="flex items-center gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Voyager on Facebook"
              className="opacity-75 hover:opacity-100 transition-opacity"
            >
              <img src={assets.facebook_icon} alt="" className="w-5 dark:invert" />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Voyager on X"
              className="opacity-75 hover:opacity-100 transition-opacity"
            >
              <img src={assets.twitter_icon} alt="" className="w-5 dark:invert" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Voyager on Instagram"
              className="opacity-75 hover:opacity-100 transition-opacity"
            >
              <img src={assets.instagram_icon} alt="" className="w-5 dark:invert" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Voyager on LinkedIn"
              className="opacity-75 hover:opacity-100 transition-opacity"
            >
              <img src={assets.linkedin_icon} alt="" className="w-5 dark:invert" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
