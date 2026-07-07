import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Background from '@/components/Background'
import MouseGlow from '@/components/MouseGlow'
import ClickSpark from '@/components/ClickSpark'
import TopBar from '@/components/TopBar'
import Dock from '@/components/Dock'
import Hero from '@/components/sections/Hero'
import { EASE } from '@/lib/animations'
import { PAGE_IDS, type PageId } from '@/data/pages'

// Every page except Home is code-split and lazy-loaded on demand
const About = lazy(() => import('@/components/sections/About'))
const Experience = lazy(() => import('@/components/sections/Experience'))
const Projects = lazy(() => import('@/components/sections/Projects'))
const Skills = lazy(() => import('@/components/sections/Skills'))
const Education = lazy(() => import('@/components/sections/Education'))
const Certifications = lazy(() => import('@/components/sections/Certifications'))
const Contact = lazy(() => import('@/components/sections/Contact'))

function PageFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center" aria-hidden>
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-gold" />
    </div>
  )
}

export default function App() {
  const [page, setPage] = useState<PageId>(() => {
    const hash = window.location.hash.slice(1)
    return (PAGE_IDS as string[]).includes(hash) ? (hash as PageId) : 'home'
  })

  const navigate = useCallback((next: PageId) => {
    setPage(next)
    window.history.replaceState(null, '', `#${next}`)
  }, [])

  // Warm the remaining page chunks once the app is idle
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void import('@/components/sections/About')
      void import('@/components/sections/Experience')
      void import('@/components/sections/Projects')
      void import('@/components/sections/Skills')
      void import('@/components/sections/Education')
      void import('@/components/sections/Certifications')
      void import('@/components/sections/Contact')
    }, 1500)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      <Background />
      <MouseGlow />
      <ClickSpark />
      <TopBar />
      <main className="pb-28">
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 28, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -22, filter: 'blur(10px)' }}
            transition={{ duration: 0.42, ease: EASE }}
          >
            <Suspense fallback={<PageFallback />}>
              {page === 'home' && <Hero onNavigate={navigate} />}
              {page === 'about' && <About />}
              {page === 'experience' && <Experience />}
              {page === 'projects' && <Projects />}
              {page === 'skills' && <Skills />}
              {page === 'education' && <Education />}
              {page === 'certifications' && <Certifications />}
              {page === 'contact' && <Contact />}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      <Dock active={page} onNavigate={navigate} />
    </>
  )
}
