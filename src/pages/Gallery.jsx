import { Link, useSearchParams } from 'react-router-dom'
import { gallerySeasons, galleryImage } from '../data/gallery'
import {
  bodyTextClass,
  containerClass,
  eyebrowClass,
  headingClass,
} from '../lib/styles'
import { usePageMeta } from '../lib/usePageMeta'

function Gallery() {
  usePageMeta({
    title: 'Gallery',
    description: 'Photos from Heroes United FC practices, games, and events.',
  })
  const [searchParams, setSearchParams] = useSearchParams()
  const activeSlug = searchParams.get('season') ?? gallerySeasons[0].slug
  const season =
    gallerySeasons.find((s) => s.slug === activeSlug) ?? gallerySeasons[0]
  const photoCount = season.albums.reduce((sum, a) => sum + a.photos.length, 0)

  return (
    <section className="bg-hufc-ice pt-8 pb-16 lg:pt-12 lg:pb-24">
      <div className={containerClass}>
        <p className={`${eyebrowClass} text-hufc-blue-dark`}>
          Moments
        </p>
        <h1 className={`m-0 ${headingClass} text-3xl text-hufc-navy lg:text-4xl`}>
          Gallery
        </h1>
        <span className="mt-4 block h-1.5 w-16 bg-hufc-yellow" />
        <p className={`mt-4 mb-0 max-w-2xl ${bodyTextClass} text-hufc-muted`}>
          Highlights from our practices and game days. Pick a season, then open
          an event to see its photos.
        </p>

        <div
          className="mt-8 flex flex-wrap gap-2 border-b-2 border-hufc-blue/15"
          role="tablist"
          aria-label="Seasons"
        >
          {gallerySeasons.map((s) => {
            const isActive = s.slug === season.slug
            return (
              <button
                key={s.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSearchParams({ season: s.slug })}
                className={`-mb-0.5 border-b-4 px-4 py-2.5 font-display text-base font-bold tracking-wide transition-colors duration-200 sm:text-lg ${
                  isActive
                    ? 'border-hufc-yellow text-hufc-navy'
                    : 'border-transparent text-hufc-muted hover:text-hufc-blue-dark'
                }`}
              >
                {s.name}
              </button>
            )
          })}
        </div>

        <p className="mt-4 mb-6 font-sans text-sm text-hufc-muted">
          {season.albums.length} events · {photoCount} photos
        </p>

        <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {season.albums.map((album) => (
            <li key={album.slug}>
              <Link
                to={`/gallery/${season.slug}/${album.slug}`}
                className="group block overflow-hidden bg-white no-underline shadow-[0_6px_20px_-10px_rgba(9,85,147,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_-12px_rgba(9,85,147,0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-hufc-navy/10">
                  <img
                    src={galleryImage(album.cover, 'small')}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span className="absolute right-3 bottom-3 rounded-sm bg-hufc-navy-deep/85 px-2 py-0.5 font-sans text-xs font-semibold text-white">
                    {album.photos.length} photos
                  </span>
                </div>
                <div className="border-l-4 border-hufc-yellow px-4 py-3">
                  <h2 className={`m-0 ${headingClass} text-xl text-hufc-navy group-hover:text-hufc-blue`}>
                    {album.title}
                  </h2>
                  <p className="mt-0.5 mb-0 font-sans text-sm font-semibold text-hufc-muted">
                    {album.dateLabel}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Gallery
