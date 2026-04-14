"use client";

import { useEffect, useState } from "react";

import { mockProjects } from "../lib/mock-data";
import type { Project } from "../types/dashboard";

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    setProjects(mockProjects);
  }, []);

  return { projects };
}
