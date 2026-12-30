import {
  Briefcase,
  FolderKanban,
  GalleryHorizontalEnd,
  Handshake,
  Layers,
  NotebookText,
  Newspaper,
  Phone,
  Home,
  Inbox,
  Languages,
  Info,
  LayoutDashboard,
  PanelBottom,
  Video,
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
  { href: "/admin/articles", label: "Articles", icon: Newspaper, description: "Write and publish blog articles" },
  { href: "/admin/services", label: "Services", icon: Briefcase, description: "Service cards and their own pages" },
  { href: "/admin/logos", label: "Partner logos", icon: Handshake, description: "The moving logos on the homepage and About" },
  { href: "/admin/chinese-text", label: "Chinese text", icon: Languages, description: "The Chinese words of every page" },
];

export const pageLinks: AdminLink[] = [
  { href: "/admin/homepage", label: "Homepage", icon: Home, description: "Every section of the homepage" },
  { href: "/admin/services-page", label: "Services page", icon: Layers, description: "The text around the service cards" },
  { href: "/admin/showcases", label: "Showcases", icon: GalleryHorizontalEnd, description: "Text at the top of the Showcases page" },
  { href: "/admin/blog-page", label: "Blog page", icon: NotebookText, description: "The text around the articles" },
  { href: "/admin/videos", label: "Videos", icon: Video, description: "Add and arrange the videos on the Video page" },
  { href: "/admin/how-we-work", label: "How we work", icon: Workflow, description: "Plans, process and FAQ" },
  { href: "/admin/about", label: "About", icon: Info, description: "Every section of the About page" },
  { href: "/admin/contact-page", label: "Contact", icon: Phone, description: "Contact page, form choices and direct contact details" },
  { href: "/admin/prefooter", label: "Footer", icon: PanelBottom, description: "Footer text, contact details, links and logo" },
];
