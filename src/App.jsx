import { useState, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'

import { useTheme } from './hooks'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Research from './components/Research'
import Certifications from './components/Certifications'
import Achievements from './components/Achievements'
import Leadership from './components/Leadership'
import CodingProfiles from './components/CodingProfiles'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { Loader, ScrollToTop } from './components/Utils'

export default function App() {
  const [dark, toggleTheme] = useTheme()
  const [loaded, setLoaded] = useState(false)
  const handleDone = useCallback(() => setLoaded(true), [])

  return (
    <>
      {/* Loading screen */}
      <AnimatePresence>
        {!loaded && <Loader onDone={handleDone} />}
      </AnimatePresence>

      {loaded && (
        <div className={dark ? 'dark' : 'light'}>
          {/* Skip to content for a11y */}
          <a
            href="#about"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[999] focus:bg-purple-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold"
          >
            Skip to content
          </a>

          <Navbar dark={dark} toggleTheme={toggleTheme} />

          <main id="main-content">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Research />
            <Certifications />
            <Achievements />
            <Leadership />
            <CodingProfiles />
            <Contact />
          </main>

          <Footer />
          <ScrollToTop />
        </div>
      )}
    </>
  )
}
