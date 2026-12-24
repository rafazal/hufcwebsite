import TeamLineup from "../components/TeamLineup";
import { usePageMeta } from "../lib/usePageMeta";

function About() {
  usePageMeta({
    title: "About Us",
    description:
      "Meet the founder and board of directors behind Heroes United FC, an inclusive community soccer program that started at UT Dallas in 2022.",
  });
  return <TeamLineup />;
}

export default About;
