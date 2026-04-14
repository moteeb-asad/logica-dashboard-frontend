export type SidebarIconKey =
  | "announcements"
  | "simulator"
  | "archives"
  | "notebook"
  | "official"
  | "stats";

export type SidebarMenuItem = {
  label: string;
  href: string;
  icon: SidebarIconKey;
};

export const sidebarMenuItems: SidebarMenuItem[] = [
  {
    label: "Bacheca annunci",
    href: "#",
    icon: "announcements",
  },
  {
    label: "Simulatore",
    href: "#",
    icon: "simulator",
  },
  {
    label: "Simulazioni archiviate",
    href: "#",
    icon: "archives",
  },
  {
    label: "Quadernino degli errori",
    href: "#",
    icon: "notebook",
  },
  {
    label: "Simulazione ufficiale",
    href: "#",
    icon: "official",
  },
  {
    label: "Le mie statistiche",
    href: "#",
    icon: "stats",
  },
];
