import { X } from "lucide-react";

interface Props {
  project: any;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  const TAG_COLOR_MAP: Record<string, string> = {
    "research agency": "bg-blue-100 text-blue-700",
    "research in-house": "bg-indigo-100 text-indigo-700",
    "secondary research": "bg-sky-100 text-sky-700",

    qualitative: "bg-emerald-100 text-emerald-700",
    quantitative: "bg-green-100 text-green-700",
    "text mining": "bg-purple-100 text-purple-700",
    "topic modelling": "bg-fuchsia-100 text-fuchsia-700",
    "sentiment analysis": "bg-pink-100 text-pink-700",

    segmentation: "bg-orange-100 text-orange-700",
    "brand health track": "bg-teal-100 text-teal-700",
    "ad-hoc research": "bg-cyan-100 text-cyan-700",
    "project management": "bg-yellow-100 text-yellow-700",

    "early-stage venture development": "bg-rose-100 text-rose-700",
    "AI–Human collaboration": "bg-violet-100 text-violet-700",
    "client-facing": "bg-lime-100 text-lime-700",
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-4"
      onClick={onClose}
    >
      {/* Modal */}
      <div
        className="bg-gray-50 rounded-2xl w-full max-w-5xl max-h-[85vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header (fixed) */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="text-lg font-semibold text-gray-900">
            {project.title}
          </h2>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto">
          {/* Image */}
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-56 object-cover"
          />

          <div className="p-6">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map((tag: string) => (
                <span
                  key={tag}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    TAG_COLOR_MAP[tag] || "bg-gray-100 text-gray-700"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Description */}
            <div className="space-y-5 text-gray-700 leading-relaxed text-[15px] mb-5">
              {Array.isArray(project.description)
                ? project.description.map(
                    (paragraph: string, index: number) => (
                      <p key={index}>{paragraph}</p>
                    )
                  )
                : <p>{project.description}</p>}
            </div>

            {project.gallery?.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.gallery.map((img: string, index: number) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-xl border border-gray-400 group"
                  >
                    <img
                      src={img}
                      alt={`Project image ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}

            <div className="text-l italic text-red-500 mt-2 mb-2">All data shown are anonymized and for visualization purposes only.</div>
          </div>        
        </div>
      </div>
    </div>
  );
}