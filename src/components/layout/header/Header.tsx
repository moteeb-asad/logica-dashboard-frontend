export default function Header() {
  return (
    <div className="flex w-full px-6 py-7 bg-white">
      <img
        src="/logo.png"
        className="w-24 md:max-w-52 h-12 md:h-[70px] w-full"
        alt="Logo"
      />

      <header className="flex flex-1 gap-4 md:gap-10  md:pl-[90px]  px-4">
        <div>
          <h1 className="text-[20px] md:text-[26px] font-bold text-[#2D3154] leading-tight">
            Ciao, Dr. Luca!
          </h1>
          <p className="text-[#A0AEC0] font-[400] text-[10px] md:text-[15px]">
            Inizia la giornata con un nuovo corso!
          </p>
        </div>

        <div className="relative flex items-center justify-end h-10 md:h-14 w-32 md:w-60">
          <div className="absolute right-0 shadow-xl w-[100px] md:w-[180px] h-8 md:h-12 bg-[#1C58F2] rounded-full"></div>
          <div className="absolute left-4 md:left-10 w-[100px] md:w-[180px] h-6 md:h-10 bg-[#FBBF24] rounded-full gold-glow flex items-center justify-center z-10">
            <span className="text-[14px] pl-16 md:text-[28px] font-[900] text-[#1A202C]">
              345
            </span>
            <img src="/headlogo.png" className="pl-5 w-16" alt="" />
          </div>
        </div>
      </header>

      <img
        src="/avatar.jpg"
        className="w-10 md:w-20 h-10 md:h-20 rounded-full mr-5 object-cover"
        alt="Profile"
      />
    </div>
  );
}
