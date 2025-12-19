import { X } from "lucide-react";

interface Props {
  project: any;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4"
      onClick={onClose}
    >
      {/* Modal content */}
      <div
        className="bg-white rounded-xl max-w-2xl w-full overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-black cursor-pointer"
        >
          <X />
        </button>

        <img
          src={project.image}
          alt={project.title}
          className="w-full h-64 object-cover"
        />

        <div className="p-6">
          <h2 className="text-2xl font-bold mb-2">
            {project.title}
          </h2>
          <p className="text-gray-600">
            {project.description}
          </p>
        </div>
      </div>
    </div>
  );
}
