export default function ProgressBar() {
  const currentXp = 500;
  const checkpointXp = 650;
  const maxXp = 800;

  const progressPercent = Math.min((currentXp / maxXp) * 100, 100);

  return (
    <>
      <div className="hidden sm:flex w-full h-32 bg-gradient-to-r from-[#D1E9FF] via-[#8BBDF9] to-[#0E69D0] rounded-[10px] mb-4 items-center justify-between px-6 shrink-0">
        <img
          src="/doc.png"
          className="w-20 md:w-[140px] h-auto object-contain"
          alt="Doctor"
        />

        <div
          className="flex-1 mx-4 h-7 bg-white/40 rounded-full relative flex items-center px-1"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={maxXp}
          aria-valuenow={currentXp}
          aria-label="Experience progress"
        >
          <div
            className="h-5 bg-[#FCC063]/90 progress-striped rounded-full flex py-3 items-center pl-2 relative progress-fill-animate transition-[width] duration-700 ease-out"
            style={{ width: `${progressPercent}%` }}
          >
            <span className="text-[#0056D2] px-4 py-0.5 rounded-full bg-white text-[10px] font-bold shadow-sm">
              {currentXp} XP
            </span>
          </div>

          <div
            className="absolute -top-10 progress-marker-animate flex flex-col items-center"
            style={{
              left: `${progressPercent}%`,
              transform: "translateX(-50%)",
            }}
          >
            <div className="bg-white text-[#0056D2] px-3 py-1 rounded-lg text-[10px] font-black shadow-lg">
              {checkpointXp} XP
            </div>
            <div className="bg-[#0056D2] w-5 h-5 rounded-full border-2 border-white flex items-center justify-center -mt-1 shadow-md">
              <i className="fas fa-chevron-down text-[8px] text-white"></i>
            </div>
          </div>

          <span className="absolute right-6 text-gray-600 font-black text-sm opacity-60">
            {maxXp} XP
          </span>
        </div>

        <img
          src="/appendicamice.png"
          className="w-20 md:w-[140px] h-auto object-contain opacity-90"
          alt="Doctor Lock"
        />
      </div>
    </>
  );
}
