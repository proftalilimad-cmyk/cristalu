import { useEffect, useState } from 'react'
import { SeoJsonLd } from '@/components/SeoJsonLd'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import {
  BootScreen,
  ScrollProgress,
  StickyMobileCTA,
  ValuesMarquee,
  WhatsAppFloat,
} from '@/components/layout/Floating'
import { Legal, type LegalKind } from '@/pages/Legal'
import { Hero } from '@/sections/Hero'
import { About } from '@/sections/About'
import { AluminiumExperience } from '@/sections/AluminiumExperience'
import { Services } from '@/sections/Services'
import { BeforeAfter } from '@/sections/BeforeAfter'
import { Gallery } from '@/sections/Gallery'
import { Configurator } from '@/sections/Configurator'
import { Process } from '@/sections/Process'
import { WhyCristalu } from '@/sections/WhyCristalu'
import { Architecture } from '@/sections/Architecture'
import { Portfolio } from '@/sections/Portfolio'
import { ServiceArea } from '@/sections/ServiceArea'
import { Usine } from '@/sections/Usine'
import { Quote } from '@/sections/Quote'
import { Admin } from '@/pages/Admin'

/** Routage minimal par hash : pages légales + ancres de sections + admin. */
function useHashRoute(): LegalKind | 'admin' | null {
  const [route, setRoute] = useState<LegalKind | 'admin' | null>(null)

  useEffect(() => {
    const parse = () => {
      const hash = window.location.hash.replace(/^#\/?/, '')
      if (hash === 'admin') setRoute('admin')
      else setRoute(hash === 'mentions-legales' || hash === 'politique-de-confidentialite' ? (hash as LegalKind) : null)
    }
    parse()
    window.addEventListener('hashchange', parse)
    return () => window.removeEventListener('hashchange', parse)
  }, [])

  return route
}

export function App() {
  const route = useHashRoute()
  const [booted, setBooted] = useState(false)

  useEffect(() => {
    if (route) window.scrollTo({ top: 0 })
  }, [route])

  if (route === 'admin') return <Admin />
  if (route) return <Legal kind={route as LegalKind} />

  return (
    <>
      <SeoJsonLd />
      <BootScreen onDone={() => setBooted(true)} />
      <ScrollProgress />
      <Header />
      <main id="contenu" className={booted ? '' : 'pointer-events-none'}>
        <Hero />
        <ServiceArea id="zone" index="02" />
        <ValuesMarquee />
        <About />
        <AluminiumExperience />
        <Services />
        <BeforeAfter />
        <Gallery />
        <Configurator />
        <Process />
        <WhyCristalu />
        <Architecture />
        <Portfolio />
        <Usine />
        <Quote />
      </main>
      <Footer />
      <WhatsAppFloat />
      <StickyMobileCTA />
    </>
  )
}
