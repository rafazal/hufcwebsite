function PartnerLogo({ name, href, image }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-28 items-center justify-center border-hufc-blue/20 bg-white px-6 py-4 transition-colors duration-200 hover:bg-hufc-ice lg:border-r lg:last:border-r-0 max-lg:border-b max-lg:odd:border-r max-lg:odd:last:col-span-2 max-lg:odd:last:border-r-0"
      aria-label={name}
    >
      <img
        src={image}
        alt={`${name} Logo`}
        className="max-h-16 w-full object-contain"
      />
    </a>
  )
}

export default PartnerLogo
