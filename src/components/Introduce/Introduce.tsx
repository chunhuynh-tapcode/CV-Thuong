import {
  LaptopMinimal,
  ChartLine,
  Handshake,
} from "lucide-react";

const experiences = [
  {
    title: "Business Insight",
    description: "Interpreting market dynamics through a business lens and connecting market signals to commercial outcomes, with experience across FMCG, retail, and real estate.",
    icon: LaptopMinimal,
  },
  {
    title: "Market Research",
    description: "Delivering end-to-end market research across diverse methods and data sources, enhanced by AI, from study design and project management to insight-driven reporting.",
    icon: ChartLine,
  },
  {
    title: "Problem-Led Solution",
    description: "Partnering with stakeholders and clients to identify needs and constraints, then designing research solutions that optimize cost, scope, and time.",
    icon: Handshake,
  },
];

export default function Introduce() {
  return (
    <section className="relative">
      {/* HERO SECTION */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/pic-1.jpg')" }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Hero content */}
        <div className="relative z-10 max-w-6xl text-center px-6">
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight mb-6">
            Making data meaningful through market and consumer understanding
          </h1>

          <p className="text-white/90 text-xl md:text-2xl italic mb-10">
            Emmy Tran – Market Research & Consumer Insight
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#projects"
              className="px-8 py-3 rounded-full border-2 border-white text-white font-medium
                         hover:bg-white hover:text-black transition"
            >
              Take a look at my work
            </a>

            <a
              href="#about"
              className="px-8 py-3 rounded-full border-2 border-white text-white font-medium
                         hover:bg-white hover:text-black transition"
            >
              About me
            </a>
          </div>
        </div>
      </div>

      {/* EXPERIENCES – FLOATING */}
      <div className="relative z-20 -mt-26">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-3 gap-6">
          {experiences.map((experience, index) => (
            <div
              key={index}
              className="flex items-start p-8 bg-[#DBDBDB] rounded-2xl shadow-lg"
            >
              <experience.icon className="w-14 h-14 text-gray-700 mr-4 shrink-0" />

              <div>
                <h3 className="font-semibold text-gray-700 text-xl mb-2">
                  {experience.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {experience.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
