import TeamMember from "../components/TeamMember";
import BrandAccent from "../components/BrandAccent";
import { teamMembers } from "../data/team";
import {
  containerClass,
  eyebrowClass,
  headingClass,
  sectionClass,
} from "../lib/styles";

function About() {
  return (
    <>
      <section
        id="about"
        className="relative flex min-h-[520px] items-center overflow-hidden lg:min-h-[600px]"
      >
        <img
          src="/images/hufc_gallery2.JPG"
          alt="Heroes United FC team standing together on the soccer field"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-hufc-navy-deep/80 via-black/50 to-transparent" />
        <div className={`relative z-10 ${containerClass} py-20`}>
          <div className="max-w-3xl border-l-4 border-hufc-yellow pl-5 sm:pl-7">
            <p className={`${eyebrowClass} text-hufc-yellow`}>
              <BrandAccent light />
              Our Mission
            </p>
            <p
              className={`m-0 ${headingClass} text-2xl leading-snug text-white sm:text-3xl lg:text-[2.15rem]`}
            >
              &quot;Our mission is to give neurodivergent individuals the
              opportunity to experience the beautiful game in a fun and
              supportive environment that encourages them to stay active and
              promotes physical and emotional health.&quot;
            </p>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 left-0 flex h-2">
          <div className="w-2/3 bg-hufc-blue" />
          <div className="w-1/3 bg-hufc-yellow" />
        </div>
      </section>

      <section id="key-people" className={`${sectionClass} bg-white`}>
        <div className={containerClass}>
          <p className={`${eyebrowClass} text-hufc-blue`}>
            <BrandAccent />
            The Squad
          </p>
          <h2
            className={`m-0 ${headingClass} text-3xl text-hufc-navy lg:text-4xl`}
          >
            Our Team
          </h2>
          <span className="mt-4 mb-12 block h-1.5 w-16 bg-hufc-yellow" />
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <TeamMember key={member.role} {...member} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="training-manual"
        className={`${sectionClass} bg-hufc-navy text-white`}
      >
        <div className={containerClass}>
          <p className={`${eyebrowClass} text-hufc-yellow`}>
            <BrandAccent light />
            Playbook
          </p>
          <h2 className={`m-0 ${headingClass} text-3xl lg:text-4xl`}>
            Training Manual
          </h2>
          <span className="mt-4 block h-1.5 w-16 bg-hufc-yellow" />
          <p className="mt-4 mb-10 max-w-2xl text-white/80">
            Browse through our training manual below to learn more about our
            mission, volunteer responsibilities, and how you can make an impact!
          </p>
          <div className="border-t-4 border-hufc-yellow bg-white">
            <iframe
              title="Heroes United FC Training Manual"
              src="https://drive.google.com/file/d/19VWDWoRfXFX5TWCFhe3jAvirrYf77gq5/preview"
              className="h-[420px] w-full border-0 sm:h-[560px] lg:h-[640px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
