import { useEffect, useMemo, useState } from 'react'
import {
  events,
  getEventDateKey,
  getGoogleCalendarUrl,
} from '../data/events'
import {
  bodyTextClass,
  containerClass,
  eyebrowClass,
  headingClass,
  outlineButtonClass,
} from '../lib/styles'
import { usePageMeta } from '../lib/usePageMeta'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

function getInitialMonth() {
  const today = new Date()
  return { year: today.getFullYear(), month: today.getMonth() }
}

function pad(value) {
  return String(value).padStart(2, '0')
}

function toDateKey(year, month, day) {
  return `${year}-${pad(month + 1)}-${pad(day)}`
}

function buildMonthCells(year, month) {
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = []

  for (let i = 0; i < firstDay; i += 1) {
    cells.push(null)
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(day)
  }

  while (cells.length % 7 !== 0) {
    cells.push(null)
  }

  return cells
}

function Events() {
  usePageMeta({
    title: 'Events',
    description:
      'Upcoming Heroes United FC practices, games, and community events in North Texas.',
  })
  const initial = getInitialMonth()
  const [viewYear, setViewYear] = useState(initial.year)
  const [viewMonth, setViewMonth] = useState(initial.month)
  const [selectedEvent, setSelectedEvent] = useState(null)

  const today = new Date()
  const todayKey = toDateKey(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  )

  const eventsByDate = useMemo(() => {
    const map = new Map()
    for (const event of events) {
      const key = getEventDateKey(event)
      const list = map.get(key) ?? []
      list.push(event)
      map.set(key, list)
    }
    return map
  }, [])

  const cells = useMemo(
    () => buildMonthCells(viewYear, viewMonth),
    [viewYear, viewMonth],
  )

  const monthEvents = useMemo(() => {
    const prefix = `${viewYear}-${pad(viewMonth + 1)}-`
    return events.filter((event) => getEventDateKey(event).startsWith(prefix))
  }, [viewYear, viewMonth])

  const monthLabel = `${MONTH_NAMES[viewMonth]} ${viewYear}`

  useEffect(() => {
    if (!selectedEvent) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedEvent(null)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedEvent])

  const goToPreviousMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11)
      setViewYear((year) => year - 1)
      return
    }
    setViewMonth((month) => month - 1)
  }

  const goToNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0)
      setViewYear((year) => year + 1)
      return
    }
    setViewMonth((month) => month + 1)
  }

  return (
    <section className="bg-hufc-ice pt-8 pb-16 lg:pt-12 lg:pb-24">
      <div className={containerClass}>
        <p className={`${eyebrowClass} text-hufc-blue-dark`}>
          On The Schedule
        </p>
        <h1
          className={`m-0 ${headingClass} text-3xl text-hufc-navy lg:text-4xl`}
        >
          Upcoming Events
        </h1>
        <span className="mt-4 block h-1.5 w-16 bg-hufc-yellow" />
        <p className={`mt-4 mb-0 max-w-2xl ${bodyTextClass} text-hufc-muted`}>
          Practices, scrimmages, and community days coming up for Heroes United
          FC.
        </p>

        <div className="mt-8 w-full max-w-full overflow-hidden border-t-4 border-hufc-yellow bg-white">
          <div className="flex items-center justify-between gap-3 border-b-2 border-hufc-blue/15 px-4 py-3 sm:px-6 sm:py-3.5">
            <button
              type="button"
              onClick={goToPreviousMonth}
              className="inline-flex h-9 w-9 items-center justify-center border-2 border-hufc-blue bg-white font-display text-lg font-extrabold text-hufc-blue transition-colors duration-200 hover:bg-hufc-blue hover:text-white sm:h-10 sm:w-10 sm:text-xl"
              aria-label="Previous month"
            >
              ←
            </button>

            <h2
              className={`m-0 ${headingClass} text-center text-2xl uppercase tracking-wide text-hufc-blue sm:text-[1.75rem]`}
            >
              {monthLabel}
            </h2>

            <button
              type="button"
              onClick={goToNextMonth}
              className="inline-flex h-9 w-9 items-center justify-center border-2 border-hufc-blue bg-white font-display text-lg font-extrabold text-hufc-blue transition-colors duration-200 hover:bg-hufc-blue hover:text-white sm:h-10 sm:w-10 sm:text-xl"
              aria-label="Next month"
            >
              →
            </button>
          </div>

          <div className="grid grid-cols-7 border-b border-hufc-blue/15 bg-hufc-navy">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="border-r border-white/10 px-0.5 py-2 text-center font-display text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-hufc-yellow last:border-r-0 sm:px-1 sm:text-xs"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7">
            {cells.map((day, index) => {
              if (!day) {
                return (
                  <div
                    key={`empty-${index}`}
                    className="min-h-14 min-w-0 border-r border-b border-hufc-blue/10 bg-hufc-ice/40 sm:min-h-20 lg:min-h-24"
                  />
                )
              }

              const dateKey = toDateKey(viewYear, viewMonth, day)
              const dayEvents = eventsByDate.get(dateKey) ?? []
              const isToday = dateKey === todayKey

              return (
                <div
                  key={dateKey}
                  className={`min-h-14 min-w-0 border-r border-b border-hufc-blue/10 p-1 sm:min-h-20 sm:p-1.5 lg:min-h-24 lg:p-2 ${
                    isToday ? 'bg-hufc-yellow/15' : 'bg-white'
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between gap-1">
                    <span
                      className={`inline-flex h-6 min-w-6 items-center justify-center font-display text-xs font-extrabold sm:h-7 sm:min-w-7 sm:text-sm lg:h-8 lg:min-w-8 lg:text-base ${
                        isToday
                          ? 'bg-hufc-yellow text-hufc-navy-deep'
                          : 'text-hufc-navy'
                      }`}
                    >
                      {day}
                    </span>
                  </div>

                  {/* Phone / tablet: compact in-cell events (full-width list below too) */}
                  <div className="flex flex-col gap-1 lg:hidden">
                    {dayEvents.map((event) => (
                      <div
                        key={event.id}
                        className="border-l-2 border-hufc-yellow bg-hufc-blue"
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedEvent(event)}
                          className="w-full px-1 py-1 text-left"
                        >
                          <span className="block font-display text-[0.58rem] font-bold leading-tight text-white sm:text-[0.65rem]">
                            {event.shortLabel}
                          </span>
                          <span className="mt-0.5 block font-sans text-[0.52rem] leading-tight text-white/90 sm:text-[0.6rem]">
                            {event.timeLabel}
                          </span>
                        </button>
                        <a
                          href={getGoogleCalendarUrl(event)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(clickEvent) => clickEvent.stopPropagation()}
                          className="block border-t border-white/20 px-1 py-1 font-sans text-[0.52rem] font-semibold leading-tight text-hufc-yellow no-underline sm:text-[0.6rem]"
                        >
                          Add to Calendar
                        </a>
                      </div>
                    ))}
                  </div>

                  {/* Desktop: full event blocks */}
                  <div className="hidden flex-col gap-1.5 lg:flex">
                    {dayEvents.map((event) => (
                      <div
                        key={event.id}
                        className="border-l-2 border-hufc-yellow bg-hufc-blue"
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedEvent(event)}
                          className="w-full px-1.5 py-1.5 text-left transition-colors duration-200 hover:bg-hufc-navy"
                        >
                          <span className="block font-display text-xs font-bold uppercase leading-tight tracking-wide text-white">
                            {event.shortLabel}
                          </span>
                          <span className="mt-0.5 block font-sans text-[0.7rem] leading-snug text-white/90">
                            {event.timeLabel}
                          </span>
                          <span className="mt-0.5 block font-sans text-[0.65rem] leading-snug text-white/75">
                            {event.locationName}
                          </span>
                        </button>
                        <a
                          href={getGoogleCalendarUrl(event)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(clickEvent) =>
                            clickEvent.stopPropagation()
                          }
                          className="block border-t border-white/20 px-1.5 py-1 font-sans text-[0.65rem] font-semibold tracking-wide text-hufc-yellow no-underline transition-colors duration-200 hover:bg-hufc-navy hover:text-white"
                        >
                          Add to Calendar
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {monthEvents.length > 0 && (
          <div className="mt-8 space-y-3 lg:hidden">
            <div>
              <h2 className={`m-0 ${headingClass} text-xl text-hufc-navy`}>
                {monthLabel} Events
              </h2>
              <p className="mt-2 mb-0 font-sans text-sm text-hufc-muted">
                Full details and calendar links for this month.
              </p>
            </div>
            <ul className="m-0 list-none space-y-3 p-0">
              {monthEvents.map((event) => (
                <li
                  key={event.id}
                  className="border-l-4 border-hufc-yellow bg-white p-4"
                >
                  <p className="m-0 font-display text-lg font-extrabold text-hufc-navy">
                    {event.name}
                  </p>
                  <p className="mt-1 mb-0 font-sans text-sm font-semibold text-hufc-blue-dark">
                    {event.dateLabel}
                  </p>
                  <p className="mt-0.5 mb-0 font-sans text-sm font-semibold text-hufc-navy">
                    {event.timeLabel}
                  </p>
                  <p className="mt-2 mb-0 font-sans text-sm text-hufc-muted">
                    {event.locationName}
                    <br />
                    {event.locationAddress}
                  </p>
                  <a
                    href={getGoogleCalendarUrl(event)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${outlineButtonClass} mt-3 w-full`}
                  >
                    Add to Calendar
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {selectedEvent && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-hufc-navy-deep/55 p-4"
          role="presentation"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-detail-title"
            className="w-full max-w-lg border-t-4 border-hufc-yellow bg-white p-6 shadow-xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className={`${eyebrowClass} text-hufc-blue-dark`}>Event Details</p>
                <h2
                  id="event-detail-title"
                  className={`m-0 ${headingClass} text-2xl text-hufc-navy sm:text-3xl`}
                >
                  {selectedEvent.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="inline-flex h-9 w-9 items-center justify-center border-2 border-hufc-blue/20 font-display text-lg font-bold text-hufc-navy transition-colors duration-200 hover:border-hufc-blue hover:text-hufc-blue"
                aria-label="Close event details"
              >
                ×
              </button>
            </div>

            <span className="mt-4 block h-1.5 w-16 bg-hufc-yellow" />

            <p className="mt-5 mb-0 font-sans text-base font-semibold text-hufc-blue-dark">
              {selectedEvent.dateLabel}
            </p>
            <p className="mt-1 mb-0 font-sans text-base font-semibold text-hufc-navy">
              {selectedEvent.timeLabel}
            </p>
            <p className={`mt-4 mb-0 ${bodyTextClass} text-hufc-muted`}>
              <span className="font-semibold text-hufc-navy">
                {selectedEvent.locationName}
              </span>
              <br />
              {selectedEvent.locationAddress}
            </p>
            <p className={`mt-4 mb-0 ${bodyTextClass} text-hufc-muted`}>
              {selectedEvent.description}
            </p>

            <a
              href={getGoogleCalendarUrl(selectedEvent)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${outlineButtonClass} mt-6`}
            >
              Add to Calendar
            </a>
          </div>
        </div>
      )}
    </section>
  )
}

export default Events
