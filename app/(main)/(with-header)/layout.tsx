import Header from "@/src/components/layout/header/Header";
import Sidebar from "@/src/components/layout/sidebar/Sidebar";

export default function WithHeaderLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section className="hidden lg:flex flex-col md:h-screen md:max-h-screen w-full overflow-x-hidden md:overflow-hidden bg-white">
      <div className="flex h-full min-h-0 flex-col bg-[#ffffff]">
        <Header />
        <div className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden min-w-0">
          <Sidebar />
          <main className="min-w-0 min-h-0 flex-1 flex flex-col overflow-hidden rounded-2xl">
            {children}
          </main>
        </div>
      </div>
    </section>
  );
}
