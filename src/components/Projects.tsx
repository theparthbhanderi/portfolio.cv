import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const ease = [0.22, 1, 0.36, 1] as const

const projects = [
  {
    name: 'FixPix',
    description:
      'My final year project. An AI image restoration web tool built to make damaged or low quality images easier to improve.',
    type: 'FINAL YEAR PROJECT',
    href: 'https://github.com/theparthbhanderi',
  },
  {
    name: 'WebWise',
    description:
      'A Django e-commerce project built to understand products, users, carts and the basic flow of an online store.',
    type: 'DJANGO PROJECT',
    href: 'https://github.com/theparthbhanderi',
  },
  {
    name: 'Traffic Sign Recognition',
    description:
      'A CNN project for recognising traffic signs, built while learning how image classification models work.',
    type: 'MACHINE LEARNING PROJECT',
    href: 'https://github.com/theparthbhanderi',
  },
  {
    name: 'parthbhanderi.cv',
    description: 'This portfolio. A small personal home for my work, projects and next steps.',
    type: 'PERSONAL WEBSITE',
    href: 'https://parthbhanderi.cv',
  },
]

export function Projects() {
  const reduced = usePrefersReducedMotion()

  return (
    <section className="section projects" id="projects" aria-labelledby="projects-heading">
      <div className="wrap">
        <p className="meta section-label" id="projects-heading">
          002/ SELECTED PROJECTS
        </p>
        <ul className="project-list">
          {projects.map((project, index) => (
            <motion.li
              className="project-row"
              key={project.name}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: reduced ? 0 : index * 0.05, ease }}
            >
              <a
                className="project-link"
                href={project.href}
                target="_blank"
                rel="noreferrer"
              >
                <h3 className="project-name">{project.name}</h3>
                <p className="project-desc">{project.description}</p>
                <span className="meta project-type">{project.type}</span>
                <span className="project-arrow" aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={1.75} />
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
