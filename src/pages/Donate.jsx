import BrandAccent from "../components/BrandAccent";
import CharityStackForm from "../components/CharityStackForm";
import {
  bodyTextClass,
  containerClass,
  eyebrowClass,
  headingClass,
  sectionClass,
} from "../lib/styles";

function Donate() {
  return (
    <section className={`${sectionClass} bg-hufc-ice`}>
      <div className={`${containerClass} flex flex-col items-center text-center`}>
        <p className={`${eyebrowClass} text-hufc-blue`}>
          <BrandAccent />
          Give Back
        </p>
        <h1
          className={`m-0 ${headingClass} text-3xl text-hufc-navy lg:text-5xl`}
        >
          Support Heroes United FC
        </h1>
        <span className="mt-4 block h-1.5 w-16 bg-hufc-yellow" />
        <p className={`mt-6 mb-0 max-w-xl ${bodyTextClass} text-hufc-muted`}>
          Your donation helps us create a supportive, inclusive soccer community
          where neurodivergent players can grow, make friends, and thrive on and
          off the field.
        </p>
        <p className={`mt-4 mb-0 max-w-xl ${bodyTextClass} text-hufc-muted`}>
          Gifts go toward equipment, field time, and the programs that make
          inclusive soccer possible for our players and families.
        </p>

        <div className="mt-10 w-full max-w-[24rem]">
          <CharityStackForm />
        </div>
      </div>
    </section>
  );
}

export default Donate;
