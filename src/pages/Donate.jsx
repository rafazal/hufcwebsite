import CharityStackForm from "../components/CharityStackForm";
import {
  bodyTextClass,
  containerClass,
  eyebrowClass,
  headingClass,
} from "../lib/styles";
import { usePageMeta } from "../lib/usePageMeta";

function Donate() {
  usePageMeta({
    title: "Donate",
    description:
      "Support inclusive soccer in North Texas. Donations to Heroes United FC fund equipment, field time, and programs for neurodivergent athletes.",
  });
  return (
    <section className="bg-hufc-ice pt-8 pb-16 lg:pt-12 lg:pb-24">
      <div
        className={`${containerClass} flex flex-col items-center text-center`}
      >
        <p className={`${eyebrowClass} text-hufc-blue-dark`}>
          Give Back
        </p>
        <h1
          className={`m-0 ${headingClass} text-3xl text-hufc-navy lg:text-5xl`}
        >
          Support Heroes United FC
        </h1>
        <span className="mt-4 block h-1.5 w-16 bg-hufc-yellow" />
        <p className={`mt-5 mb-0 max-w-xl ${bodyTextClass} text-hufc-muted`}>
          Every gift, big or small, helps Heroes United FC keep growing. Thank
          you for supporting our players, families, and volunteers.
        </p>

        <div className="mt-4 w-full max-w-[24rem]">
          <CharityStackForm />
        </div>

        <p className={`mt-8 mb-0 max-w-xl ${bodyTextClass} text-hufc-muted`}>
          Gifts go toward equipment, field time, and the programs that make
          inclusive soccer possible for our players and families.
        </p>
      </div>
    </section>
  );
}

export default Donate;
