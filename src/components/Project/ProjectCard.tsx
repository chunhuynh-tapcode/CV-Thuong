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
  const TAG_COLORS: Record<string, string> = {
    "Next.js": "bg-purple-500 text-white",
    "TailwindCSS": "bg-green-500 text-white",
    "TypeScript": "bg-blue-500 text-white",
    Healthcare: "bg-red-500 text-white"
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
        className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-110"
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
                    ${TAG_COLORS[tag] || "bg-white/20 text-white"}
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
