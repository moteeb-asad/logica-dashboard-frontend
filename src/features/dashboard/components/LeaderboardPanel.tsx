"use client";

import { useLeaderboard } from "../hooks/useLeaderboard";

function getRankBadgeStyle(rank: number) {
  if (rank === 1) return "border-yellow-500 text-yellow-600";
  if (rank === 2) return "border-gray-400 text-gray-500";
  return "border-orange-400 text-orange-500";
}

function getStars(rank: number) {
  const starCounts: Record<number, number> = { 1: 5, 2: 4, 3: 3, 4: 3 };
  return starCounts[rank] ?? 3;
}

export default function LeaderboardPanel() {
  const { leaderboard } = useLeaderboard();

  return (
    <div className="flex-1 flex flex-col leaderboard-bg rounded-t-[40px] md:mx-0 p-5 md:p-7 items-center shrink-0 min-h-[500px] md:min-h-0max-w-full overflow-hidden">
      <div className="border-[1px] border-[#F3A222] rounded-xl px-8 xl:px-28 py-2 mb-6 text-center shrink-0">
        <h2 className="text-md md:text-3xl font-bold font-[500] text-white tracking-[0.1em] uppercase">
          LEADBOARD
        </h2>
      </div>

      <div className="w-full flex-1 space-y-3 overflow-y-auto custom-scrollbar pr-1 pb-4">
        {leaderboard.map((entry, index) => {
          const rank = index + 1;
          const isWinner = rank === 1;

          return (
            <div
              key={entry.id}
              className="bg-white rounded-[18px] py-3 px-6 flex items-center justify-between shadow-md shrink-0"
            >
              <div className="flex items-center gap-2">
                <div
                  className={`w-5 h-5 mr-2 flex items-center justify-center rounded-full border text-[10px] font-bold ${getRankBadgeStyle(rank)}`}
                >
                  {rank}
                </div>
                <div className="flex items-center gap-3">
                  {isWinner ? (
                    <div className="relative w-8 h-8 shrink-0">
                      <div className="w-full h-full bg-[#3B82F6]/20 rounded-full border-2 border-white flex items-center justify-center overflow-hidden">
                        <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                          <i className="fas fa-crown text-white text-[8px]"></i>
                        </div>
                      </div>
                      <div className="absolute -bottom-1 -left-1 -right-1 bg-red-500 text-white text-[5px] font-black py-0.5 rounded text-center uppercase">
                        Winner
                      </div>
                    </div>
                  ) : (
                    <div
                      className={`w-8 h-8 rounded-full border-[3px] flex items-center justify-center shrink-0 bg-[#96A7FF] ${
                        rank === 2 ? "border-black" : "border-[#F19C69]"
                      }`}
                    ></div>
                  )}
                  <div>
                    <p className="text-[14px] font-black text-gray-800">
                      {entry.name}
                    </p>
                    <div className="flex text-[7px] text-yellow-500 mt-0.5 gap-0.5">
                      {Array.from({ length: getStars(rank) }).map((_, i) => (
                        <i key={i} className="fas fa-star"></i>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <span className="text-[12px] font-medium font-[500] text-[#D0BD46]">
                {entry.score}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
