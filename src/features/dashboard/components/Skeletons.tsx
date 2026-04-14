export function ProjectsListSkeleton() {
  return (
    <div className="flex-[1.5] min-h-0 flex flex-col">
      <div className="flex-1 min-h-0 md:overflow-y-auto md:pr-10 space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-gray-100 p-5 rounded-[13px] border border-gray-100 animate-pulse"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-gray-200" />
              <div className="h-5 w-40 bg-gray-200 rounded" />
            </div>
            <div className="h-3 w-full bg-gray-200 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function LeaderboardSkeleton() {
  return (
    <div className="flex-1 flex flex-col leaderboard-bg rounded-t-[40px] md:mx-0 p-5 md:p-7 items-center shrink-0 min-h-[500px] md:min-h-0 max-w-full overflow-hidden">
      <div className="border-[1px] border-[#F3A222]/50 rounded-xl px-8 xl:px-28 py-2 mb-6">
        <div className="h-8 w-32 bg-white/20 rounded animate-pulse" />
      </div>
      <div className="w-full flex-1 space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="bg-white/80 rounded-[18px] py-3 px-6 flex items-center justify-between animate-pulse"
          >
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-gray-200" />
              <div className="w-8 h-8 rounded-full bg-gray-200" />
              <div className="h-4 w-28 bg-gray-200 rounded" />
            </div>
            <div className="h-4 w-12 bg-gray-200 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function EditorPanelSkeleton() {
  return (
    <div className="flex-1 min-h-0 flex flex-col bg-gray-50 rounded-xl border border-gray-200 p-6 animate-pulse">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gray-200" />
        <div>
          <div className="h-5 w-32 bg-gray-200 rounded mb-1" />
          <div className="h-3 w-24 bg-gray-200 rounded" />
        </div>
      </div>
      <div className="h-4 w-full bg-gray-200 rounded mb-2" />
      <div className="h-4 w-3/4 bg-gray-200 rounded mb-4" />
      <div className="flex-1 space-y-2">
        <div className="h-16 w-full bg-gray-200 rounded" />
        <div className="h-16 w-full bg-gray-200 rounded" />
      </div>
    </div>
  );
}
