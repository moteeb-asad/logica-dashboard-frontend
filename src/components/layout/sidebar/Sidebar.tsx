import SidebarNav from "@/src/components/layout/sidebar/SidebarNav";

export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-[260px] bg-[#0056D2] text-white flex-col px-4 sidebar-radius shrink-0 shadow-2xl">
      <div className="absolute -left-10 top-48 w-24 h-24 bg-black/40 rounded-full blur-[40px] pointer-events-none"></div>
      <div className="absolute left-40 top-1/2 w-28 h-28 bg-black/30 rounded-full blur-[50px] pointer-events-none"></div>
      <div className="absolute -left-10 bottom-20 w-32 h-32 bg-black/20 rounded-full blur-[40px] pointer-events-none"></div>
      <div className="mb-10 mt-14">
        <a
          href="#"
          className="block w-full bg-[#15242B] py-4 font-[600] font-semibold rounded-xl text-center font-bold text-[18px] shadow-inner hover:bg-[#2d3b50] transition-colors"
        >
          Dashboard
        </a>
      </div>

      <SidebarNav />

      <div className="mt-auto pt-6 pb-2 mb-6">
        <button className="w-full text-[15px] font-semibold bg-white text-[#FF4D4D] px-6 py-3 rounded-full font-black shadow-lg flex items-center justify-start hover:bg-gray-50 transition-all active:scale-95 group">
          <i className="fas fa-sign-out-alt rotate-180 text-sm mr-3 group-hover:-translate-x-1 transition-transform"></i>
          <span className="">Logout</span>
        </button>
      </div>
    </aside>
  );
}
