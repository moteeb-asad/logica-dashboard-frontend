"use client";

import { memo, useCallback } from "react";

import { useSelectedProject } from "../context/DashboardContext";
import { useProjects } from "../hooks/useProjects";
import type { Project } from "../types/dashboard";

// Memoized card component - only re-renders when project data or selection changes
const ProjectCard = memo(function ProjectCard({
  project,
  isSelected,
  onSelect,
}: {
  project: Project;
  isSelected: boolean;
  onSelect: (project: Project) => void;
}) {
  return (
    <div
      onClick={() => onSelect(project)}
      className={`bg-[#99999926] p-5 rounded-[13px] border shrink-0 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg cursor-pointer ${
        isSelected
          ? "border-[#0088CC] ring-2 ring-[#0088CC]/20"
          : "border-gray-100 hover:border-[#0088CC]/20"
      }`}
    >
      <div className="flex items-center gap-3 mb-1">
        <img
          src="/user.jpg"
          className="w-8 h-8 rounded-full object-cover border-2 border-[#0088CC]/20"
          alt="Admin Icon"
        />
        <h3 className="text-[18px] font-[900] text-[#0088CC]">
          {project.title}
        </h3>
      </div>
      <p className="text-[12px] text-gray-400 font-bold leading-tight">
        {project.description}
      </p>
    </div>
  );
});

export default function ProjectsList() {
  const { projects } = useProjects();
  const { selectedProject, selectProject } = useSelectedProject();

  const handleSelect = useCallback(
    (project: Project) => {
      selectProject(project);
    },
    [selectProject],
  );

  return (
    <>
      <div className="flex-[1.5] min-h-0 flex flex-col">
        <div className="flex-1 min-h-0 md:overflow-y-auto md:pr-10 custom-scrollbar space-y-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isSelected={selectedProject?.id === project.id}
              onSelect={handleSelect}
            />
          ))}
        </div>
      </div>
    </>
  );
}
