import { motion } from 'motion/react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const ease = [0.22, 1, 0.36, 1] as const

let hasDrawn = false

export function BuildLine() {
  const reduced = usePrefersReducedMotion()
  const alreadyDrawn = reduced || hasDrawn

  return (
    <section className="build-line" aria-label="How I build">
      <svg
        className="build-svg"
        viewBox="0 0 1200 88"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          d="M0 48 C 140 48, 170 28, 300 34 S 470 62, 600 46 S 780 22, 900 36 S 1080 58, 1200 42"
          fill="none"
          stroke="#C08A2E"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: alreadyDrawn ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: alreadyDrawn ? 0 : 1.8, ease }}
          onAnimationComplete={() => {
            hasDrawn = true
          }}
        />
        <g className="build-nodes">
          {[
            [48, 47],
            [300, 34],
            [600, 46],
            [900, 36],
            [1152, 43],
          ].map(([cx, cy]) => (
            <motion.circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="4"
              fill="#1F1D1A"
              stroke="#C08A2E"
              strokeWidth="1.5"
              initial={{ opacity: alreadyDrawn ? 1 : 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{
                duration: alreadyDrawn ? 0 : 0.25,
                delay: alreadyDrawn ? 0 : (cx / 1200) * 1.8,
                ease,
              }}
            />
          ))}
        </g>
      </svg>
      <div className="build-labels meta">
        <span>Idea</span>
        <span>Code</span>
        <span>Test</span>
        <span>Improve</span>
      </div>
      <p className="build-caption">Small steps, checked properly, then made better.</p>
    </section>
  )
}
