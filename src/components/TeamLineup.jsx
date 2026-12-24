import TeamMember from "./TeamMember";
import { boardMembers, founder, founderQuote } from "../data/team";
import {
  bodyTextClass,
  containerClass,
  eyebrowClass,
  headingClass,
} from "../lib/styles";

function SectionHeading({ eyebrow, children, as: Tag = "h2", center = false }) {
  return (
    <div className={center ? "flex flex-col items-center text-center" : ""}>
      <p className={`${eyebrowClass} text-hufc-blue-dark`}>
        {eyebrow}
      </p>
      <Tag className={`m-0 ${headingClass} text-3xl text-hufc-navy lg:text-4xl`}>
        {children}
      </Tag>
      <span className="mt-4 block h-1.5 w-16 bg-hufc-yellow" />
    </div>
  );
}

function FounderSpotlight() {
  return (
    <article className="flex overflow-hidden bg-hufc-navy text-white shadow-[0_14px_36px_-16px_rgba(9,85,147,0.55)]">
      <div className="relative hidden w-44 shrink-0 sm:block lg:w-56">
        <img
          src={founder.image}
          alt={`${founder.name}, ${founder.role} of Heroes United FC`}
          className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
        />
      </div>

      <div className="flex flex-1 flex-col justify-center border-l-4 border-hufc-yellow p-6 sm:p-8 lg:px-10">
        <blockquote className="m-0 font-display text-xl leading-snug font-bold lg:text-2xl">
          <span className="text-hufc-yellow" aria-hidden="true">&ldquo;</span>
          {founderQuote}
          <span className="text-hufc-yellow" aria-hidden="true">&rdquo;</span>
        </blockquote>

        <div className="mt-5 flex items-center gap-3">
          <img
            src={founder.image}
            alt=""
            className="h-12 w-12 shrink-0 rounded-full object-cover object-[center_35%] sm:hidden"
          />
          <div>
            <p className="m-0 font-display text-lg font-extrabold tracking-wide uppercase">
              {founder.name}
            </p>
            <p className="m-0 font-display text-xs font-bold tracking-[0.18em] text-hufc-yellow uppercase">
              {founder.role}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

function TeamLineup() {
  return (
    <section
      id="key-people"
      className="bg-hufc-ice pt-8 pb-14 lg:pt-10 lg:pb-16"
    >
      <div className={containerClass}>
        <SectionHeading eyebrow="About Us" as="h1" center>
          Meet the Team
        </SectionHeading>
        <p className={`mx-auto mt-4 mb-0 max-w-3xl text-center ${bodyTextClass} text-hufc-muted`}>
          Heroes United FC started in 2022 at The University of Texas at Dallas
          with a simple idea: everyone deserves a place on the field. These are
          the people working to keep growing the game.
        </p>

        <div className="mx-auto mt-8 max-w-5xl">
          <FounderSpotlight />
        </div>

        <div className="mt-10 lg:mt-12">
          <SectionHeading eyebrow="The Team" center>
            Board of Directors
          </SectionHeading>
        </div>

        <div
          className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-x-5 gap-y-8 md:max-w-3xl md:grid-cols-4 lg:gap-x-6"
          role="list"
          aria-label="Heroes United FC board members"
        >
          {boardMembers.map((member) => (
            <TeamMember key={member.role} {...member} className="w-full" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TeamLineup;
