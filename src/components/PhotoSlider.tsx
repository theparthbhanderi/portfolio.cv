import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useRef, useState, type PointerEvent } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const photos = [
  { src: '/parth-bhanderi.jpg', alt: 'Parth Bhanderi' },
  { src: '/parth-bhanderi-outdoor.jpg', alt: 'Parth Bhanderi outdoors' },
]

const ease = [0.22, 1, 0.36, 1] as const

export function PhotoSlider() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const startX = useRef<number | null>(null)
  const reduced = usePrefersReducedMotion()
  const photo = photos[index]

  function go(nextDirection: number) {
    setDirection(nextDirection)
    setIndex((current) => (current + nextDirection + photos.length) % photos.length)
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    startX.current = event.clientX
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (startX.current === null) return
    const delta = event.clientX - startX.current
    startX.current = null
    if (Math.abs(delta) < 40) return
    go(delta < 0 ? 1 : -1)
  }

  return (
    <div
      className="photo-slider"
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos of Parth Bhanderi"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault()
          go(1)
        }
        if (event.key === 'ArrowLeft') {
          event.preventDefault()
          go(-1)
        }
      }}
    >
      <div
        className="photo-stage"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          startX.current = null
        }}
      >
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            draggable={false}
            custom={direction}
            initial={reduced ? false : { opacity: 0, x: direction * 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? undefined : { opacity: 0, x: direction * -36 }}
            transition={{ duration: reduced ? 0 : 0.35, ease }}
          />
        </AnimatePresence>
      </div>
      <div className="photo-controls">
        <button type="button" className="photo-nav" onClick={() => go(-1)} aria-label="Previous photo">
          <ArrowLeft size={16} strokeWidth={1.75} />
        </button>
        <p className="meta" aria-live="polite">
          {index + 1} / {photos.length}
        </p>
        <button type="button" className="photo-nav" onClick={() => go(1)} aria-label="Next photo">
          <ArrowRight size={16} strokeWidth={1.75} />
        </button>
      </div>
    </div>
  )
}
