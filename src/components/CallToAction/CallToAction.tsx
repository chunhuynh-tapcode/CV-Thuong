import { aboutMe } from "./about.data";
import {
  MapPin
} from "lucide-react";

export default function AboutCTA() {
  return (
    <section id="about" className="pt-12">
      <div className="max-w-4xl mx-auto gap-12 items-center border-t border-b border-gray-500 py-8">
        {/* CTA */}
        <div className="text-gray-700 rounded-2xl">
          <div className="flex justify-between">
            <h3 className="text-3xl font-bold mb-4">
              HOW I CREATE VALUE
            </h3>

            <a
              target="_blank"
              rel="noreferrer"
              href="/CV.pdf"
              className="border border-gray-500 px-4 py-3 rounded-lg hover:bg-gray-400 hover:text-white transition"
            >
              Download CV
            </a>
          </div>

          <p className="text-gray-600 my-6">
            A market research professional with 4 years of experience across agency and client-side roles in MNC corporate environments, I bring a fresh international perspective into the Canadian market. Combines rigorous research thinking with text mining and AI-assisted analysis to uncover timely, insight-rich understanding beyond traditional metrics.
            <br />
            If you are looking for someone who can translate complex market signals into clear, actionable direction, I would be excited to contribute.
          </p>

          <div className="mt-6">
            <div className="flex items-center justify-between gap-4">
              <a className=" border border-gray-500 hover:bg-gray-400 hover:text-white p-4 rounded-xl" target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/thuongthuong/">
                Let's connect!
              </a>

              <div>
                <MapPin className="inline-block mr-1 mb-1" size={16} />
                 Ottawa, Canada
              </div>

              <div>
                <span className="font-semibold mr-1">Phone:</span>
                +1 613 698 0890
              </div>

              <div>
                <span className="font-semibold mr-1">Email:</span>
                ththuong1304@gmail.com
              </div>
            </div>           
          </div>
        </div>
      </div>
    </section>
  );
}
