import { useEffect, useState } from 'react'

const slides = [
  {
    src: '/media/hero/summer-final-dribble.jpg',
    position: 'center 30%',
    alt: 'A Heroes United FC player dribbles past a defender at the final summer game',
  },
  {
    src: '/media/hero/first-game-attack.jpg',
    alt: 'A Heroes United FC player attacks toward the goal at the first game of the Fall 2025 season',
  },
  {
    src: '/media/hero/practice-group-drill.jpg',
    alt: 'Heroes United FC players and volunteers run a drill together at practice',
  },
  {
    src: '/media/hero/practice-dribbling.jpg',
    position: 'center 15%',
    alt: 'Heroes United FC players dribble side by side during a practice drill',
  },
  {
    src: '/media/hero/kickoff-practice.jpg',
    alt: 'A crowd of Heroes United FC players in motion at the season kickoff practice',
  },
  {
    src: '/media/hero/golden-hour-scrimmage.jpg',
    alt: 'Heroes United FC players scrimmage in the evening light',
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
          style={{ objectPosition: slide.position ?? 'center' }}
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
