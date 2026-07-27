import {
  Newspaper,
  Mail,
  FlaskConical,
  Plane,
  Inbox,
  BookOpen,
  Users,
  Calendar,
  Eye,
} from "lucide-react";
import { PageHeader, StatCard, Card } from "@/components/admin/ui";
import { safeCount } from "@/lib/counts";
import {
  newsPosts,
  newsletterSubscribers,
  researchProjects,
  droneFleet,
  messages,
  publications,
  faculty,
  events,
  pageViews,
} from "@/db/schema";

export default async function AdminOverview() {
  const [
    news,
    subs,
    research,
    drones,
    inbox,
    pubs,
    people,
    evts,
    views,
  ] = await Promise.all([
    safeCount(newsPosts),
    safeCount(newsletterSubscribers),
    safeCount(researchProjects),
    safeCount(droneFleet),
    safeCount(messages),
    safeCount(publications),
    safeCount(faculty),
    safeCount(events),
    safeCount(pageViews),
  ]);

  const stats = [
    { label: "Subscribers", value: subs, icon: Mail, href: "/admin/subscribers" },
    { label: "News Posts", value: news, icon: Newspaper, href: "/admin/news" },
    { label: "Research", value: research, icon: FlaskConical, href: "/admin/research" },
    { label: "Drone Fleet", value: drones, icon: Plane, href: "/admin/fleet" },
    { label: "Publications", value: pubs, icon: BookOpen, href: "/admin/publications" },
    { label: "People", value: people, icon: Users, href: "/admin/people" },
    { label: "Events", value: evts, icon: Calendar, href: "/admin/events" },
    { label: "Inbox", value: inbox, icon: Inbox, href: "/admin/messages" },
    { label: "Page Views", value: views, icon: Eye },
  ];

  return (
    <div className="p-8">
      <PageHeader
        title="Overview"
        description="At-a-glance health of the Drone Hub platform."
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="font-display text-lg font-semibold text-white">
            Quick actions
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <a
              href="/admin/news/new"
              className="rounded-xl border border-white/10 px-4 py-3 text-slate-300 transition-colors hover:border-deepblue-500/40 hover:text-white"
            >
              + New article
            </a>
            <a
              href="/admin/research/new"
              className="rounded-xl border border-white/10 px-4 py-3 text-slate-300 transition-colors hover:border-deepblue-500/40 hover:text-white"
            >
              + New research project
            </a>
            <a
              href="/admin/subscribers"
              className="rounded-xl border border-white/10 px-4 py-3 text-slate-300 transition-colors hover:border-deepblue-500/40 hover:text-white"
            >
              Export subscribers
            </a>
            <a
              href="/"
              className="rounded-xl border border-white/10 px-4 py-3 text-slate-300 transition-colors hover:border-deepblue-500/40 hover:text-white"
            >
              View live site ↗
            </a>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-lg font-semibold text-white">
            System
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-slate-400">Database</dt>
              <dd className="text-slate-200">Neon Postgres · Drizzle</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-400">Auth</dt>
              <dd className="text-slate-200">Auth.js · role-based</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-400">Framework</dt>
              <dd className="text-slate-200">Next.js 15 · App Router</dd>
            </div>
          </dl>
        </Card>
      </div>
    </div>
  );
}
