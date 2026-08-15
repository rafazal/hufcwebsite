import FAQ from "../components/FAQ";
import PartnerLogo from "../components/PartnerLogo";
import BrandAccent from "../components/BrandAccent";
import HeroGallery from "../components/HeroGallery";
import { partners } from "../data/partners";
import {
  bodyTextClass,
  containerClass,
  eyebrowClass,
  headingClass,
  heroOutlineButtonClass,
  primaryButtonClass,
  sectionClass,
} from "../lib/styles";

const GIVEPULSE_URL =
  "https://www.givepulse.com/group/1433648-Heroes-United-FC";

function Home() {
  return (
    <>
      <section
        id="hero"
        className="relative flex min-h-[56vh] items-center overflow-hidden lg:min-h-[62vh]"
      >
        <HeroGallery />

        <div className={`relative z-10 ${containerClass} py-10 lg:py-14`}>
          <div className="max-w-3xl border-l-4 border-hufc-yellow pl-5 sm:pl-7">
            <p className={`${eyebrowClass} text-hufc-yellow`}>
              <BrandAccent light />
              Community Soccer
            </p>
            <h1
              className={`m-0 ${headingClass} text-4xl leading-none text-white sm:text-5xl lg:text-6xl`}
            >
              Uniting Neurodivergent Individuals Through Soccer
            </h1>
            <p className={`mt-5 mb-0 max-w-xl ${bodyTextClass} text-white/90`}>
              Creating a supportive and inclusive environment for players to
              thrive both on and off the field
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={GIVEPULSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={primaryButtonClass}
              >
                Volunteer Sign-Up
              </a>
              <a href="#what-are-we" className={heroOutlineButtonClass}>
                Learn More
              </a>
            </div>
          </div>
        </div>

        <div className="absolute right-0 bottom-0 left-0 flex h-2">
          <div className="w-2/3 bg-hufc-blue" />
          <div className="w-1/3 bg-hufc-yellow" />
        </div>
      </section>

      <section id="what-are-we" className={`${sectionClass} bg-white`}>
        <div
          className={`${containerClass} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}
        >
          <div>
            <p className={`${eyebrowClass} text-hufc-blue`}>
              <img src="/images/soccerball.png" alt="" className="h-4 w-4" />
              The Club
            </p>
            <h2
              className={`m-0 ${headingClass} text-3xl text-hufc-navy lg:text-4xl`}
            >
              What Are We?
            </h2>
            <span className="mt-4 block h-1.5 w-16 bg-hufc-yellow" />
            <ul
              className={`mt-6 max-w-xl list-disc space-y-4 pl-6 ${bodyTextClass} text-hufc-muted marker:text-hufc-yellow`}
            >
              <li>
                Heroes United FC is a community-based soccer organization
                dedicated to creating inclusive opportunities for children of
                all abilities to learn, grow, and thrive through the power of
                sports. We believe in teamwork, friendship, and fun—and our goal
                is to foster an environment where every child feels supported,
                included, and empowered both on and off the field.
              </li>
              <li>
                We proudly partner with Small Goal Soccer, My Possibilities, and
                the Down Syndrome Guild to ensure our programs are accessible,
                inclusive, and impactful. Through collaborations like these,
                we’re able to provide meaningful soccer experiences that build
                confidence, encourage connection, and celebrate every child’s
                unique abilities.
              </li>
              <li>
                Through initiatives like the Unified Soccer League, Heroes
                United FC brings together volunteers, players, and families to
                build lasting connections and promote physical activity,
                self-esteem, and community spirit.
              </li>
            </ul>
          </div>
          <div className="relative lg:-mr-8">
            <div
              className="absolute -top-4 -right-4 hidden h-24 w-24 rounded-full border-4 border-hufc-yellow lg:block"
              aria-hidden="true"
            />
            <img
              src="/images/hufcwaw.png"
              alt="Heroes United FC community at a North Texas Unified Soccer League event"
              className="relative h-72 w-full object-cover sm:h-96 lg:h-[28rem]"
            />
            <div className="absolute bottom-0 left-0 h-2 w-1/2 bg-hufc-blue" />
          </div>
        </div>
      </section>

      <section id="our-purpose" className={`${sectionClass} bg-hufc-ice`}>
        <div
          className={`${containerClass} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}
        >
          <div>
            <p className={`${eyebrowClass} text-hufc-blue`}>
              <img src="/images/heart.png" alt="" className="h-4 w-4" />
              Why We Play
            </p>
            <h2
              className={`m-0 ${headingClass} text-3xl text-hufc-navy lg:text-4xl`}
            >
              Our Purpose
            </h2>
            <span className="mt-4 block h-1.5 w-16 bg-hufc-yellow" />
            <ul
              className={`mt-6 max-w-xl list-disc space-y-4 pl-6 ${bodyTextClass} text-hufc-muted marker:text-hufc-yellow`}
            >
              <li>
                Heroes United FC will serve as a strong community open to all
                neurodivergent individuals to unite together in their common
                love for soccer, and help each other grow their passion for the
                sport.
              </li>
              <li>
                During the program, they will make new friends that will join
                them along their journey to becoming soccer superstars.
              </li>
              <li>
                Whether it be through practice drills or running games, soccer
                is a great medium for participants to create new social
                connections and strengthen their physical health.
              </li>
              <li>
                We look forward to building a huge community of soccer fans
                dedicated to growing the game for others.
              </li>
            </ul>
          </div>
          <div className="relative lg:order-first lg:-ml-8">
            <div
              className="absolute -bottom-4 -left-4 hidden h-20 w-20 border-4 border-hufc-blue lg:block"
              aria-hidden="true"
            />
            <img
              src="/images/hufc-drill.jpg"
              alt="Heroes United FC players during a practice drill"
              className="relative h-72 w-full object-cover sm:h-96 lg:h-[28rem]"
            />
            <div className="absolute right-0 bottom-0 h-2 w-1/2 bg-hufc-yellow" />
          </div>
        </div>
      </section>

      <FAQ />

      <section id="our-partners" className={`${sectionClass} bg-white`}>
        <div className={containerClass}>
          <p className={`${eyebrowClass} text-hufc-blue`}>
            <BrandAccent />
            On Our Team
          </p>
          <h2
            className={`m-0 ${headingClass} text-3xl text-hufc-navy lg:text-4xl`}
          >
            Our Partners
          </h2>
          <span className="mt-4 block h-1.5 w-16 bg-hufc-yellow" />
          <p
            className={`mt-4 mb-10 max-w-2xl ${bodyTextClass} text-hufc-muted`}
          >
            Proudly working alongside organizations that share our commitment to
            inclusive communities.
          </p>
          <div className="grid grid-cols-2 border-y-2 border-hufc-blue sm:grid-cols-4">
            {partners.map((partner) => (
              <PartnerLogo key={partner.name} {...partner} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
