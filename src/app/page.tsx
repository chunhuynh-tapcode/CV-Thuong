import Introduce from "@/components/Introduce/Introduce";
import Partner from "@/components/Partners/Partners";
import Experiences from "@/components/Experience/Experiences";
import Projects from "@/components/Project/Projects";
import References from "@/components/References/References";
import CallToAction from "@/components/CallToAction/CallToAction";

export default function Home() {
  return (
    <>
      <main className="bg-gray-50">
        <section id="introduce">
          <Introduce />
        </section>

        <section id="experience">
          <Experiences />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="partners">
          <Partner />
        </section> 

        <section id="references">
          <References />
        </section>

        <section id="call-to-action">
          <CallToAction />
        </section>
      </main>
    </>
  );
}