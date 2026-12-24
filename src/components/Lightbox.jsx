import { useEffect, useRef } from 'react'

const SWIPE_THRESHOLD_PX = 50

function Lightbox({ photos, index, onIndexChange, onClose, getSrc, getAlt }) {
  const closeButtonRef = useRef(null)
  const touchStartX = useRef(null)
  const total = photos.length

  const showPrevious = () => onIndexChange((index - 1 + total) % total)
  const showNext = () => onIndexChange((index + 1) % total)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onIndexChange((index - 1 + total) % total)
      if (event.key === 'ArrowRight') onIndexChange((index + 1) % total)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [index, total, onClose, onIndexChange])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const previouslyFocused = document.activeElement
    closeButtonRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.()
    }
  }, [])

  // Warm the cache for neighbouring photos so arrowing through feels instant.
  useEffect(() => {
    for (const offset of [-1, 1]) {
      const neighbour = photos[(index + offset + total) % total]
      if (neighbour) new Image().src = getSrc(neighbour)
    }
  }, [index, photos, total, getSrc])

  const onTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX
  }

  const onTouchEnd = (event) => {
    if (touchStartX.current === null) return
    const deltaX = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (deltaX > SWIPE_THRESHOLD_PX) showPrevious()
    if (deltaX < -SWIPE_THRESHOLD_PX) showNext()
  }

  const photo = photos[index]
  const navButtonClass =
    'absolute top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-2xl text-white transition-colors duration-200 hover:bg-hufc-yellow hover:text-hufc-navy-deep max-sm:hidden'

  return (
    <div
      className="fixed inset-0 z-[80] flex flex-col bg-hufc-navy-deep/95"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="flex items-center justify-between px-4 py-3 text-white sm:px-6">
        <p className="m-0 font-display text-sm font-semibold tracking-wide" aria-live="polite">
          {index + 1} / {total}
        </p>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-2xl text-white transition-colors duration-200 hover:bg-white/10 hover:text-hufc-yellow"
          aria-label="Close photo viewer"
        >
          ×
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-6 sm:px-20">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            showPrevious()
          }}
          className={`${navButtonClass} left-4`}
          aria-label="Previous photo"
        >
          ←
        </button>

        <img
          key={photo.src}
          src={getSrc(photo)}
          alt={getAlt(photo, index)}
          width={photo.width}
          height={photo.height}
          onClick={(event) => event.stopPropagation()}
          className="max-h-full max-w-full object-contain shadow-2xl"
        />

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            showNext()
          }}
          className={`${navButtonClass} right-4`}
          aria-label="Next photo"
        >
          →
        </button>
      </div>

      <p className="m-0 pb-4 text-center font-sans text-xs text-white/60 sm:hidden">
        Swipe to browse
      </p>
    </div>
  )
}

export default Lightbox
