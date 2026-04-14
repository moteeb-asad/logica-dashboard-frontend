import dynamic from "next/dynamic";
import { Suspense } from "react";

import { ErrorBoundary } from "@/src/components/ui/ErrorBoundary";
import { DashboardProvider } from "../context/DashboardContext";
import ProgressBar from "../components/ProgressBar";
import {
  EditorPanelSkeleton,
  LeaderboardSkeleton,
  ProjectsListSkeleton,
} from "../components/Skeletons";

// Lazy load heavy list components
const ProjectsList = dynamic(() => import("../components/ProjectsList"), {
  loading: () => <ProjectsListSkeleton />,
  ssr: true,
});

const LeaderboardPanel = dynamic(
  () => import("../components/LeaderboardPanel"),
  {
    loading: () => <LeaderboardSkeleton />,
    ssr: true,
  },
);

const EditorPanel = dynamic(() => import("../components/EditorPanel"), {
  loading: () => <EditorPanelSkeleton />,
  ssr: true,
});

export default function MainScreen() {
  return (
    <DashboardProvider>
      <div className="flex-1 min-h-0 flex flex-col px-6 md:px-10 pt-10 -mt-10 md:mt-0 z-10">
        <ProgressBar />
        <div className="flex-1 min-h-0 flex flex-col md:flex-row gap-6 md:gap-10 w-full overflow-y-visible sm:overflow-hidden">
          <ErrorBoundary>
            <Suspense fallback={<ProjectsListSkeleton />}>
              <ProjectsList />
            </Suspense>
          </ErrorBoundary>
          <ErrorBoundary>
            <Suspense fallback={<EditorPanelSkeleton />}>
              <EditorPanel />
            </Suspense>
          </ErrorBoundary>
          <ErrorBoundary>
            <Suspense fallback={<LeaderboardSkeleton />}>
              <LeaderboardPanel />
            </Suspense>
          </ErrorBoundary>
        </div>
      </div>
    </DashboardProvider>
  );
}
