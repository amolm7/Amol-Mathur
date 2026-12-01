import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { MoreProjects } from "@/components/sections/MoreProjects";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { Leadership } from "@/components/sections/Leadership";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <MoreProjects />
      <Education />
      <Skills />
      <Leadership />
    </>
  );
}
