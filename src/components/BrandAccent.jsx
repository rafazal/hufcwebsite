function BrandAccent({ light = false }) {
  return (
    <span
      className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 ${
        light ? 'border-hufc-yellow' : 'border-hufc-blue'
      }`}
      aria-hidden="true"
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          light ? 'bg-hufc-yellow' : 'bg-hufc-yellow'
        }`}
      />
    </span>
  )
}

export default BrandAccent
