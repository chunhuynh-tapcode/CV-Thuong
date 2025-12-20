import { ArrowUpRight } from "lucide-react";

interface Props {
  project: {
    title: string;
    shortDesc: string;
    image: string;
    tags?: string[];
  };
  onClick: () => void;
}

export default function ProjectCard({ project, onClick }: Props) {
  const TAG_COLOR_MAP: Record<string, string> = {
    // Research type
    "research agency": "bg-blue-100 text-blue-700",
    "research in-house": "bg-indigo-100 text-indigo-700",
    "secondary research": "bg-sky-100 text-sky-700",

    // Methodology
    qualitative: "bg-emerald-100 text-emerald-700",
    quantitative: "bg-green-100 text-green-700",
    "text mining": "bg-purple-100 text-purple-700",
    "topic modelling": "bg-fuchsia-100 text-fuchsia-700",
    "sentiment analysis": "bg-pink-100 text-pink-700",

    // Strategy / business
    segmentation: "bg-orange-100 text-orange-700",
    "brand health track": "bg-teal-100 text-teal-700",
    "ad-hoc research": "bg-cyan-100 text-cyan-700",
    "project management": "bg-yellow-100 text-yellow-700",

    // Innovation
    "early-stage venture development": "bg-rose-100 text-rose-700",
    "AI–Human collaboration": "bg-violet-100 text-violet-700",
    "client-facing": "bg-lime-100 text-lime-700",
  };
  
  return (
    <div
      onClick={onClick}
      className="relative group cursor-pointer overflow-hidden rounded-xl border"
    >
      {/* Image */}
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex flex-col justify-between p-4">
        <div>
          {/* Title */}
          <h3 className="text-white text-xl font-semibold">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-gray-200 text-sm mt-1">
            {project.shortDesc}
          </p>

          {/* Tags */}
          {project.tags && (
            <div className="flex flex-wrap gap-2 mt-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className={`
                    px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm
                    ${TAG_COLOR_MAP[tag] || "bg-white/20 text-white"}
                  `}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Arrow */}
        <ArrowUpRight className="text-white w-6 h-6 self-end" />
      </div>
    </div>
  );
}
