import { useCallback, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Lightbox from '../components/Lightbox'
import { findAlbum, galleryImage } from '../data/gallery'
import {
  containerClass,
  eyebrowClass,
  headingClass,
  outlineButtonClass,
} from '../lib/styles'
import { usePageMeta } from '../lib/usePageMeta'

const largeSrc = (photo) => galleryImage(photo.src)

function GalleryAlbum() {
  const { seasonSlug, albumSlug } = useParams()
  const result = findAlbum(seasonSlug, albumSlug)
  const [openIndex, setOpenIndex] = useState(null)
  const closeLightbox = useCallback(() => setOpenIndex(null), [])
  usePageMeta(
    result
      ? {
          title: result.album.title,
          description: `Photos from Heroes United FC: ${result.album.title}, ${result.album.dateLabel}.`,
        }
      : { title: 'Album Not Found', noindex: true },
  )

  if (!result) {
    return (
      <section className="bg-hufc-ice py-20">
        <div className={containerClass}>
          <h1 className={`m-0 ${headingClass} text-3xl text-hufc-navy`}>
            Album not found
          </h1>
          <Link to="/gallery" className={`${outlineButtonClass} mt-6`}>
            Back to Gallery
          </Link>
        </div>
      </section>
    )
  }

  const { season, album, newer, older } = result
  const altFor = (photo, index) =>
    `Heroes United FC ${album.title.toLowerCase()} on ${album.dateLabel}, photo ${index + 1} of ${album.photos.length}`
  const seasonLink = `/gallery?season=${season.slug}`

  return (
    <section className="bg-hufc-ice pt-8 pb-16 lg:pt-12 lg:pb-24">
      <div className={containerClass}>
        <Link
          to={seasonLink}
          className="mb-6 flex w-fit items-center gap-1.5 font-sans text-sm font-semibold text-hufc-blue-dark no-underline hover:text-hufc-navy"
        >
          ← Back to {season.name}
        </Link>

        <p className={`${eyebrowClass} text-hufc-blue-dark`}>
          {season.name}
        </p>
        <h1 className={`m-0 ${headingClass} text-3xl text-hufc-navy lg:text-4xl`}>
          {album.title}
        </h1>
        <span className="mt-4 block h-1.5 w-16 bg-hufc-yellow" />
        <p className="mt-4 mb-8 font-sans text-base font-semibold text-hufc-muted">
          {album.dateLabel} · {album.photos.length} photos
        </p>

        <ul className="m-0 list-none columns-2 gap-3 p-0 md:columns-3 lg:columns-4">
          {album.photos.map((photo, index) => (
            <li key={photo.src} className="mb-3 break-inside-avoid">
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                className="group block w-full overflow-hidden bg-hufc-navy/10"
                aria-label={`Open photo ${index + 1} of ${album.photos.length}`}
              >
                <img
                  src={galleryImage(photo.src, 'small')}
                  alt={altFor(photo, index)}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  className="block h-auto w-full transition duration-300 group-hover:scale-[1.03] group-hover:brightness-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </button>
            </li>
          ))}
        </ul>

        <nav
          className="mt-12 grid gap-3 border-t-2 border-hufc-blue/15 pt-6 sm:grid-cols-2"
          aria-label="More albums"
        >
          {older ? (
            <Link
              to={`/gallery/${season.slug}/${older.slug}`}
              className="group border-l-4 border-hufc-yellow bg-white px-4 py-3 no-underline"
            >
              <span className="block font-sans text-xs font-semibold tracking-wide text-hufc-muted uppercase">
                ← Previous event
              </span>
              <span className="block font-display text-lg font-bold text-hufc-navy group-hover:text-hufc-blue">
                {older.title} · {older.dateLabel}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {newer && (
            <Link
              to={`/gallery/${season.slug}/${newer.slug}`}
              className="group border-r-4 border-hufc-yellow bg-white px-4 py-3 text-right no-underline"
            >
              <span className="block font-sans text-xs font-semibold tracking-wide text-hufc-muted uppercase">
                Next event →
              </span>
              <span className="block font-display text-lg font-bold text-hufc-navy group-hover:text-hufc-blue">
                {newer.title} · {newer.dateLabel}
              </span>
            </Link>
          )}
        </nav>
      </div>

      {openIndex !== null && (
        <Lightbox
          photos={album.photos}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={closeLightbox}
          getSrc={largeSrc}
          getAlt={altFor}
        />
      )}
    </section>
  )
}

export default GalleryAlbum
