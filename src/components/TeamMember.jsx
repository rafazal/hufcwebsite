function TeamMember({
  name,
  role,
  image,
  alt,
  className = "w-[9.25rem] shrink-0 sm:w-[10rem] lg:w-[10.5rem] xl:w-[11rem]",
}) {
  return (
    <article className={`group ${className}`} role="listitem">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm shadow-[0_6px_20px_-6px_rgba(9,85,147,0.28)] transition duration-300 ease-out group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        <img
          src={image}
          alt={alt || `${name}, ${role}`}
          className="absolute inset-0 h-full w-full object-cover object-[center_20%] transition duration-300 ease-out group-hover:brightness-[1.03] motion-reduce:transition-none"
        />
        <div
          className="pointer-events-none absolute inset-0 rounded-sm bg-hufc-navy/0 transition duration-300 group-hover:bg-hufc-navy/10 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </div>

      <div
        className="relative z-10 -mt-5 ml-0.5 w-[calc(100%-0.25rem)] transition duration-300 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
        style={{
          clipPath:
            "polygon(0 0, calc(100% - 1.125rem) 0, 100% 1.125rem, 100% 100%, 0 100%)",
        }}
      >
        <div className="relative bg-hufc-navy px-3 pb-3 pt-2.5 sm:px-3.5 sm:pb-3.5 sm:pt-3">
          <span
            className="absolute top-0 left-0 h-full w-1 bg-hufc-yellow transition duration-300 group-hover:w-1.5 group-hover:bg-[#ffe066] motion-reduce:transition-none"
            aria-hidden="true"
          />

          <p className="m-0 pl-2 font-display text-[0.62rem] font-bold uppercase leading-none tracking-[0.18em] text-hufc-yellow sm:text-[0.68rem]">
            {role}
          </p>
          <p className="mt-1.5 mb-0 min-h-[2.35rem] pl-2 font-display text-sm font-extrabold uppercase leading-snug tracking-wide text-white sm:min-h-[2.5rem] sm:text-base">
            {name}
          </p>

          <span
            className="absolute -bottom-px -left-1.5 h-1 w-[calc(100%+0.75rem)] bg-hufc-yellow transition duration-300 group-hover:h-1.5 group-hover:w-[calc(100%+1rem)] group-hover:bg-[#ffe066] motion-reduce:transition-none"
            aria-hidden="true"
          />
        </div>
      </div>
    </article>
  );
}

export default TeamMember;
