import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const categories = [
  {
    title: 'Web projects',
    description:
      'Simple, useful websites and web tools built with clean structure and honest scope.',
    note: 'PYTHON, JAVASCRIPT, HTML, CSS',
  },
  {
    title: 'AI experiments',
    description:
      'Small AI ideas tested in real projects, with attention to whether they help a real person.',
    note: 'IMAGE TOOLS, ML, CNNS',
  },
  {
    title: 'Backends and APIs',
    description:
      'The quiet part of a product: data, logic, routes and the pieces that make the front end work.',
    note: 'DJANGO AND FASTAPI, STILL LEARNING',
  },
  {
    title: 'Learning in public',
    description: 'I follow AI and technology closely and explain useful updates in simple English.',
    note: 'AI, APPLE, INDIA TECH',
  },
]

export function WhatIDo() {
  const [active, setActive] = useState(0)
  const reduced = usePrefersReducedMotion()
  const current = categories[active]

  return (
    <section className="section" id="work" aria-labelledby="work-heading">
      <div className="wrap">
        <p className="meta section-label" id="work-heading">
          001/ WHAT I DO
        </p>
        <div className="work-grid">
          <ul className="work-list">
            {categories.map((category, index) => (
              <li className="work-item" key={category.title}>
                <button
                  className="work-trigger"
                  type="button"
                  aria-selected={active === index}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(index)}
                >
                  {category.title}
                </button>
                <p className="work-mobile">
                  {category.description}
                  <span className="meta">{category.note}</span>
                </p>
              </li>
            ))}
          </ul>
          <div className="work-panel" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.title}
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.2 }}
              >
                <p>{current.description}</p>
                <p className="meta">{current.note}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
