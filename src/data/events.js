const LOCATION_NAME = 'My Possibilities Soccer Fields'
const LOCATION_ADDRESS = '3601 Mapleshade Ln, Plano, TX 75075'

const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]

const MONTHS = [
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

function pad(value) {
  return String(value).padStart(2, '0')
}

function formatDateLabel(year, month, day) {
  const date = new Date(year, month - 1, day)
  return `${WEEKDAYS[date.getDay()]}, ${MONTHS[month - 1]} ${day}, ${year}`
}

function createEvent({
  id,
  name,
  shortLabel,
  year,
  month,
  day,
  startHour,
  startMinute,
  endHour,
  endMinute,
  timeLabel,
  timeShort,
  description,
}) {
  const start = `${year}${pad(month)}${pad(day)}T${pad(startHour)}${pad(startMinute)}00`
  const end = `${year}${pad(month)}${pad(day)}T${pad(endHour)}${pad(endMinute)}00`

  return {
    id,
    name,
    shortLabel,
    dateLabel: formatDateLabel(year, month, day),
    timeLabel,
    timeShort,
    locationName: LOCATION_NAME,
    locationAddress: LOCATION_ADDRESS,
    description,
    start,
    end,
  }
}

const practiceDates = [
  [2026, 9, 28],
  [2026, 10, 5],
  [2026, 10, 12],
  [2026, 10, 19],
  [2026, 10, 26],
  [2026, 11, 2],
  [2026, 11, 9],
  [2026, 11, 16],
]

const gameDates = [
  {
    date: [2026, 10, 3],
    id: 'game-oct-3-clinic',
    name: 'NTUSL Game Day · FC Dallas Foundation Community Clinic',
    shortLabel: 'Clinic',
    description:
      'NTUSL game day featuring the FC Dallas Foundation Community Clinic.',
  },
  {
    date: [2026, 10, 10],
    id: 'game-oct-10',
    name: 'NTUSL Game Day',
    shortLabel: 'Game',
    description:
      'North Texas Unified Soccer League game day for Heroes United FC.',
  },
  {
    date: [2026, 10, 17],
    id: 'game-oct-17',
    name: 'NTUSL Game Day',
    shortLabel: 'Game',
    description:
      'North Texas Unified Soccer League game day for Heroes United FC.',
  },
  {
    date: [2026, 10, 24],
    id: 'game-oct-24',
    name: 'NTUSL Game Day',
    shortLabel: 'Game',
    description:
      'North Texas Unified Soccer League game day for Heroes United FC.',
  },
  {
    date: [2026, 10, 31],
    id: 'game-oct-31',
    name: 'NTUSL Game Day',
    shortLabel: 'Game',
    description:
      'North Texas Unified Soccer League game day for Heroes United FC.',
  },
  {
    date: [2026, 11, 7],
    id: 'game-nov-7',
    name: 'NTUSL Game Day',
    shortLabel: 'Game',
    description:
      'North Texas Unified Soccer League game day for Heroes United FC.',
  },
  {
    date: [2026, 11, 14],
    id: 'game-nov-14',
    name: 'NTUSL Game Day',
    shortLabel: 'Game',
    description:
      'North Texas Unified Soccer League game day for Heroes United FC.',
  },
  {
    date: [2026, 11, 21],
    id: 'game-nov-21-finals',
    name: 'NTUSL Finals',
    shortLabel: 'Finals',
    description: 'NTUSL Finals for Heroes United FC.',
  },
]

const practiceEvents = practiceDates.map(([year, month, day]) =>
  createEvent({
    id: `practice-${MONTHS[month - 1].slice(0, 3).toLowerCase()}-${day}`,
    name: 'NTUSL Open Practice',
    shortLabel: 'Practice',
    year,
    month,
    day,
    startHour: 17,
    startMinute: 0,
    endHour: 18,
    endMinute: 0,
    timeLabel: '5:00 PM – 6:00 PM',
    timeShort: '5:00 PM',
    description:
      'Open practice for all NTUSL teams. Join Heroes United FC for drills, teamwork, and skill building.',
  }),
)

const gameEvents = gameDates.map((game) => {
  const [year, month, day] = game.date
  return createEvent({
    id: game.id,
    name: game.name,
    shortLabel: game.shortLabel,
    year,
    month,
    day,
    startHour: 8,
    startMinute: 0,
    endHour: 10,
    endMinute: 0,
    timeLabel: '8:00 AM – 10:00 AM',
    timeShort: '8:00 AM',
    description: game.description,
  })
})

export const events = [...practiceEvents, ...gameEvents].sort((a, b) =>
  a.start.localeCompare(b.start),
)

export function getEventDateKey(event) {
  return `${event.start.slice(0, 4)}-${event.start.slice(4, 6)}-${event.start.slice(6, 8)}`
}

export function getGoogleCalendarUrl(event) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.name,
    dates: `${event.start}/${event.end}`,
    ctz: 'America/Chicago',
    location: `${event.locationName}, ${event.locationAddress}`,
    details: event.description,
  })

  return `https://calendar.google.com/calendar/render?${params.toString()}`
}
