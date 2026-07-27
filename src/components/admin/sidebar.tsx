"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Newspaper,
  FlaskConical,
  Plane,
  GraduationCap,
  BookOpen,
  Calendar,
  Users,
  Mail,
  Inbox,
  Handshake,
  Images,
  Settings,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { signOutAction } from "@/app/admin/actions";

const nav = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/news", label: "News", icon: Newspaper },
  { href: "/admin/research", label: "Research", icon: FlaskConical },
  { href: "/admin/fleet", label: "Drone Fleet", icon: Plane },
  { href: "/admin/training", label: "Training", icon: GraduationCap },
  { href: "/admin/publications", label: "Publications", icon: BookOpen },
  { href: "/admin/events", label: "Events", icon: Calendar },
  { href: "/admin/people", label: "People", icon: Users },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/partners", label: "Partners", icon: Handshake },
  { href: "/admin/subscribers", label: "Subscribers", icon: Mail },
  { href: "/admin/messages", label: "Inbox", icon: Inbox },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function Sidebar({ user }: { user: { name?: string | null; role: string } }) {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col border-r border-white/10 bg-navy-deep">
      <div className="flex h-16 items-center gap-3 border-b border-white/10 px-6">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-deepblue-500 to-deepblue-800">
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-white">
            <rect x="9.5" y="9.5" width="5" height="5" rx="1.4" fill="currentColor" />
            <circle cx="5" cy="5" r="2.2" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="19" cy="5" r="2.2" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="5" cy="19" r="2.2" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="19" cy="19" r="2.2" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </span>
        <div className="leading-tight">
          <p className="text-sm font-bold text-white">Drone Hub</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">
            Admin
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {nav.map((item) => {
          const active = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-deepblue-600/20 text-white ring-1 ring-inset ring-deepblue-500/40"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className="h-[18px] w-[18px]" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-3">
        <div className="mb-2 flex items-center gap-3 rounded-xl px-3 py-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-deepblue-700 text-sm font-bold text-white">
            {(user.name ?? "A").charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-medium text-white">
              {user.name ?? "Admin"}
            </p>
            <p className="text-xs capitalize text-slate-500">{user.role}</p>
          </div>
        </div>
        <form action={signOutAction}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
          >
            <LogOut className="h-[18px] w-[18px]" />
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
