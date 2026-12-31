import { About } from './components/About'
import { BuildLine } from './components/BuildLine'
import { Contact } from './components/Contact'
import { Currently } from './components/Currently'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HowIWork } from './components/HowIWork'
import { Navbar } from './components/Navbar'
import { Principle } from './components/Principle'
import { Projects } from './components/Projects'
import { WhatIDo } from './components/WhatIDo'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <BuildLine />
        <WhatIDo />
        <Projects />
        <About />
        <Currently />
        <HowIWork />
        <Principle />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
