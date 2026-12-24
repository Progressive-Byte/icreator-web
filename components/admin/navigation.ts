import {
  Briefcase,
  FolderKanban,
  GalleryHorizontalEnd,
  Home,
  Inbox,
  Info,
  LayoutDashboard,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type AdminLink = { href: string; label: string; icon: LucideIcon; description: string };

export const overviewLinks: AdminLink[] = [
  { href: "/admin", label: "Start", icon: LayoutDashboard, description: "" },
  { href: "/admin/messages", label: "Messages", icon: Inbox, description: "Enquiries from the contact form" },
];

export const contentLinks: AdminLink[] = [
  { href: "/admin/projects", label: "Projects", icon: FolderKanban, description: "Case studies on the Work page" },
  { href: "/admin/services", label: "Services", icon: Briefcase, description: "Service cards and their pages" },
];

export const pageLinks: AdminLink[] = [
  { href: "/admin/homepage", label: "Homepage", icon: Home, description: "Intro, video and reviews" },
  { href: "/admin/showcases", label: "Showcases", icon: GalleryHorizontalEnd, description: "Text at the top of the Showcases page" },
  { href: "/admin/how-we-work", label: "How we work", icon: Workflow, description: "Plans, process and FAQ" },
  { href: "/admin/about", label: "About", icon: Info, description: "Company story and team" },
  { href: "/admin/prefooter", label: "Footer logo", icon: Sparkles, description: "The logo above the footer" },
];
