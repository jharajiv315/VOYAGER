import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy'
import Services from './components/Services'
import OurWork from './components/OurWork'
import ProcessAndEthos from './components/ProcessAndEthos'
import ContactUs from './components/ContactUs'
import Footer from './components/Footer'
import Toast from './components/Toast'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  const stored = window.localStorage.getItem('voyager-theme')
  if (stored === 'dark' || stored === 'light') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    window.localStorage.setItem('voyager-theme', theme)
  }, [theme])

  useEffect(() => {
    if (!toastMessage) return
    const timer = setTimeout(() => setToastMessage(''), 4000)
    return () => clearTimeout(timer)
  }, [toastMessage])

  return (
    <div className="min-h-screen bg-[#eaeae7] text-[#0b0b0b] dark:bg-[#04050b] dark:text-[#eceae3] transition-colors duration-300">
      <Navbar theme={theme} setTheme={setTheme} />
      <main>
        <Hero />
        <TrustedBy />
        <Services />
        <OurWork />
        <ProcessAndEthos />
        <ContactUs onNotify={setToastMessage} />
      </main>
      <Footer onNotify={setToastMessage} />
      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </div>
  )
}

export default App
