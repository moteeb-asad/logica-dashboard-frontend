import LeaderboardPanel from "../components/LeaderboardPanel";
import ProgressBar from "../components/ProgressBar";
import ProjectsList from "../components/ProjectsList";

export default function MainScreen() {
  return (
    <>
      <div className="flex-1 min-h-0 flex flex-col px-6 md:px-10 pt-10 -mt-10 md:mt-0 z-10">
        <ProgressBar />
        <div className="flex-1 min-h-0 flex flex-col md:flex-row gap-6 md:gap-10 w-full overflow-y-visible sm:overflow-hidden">
          <ProjectsList />
          <LeaderboardPanel />
        </div>
      </div>
    </>
  );
}
