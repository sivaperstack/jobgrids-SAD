import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  BadgeCheck,
  Building2,
  Users,
  Briefcase,
  FileText,
  MessageSquareWarning,
  BarChart3,
  Wallet,
  Bell,
  ScrollText,
  Settings,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  children?: { title: string; href: string }[];
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

export const NAV_SECTIONS: NavSection[] = [
  {
    label: "Overview",
    items: [
      { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      {
        title: "Business Approvals",
        href: "/business-approvals",
        icon: BadgeCheck,
        badge: "12",
      },
    ],
  },
  {
    label: "Operations",
    items: [
      {
        title: "Businesses",
        href: "/businesses",
        icon: Building2,
      },
      { title: "Employees", href: "/employees", icon: Users },
      { title: "Jobs", href: "/jobs", icon: Briefcase },
      { title: "Applications", href: "/applications", icon: FileText },
      {
        title: "Complaints",
        href: "/complaints",
        icon: MessageSquareWarning,
        badge: "5",
      },
    ],
  },
  {
    label: "Insights",
    items: [
      {
        title: "Reports & Analytics",
        href: "/reports",
        icon: BarChart3,
        children: [
          { title: "Business Growth", href: "/reports?tab=business" },
          { title: "Employee Growth", href: "/reports?tab=employees" },
          { title: "Complaint Trends", href: "/reports?tab=complaints" },
        ],
      },
      { title: "Revenue", href: "/revenue", icon: Wallet },
    ],
  },
  {
    label: "System",
    items: [
      { title: "Notifications", href: "/notifications", icon: Bell },
      { title: "Audit Logs", href: "/audit-logs", icon: ScrollText },
      { title: "Settings", href: "/settings", icon: Settings },
    ],
  },
];
