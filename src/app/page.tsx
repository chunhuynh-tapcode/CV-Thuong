import Introduce from "@/components/Introduce/Introduce";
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

        <section id="projects">
          <Projects />
        </section>

        <section id="call-to-action">
          <CallToAction />
        </section>

        <section id="references">
          <References />
        </section>
      </main>
    </>
  );
}