import { aboutMe } from "./about.data";

export default function AboutCTA() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        {/* About me */}
        <div>
          <h2 className="text-3xl font-bold mb-4">
            How I create value
          </h2>

          <p className="text-gray-600 leading-relaxed mb-6 whitespace-pre-line">
            {aboutMe.description}
          </p>

          <ul className="space-y-2">
            {aboutMe.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="bg-blue-600 text-white rounded-2xl p-8 shadow-xl">
          <h3 className="text-2xl font-bold mb-4">
            Let’s work together 🚀
          </h3>

          <p className="text-blue-100 mb-6">
            Looking for a frontend developer to bring your ideas to life?
            Let’s talk about your project.
          </p>

          <div className="flex gap-4">
            <a
              href="#contact"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Contact Me
            </a>

            <a
              href="/TranThuongThuong-CV.pdf"
              className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
