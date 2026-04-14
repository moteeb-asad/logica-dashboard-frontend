"use client";

import { useProjects } from "../hooks/useProjects";

export default function ProjectsList() {
  const { projects } = useProjects();

  return (
    <>
      <div className="flex-[1.5] min-h-0 flex flex-col">
        <div className="flex-1 min-h-0 md:overflow-y-auto md:pr-10 custom-scrollbar space-y-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-[#99999926] p-5 rounded-[13px] border border-gray-100 shrink-0 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#0088CC]/20"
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
          ))}
        </div>
      </div>
    </>
  );
}
