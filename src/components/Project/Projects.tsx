"use client";

import { useState } from "react";
import { projects } from "./projects.data";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function Products() {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  return (
    <section id="projects" className="pt-12 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-10">PROJECTS</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onClick={() => setSelectedProject(project)}
          />
        ))}
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
