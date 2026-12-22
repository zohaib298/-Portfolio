import { Home, User, FolderKanban, Briefcase, Mail, type LucideIcon } from "lucide-react";

export type DockItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const dockItems: DockItem[] = [
  { label: "Home", href: "#home", icon: Home },
  { label: "Projects", href: "#projects", icon: FolderKanban },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "About", href: "#about", icon: User },
  { label: "Contact", href: "#contact", icon: Mail },
];
