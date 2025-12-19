import { Phone, Linkedin } from "lucide-react";

export default function Introduce() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center">
      <h1 className="text-5xl font-bold mb-4">
        Hi, I'm <span className="text-blue-600">Thương ngu</span>
      </h1>

      <p className="text-gray-600 max-w-xl">
        Frontend Developer focused on React & Next.js
      </p>

      <div className="flex gap-4 mt-6">
        <a
          target="_blank" 
          href="https://www.linkedin.com/in/thuongngu/"
          rel="noopener noreferrer"
          ><Linkedin className="w-6 h-6 cursor-pointer" /></a>
        <div className="flex items-center gap-2">
          <Phone className="w-6 h-6" />
          <span className="text-gray-600">+84 123 456 789 - Ottawa, Canada</span>
        </div>
      </div>
    </section>
  );
}