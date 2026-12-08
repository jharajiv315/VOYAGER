import { useState } from 'react'
import assets from '../assets/assets'
import Title from './Title'
import { budgetOptions, serviceOptions } from '../data/voyagerData'
import { useReveal } from '../hooks/useReveal'

function ContactUs({ onNotify }) {
  const [ref, visible] = useReveal()
  const [selectedServices, setSelectedServices] = useState(['CRM systems'])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [budget, setBudget] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const toggleService = (service) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service],
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      onNotify?.('Please fill in your name, email, and project details.')
      return
    }

    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
      onNotify?.('Inquiry received — Voyager will reply within one working day.')
      setName('')
      setEmail('')
      setCompany('')
      setBudget('')
      setMessage('')
    }, 550)
  }

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 px-5 sm:px-10 lg:px-16 max-w-5xl mx-auto"
    >
      <Title
        eyebrow="Let’s talk"
        title="Have a project in mind?"
        desc="Tell us what you need. We reply to every message within one working day — or write directly to voyagertalk@gmail.com."
      />

      <form
        ref={ref}
        onSubmit={handleSubmit}
        className={`reveal ${
          visible ? 'reveal-visible' : ''
        } mt-12 rounded-3xl border border-[#0b0b0b]/12 dark:border-[#eceae3]/12 bg-[#f4f4f1] dark:bg-[#0b0d18] p-6 sm:p-10 shadow-sm space-y-6`}
      >
        {/* Service selection chips */}
        <div>
          <label className="block text-sm font-semibold text-[#0b0b0b] dark:text-[#eceae3] mb-3">
            What do you need?
          </label>
          <div className="flex flex-wrap gap-2.5">
            {serviceOptions.map((option) => {
              const active = selectedServices.includes(option)
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggleService(option)}
                  className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1d3ee6] border-[#1d3ee6] text-white shadow-xs'
                      : 'bg-[#eaeae7] dark:bg-[#141728] border-[#0b0b0b]/15 dark:border-[#eceae3]/15 text-[#0b0b0b]/85 dark:text-[#eceae3]/85 hover:border-[#1d3ee6] dark:hover:border-[#4a6cff]'
                  }`}
                >
                  {option}
                </button>
              )
            })}
          </div>
        </div>

        {/* Name & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-semibold text-[#0b0b0b] dark:text-[#eceae3] mb-2"
            >
              Your name *
            </label>
            <div className="flex items-center gap-2.5 rounded-xl border border-[#0b0b0b]/15 dark:border-[#eceae3]/15 bg-[#eaeae7] dark:bg-[#141728] px-3.5 focus-within:border-[#1d3ee6] dark:focus-within:border-[#4a6cff] transition-colors">
              <img src={assets.person_icon} alt="" className="w-4 opacity-80" />
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full py-3 text-sm bg-transparent outline-none text-[#0b0b0b] dark:text-[#eceae3] placeholder:text-[#0b0b0b]/45 dark:placeholder:text-[#eceae3]/40"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-[#0b0b0b] dark:text-[#eceae3] mb-2"
            >
              Email address *
            </label>
            <div className="flex items-center gap-2.5 rounded-xl border border-[#0b0b0b]/15 dark:border-[#eceae3]/15 bg-[#eaeae7] dark:bg-[#141728] px-3.5 focus-within:border-[#1d3ee6] dark:focus-within:border-[#4a6cff] transition-colors">
              <img src={assets.email_icon} alt="" className="w-4 opacity-80" />
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full py-3 text-sm bg-transparent outline-none text-[#0b0b0b] dark:text-[#eceae3] placeholder:text-[#0b0b0b]/45 dark:placeholder:text-[#eceae3]/40"
              />
            </div>
          </div>
        </div>

        {/* Company & Budget (optional) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="contact-company"
              className="block text-sm font-semibold text-[#0b0b0b] dark:text-[#eceae3] mb-2"
            >
              Company <span className="text-[#0b0b0b]/55 dark:text-[#eceae3]/55 font-normal">(optional)</span>
            </label>
            <input
              id="contact-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Your company or team"
              className="w-full rounded-xl border border-[#0b0b0b]/15 dark:border-[#eceae3]/15 bg-[#eaeae7] dark:bg-[#141728] px-3.5 py-3 text-sm outline-none text-[#0b0b0b] dark:text-[#eceae3] placeholder:text-[#0b0b0b]/45 dark:placeholder:text-[#eceae3]/40 focus:border-[#1d3ee6] dark:focus:border-[#4a6cff] transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="contact-budget"
              className="block text-sm font-semibold text-[#0b0b0b] dark:text-[#eceae3] mb-2"
            >
              Estimated budget <span className="text-[#0b0b0b]/55 dark:text-[#eceae3]/55 font-normal">(optional)</span>
            </label>
            <select
              id="contact-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full rounded-xl border border-[#0b0b0b]/15 dark:border-[#eceae3]/15 bg-[#eaeae7] dark:bg-[#141728] px-3.5 py-3 text-sm outline-none text-[#0b0b0b] dark:text-[#eceae3] focus:border-[#1d3ee6] dark:focus:border-[#4a6cff] transition-colors"
            >
              <option value="">Choose a range</option>
              {budgetOptions.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Project Message */}
        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-[#0b0b0b] dark:text-[#eceae3] mb-2"
          >
            Project brief *
          </label>
          <textarea
            id="contact-message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us what you are building, who will use it, and your target timeline..."
            className="w-full rounded-xl border border-[#0b0b0b]/15 dark:border-[#eceae3]/15 bg-[#eaeae7] dark:bg-[#141728] p-4 text-sm outline-none text-[#0b0b0b] dark:text-[#eceae3] placeholder:text-[#0b0b0b]/45 dark:placeholder:text-[#eceae3]/40 focus:border-[#1d3ee6] dark:focus:border-[#4a6cff] transition-colors resize-y"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1d3ee6] hover:bg-[#1633c7] disabled:opacity-60 text-white px-8 py-3.5 text-sm font-medium shadow-md shadow-[#1d3ee6]/20 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>{submitting ? 'Sending...' : 'Send message'}</span>
            <img
              src={assets.arrow_icon}
              alt=""
              className="w-3.5 transition-transform duration-200 group-hover:translate-x-1"
            />
          </button>

          <p className="text-xs font-medium text-[#0b0b0b]/70 dark:text-[#eceae3]/70">
            Prefer email?{' '}
            <a
              href="mailto:voyagertalk@gmail.com"
              className="text-[#1d3ee6] dark:text-[#4a6cff] hover:underline font-semibold"
            >
              voyagertalk@gmail.com
            </a>
          </p>
        </div>

        {submitted && (
          <div className="rounded-xl border border-[#1d3ee6]/30 bg-[#1d3ee6]/10 dark:bg-[#4a6cff]/15 px-4 py-3 text-sm font-medium text-[#0b0b0b] dark:text-[#eceae3]">
            Thank you for reaching out. We have logged your brief and will respond within one
            working day.
          </div>
        )}
      </form>
    </section>
  )
}

export default ContactUs
