import { useEffect, useState } from 'react'

const slides = [
  {
    src: '/images/hufc-scrimmage.jpg',
    alt: 'Heroes United FC players and volunteers during a soccer scrimmage',
  },
  {
    src: '/images/hero-gallery-1.png',
    alt: 'Heroes United FC participants gathered on the field at My Possibilities',
  },
  {
    src: '/images/hero-gallery-2.png',
    alt: 'Heroes United FC players in a game on the soccer field',
  },
  {
    src: '/images/hero-gallery-3.png',
    alt: 'Heroes United FC practice around the goal',
  },
  {
    src: '/images/hero-gallery-4.png',
    alt: 'Heroes United FC players in club jerseys during a session',
  },
]

const INTERVAL_MS = 5000

function HeroGallery() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion) {
      return undefined
    }

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length)
    }, INTERVAL_MS)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="absolute inset-0">
      {slides.map((slide, slideIndex) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slideIndex === index ? slide.alt : ''}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            slideIndex === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-hufc-navy-deep/80 via-black/45 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
    </div>
  )
}

export default HeroGallery
