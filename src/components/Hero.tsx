import { motion } from 'motion/react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { HelloLink } from './HelloLink'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reduced = usePrefersReducedMotion()

  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <div className="wrap hero-grid">
        <p className="meta">000/ PARTH BHANDERI</p>
        <motion.div
          className="hero-copy"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          <h1 className="display" id="hero-heading">
            I use AI for everyday problems, and I make software when I <em>need</em> it.
          </h1>
          <p>
            I am Parth Bhanderi, a computer engineering graduate from Indus University, based in
            Surat, India. I am not building software for other people right now. I use AI to help
            with regular problems, I am preparing for IELTS, and if I need a tool that is not
            available, I make it for myself.
          </p>
          <div className="hero-actions">
            <a className="text-link" href="#projects">
              See my projects
            </a>
            <HelloLink href="#contact">Say hello</HelloLink>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
