function TeamMember({ name, role, image, alt }) {
  return (
    <article className="flex flex-col items-center text-center sm:items-start sm:text-left">
      <img
        src={image}
        alt={alt || `${name}, ${role}`}
        className="mb-4 h-44 w-44 rounded-full object-cover ring-4 ring-hufc-yellow"
      />
      <h3 className="m-0 font-display text-xl font-bold tracking-tight text-hufc-navy">{role}</h3>
      <p className="mt-1 mb-0 font-sans text-sm font-normal text-hufc-muted">{name}</p>
    </article>
  )
}

export default TeamMember
