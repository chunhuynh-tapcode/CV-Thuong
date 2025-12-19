import {
  Laptop,
  Smartphone,
  Monitor,
} from "lucide-react";

const experiences = [
  {
    title: "Experience 1",
    description: "Description of the first experience.",
    icon: Laptop,
  },
  {
    title: "Experience 2",
    description: "Description of the second experience.",
    icon: Smartphone,
  },
  {
    title: "Experience 3",
    description: "Description of the third experience.",
    icon: Monitor,
  },
];

export default function Experiences() {
  return (
    <section className="py-24 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8">Experiences</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {experiences.map((experience, index) => (
          <div className="flex items-center p-8 bg-blue-600 rounded-2xl" key={index}>
            <experience.icon className="w-20 h-20 text-white mr-3" />
            <div key={index}>
              <h3 className="font-semibold text-white text-xl">
                {experience.title}
              </h3>
              <p className="text-blue-100">
                {experience.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}