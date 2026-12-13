import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  FolderKanban,
  Images,
  Inbox,
  Users,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { adminApi } from '../../services/api';
import { INQUIRY_STATUS_META, PROJECT_STATUS_META } from '../../utils/localize';

export function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi
      .getDashboard()
      .then(setData)
      .catch((err) => toast.error(err.message || 'Failed to load dashboard.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="text-sm text-slate-500">Loading dashboard metrics...</p>;
  }

  const stats = data?.stats || {};
  const recentInquiries = data?.recentInquiries || [];
  const recentProjects = data?.recentProjects || [];

  const cards = [
    {
      label: 'Total Projects',
      value: stats.totalProjects ?? 0,
      sub: `${stats.publishedProjects ?? 0} published`,
      icon: FolderKanban,
      to: '/admin/projects',
      tone: 'bg-blue-50 text-[#0167C1]',
    },
    {
      label: 'Published Projects',
      value: stats.publishedProjects ?? 0,
      sub: `${stats.featuredProjects ?? 0} featured on home`,
      icon: CheckCircle2,
      to: '/admin/projects',
      tone: 'bg-emerald-50 text-emerald-700',
    },
    {
      label: 'Total Services',
      value: stats.totalServices ?? 0,
      sub: `${stats.publishedServices ?? 0} active listings`,
      icon: Briefcase,
      to: '/admin/services',
      tone: 'bg-sky-50 text-sky-700',
    },
    {
      label: 'New Inquiries',
      value: stats.newInquiries ?? 0,
      sub: `${stats.totalInquiries ?? 0} total received`,
      icon: Inbox,
      to: '/admin/inquiries',
      tone: 'bg-amber-50 text-amber-700',
    },
    {
      label: 'Team Profiles',
      value: stats.totalTeam ?? 0,
      sub: 'Leadership & engineers',
      icon: Users,
      to: '/admin/team',
      tone: 'bg-slate-100 text-slate-700',
    },
    {
      label: 'Gallery Photos',
      value: stats.totalGallery ?? 0,
      sub: 'Work documentation',
      icon: Images,
      to: '/admin/gallery',
      tone: 'bg-indigo-50 text-indigo-700',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#101E2B]">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage Tawakkal Engineering’s bilingual public content, portfolio, and client inquiries.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              to={card.to}
              className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#0167C1]/40 hover:shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {card.label}
                  </p>
                  <p className="mt-2 text-3xl font-extrabold text-[#101E2B]">
                    {card.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{card.sub}</p>
                </div>
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.tone}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Inquiries & Recent Projects */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#101E2B]">Recent Customer Inquiries</h2>
            <Link
              to="/admin/inquiries"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0167C1] hover:underline"
            >
              Manage all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-5 divide-y divide-slate-100">
            {recentInquiries.length === 0 ? (
              <p className="py-6 text-sm text-slate-500">No inquiries yet.</p>
            ) : (
              recentInquiries.map((inq) => {
                const st = INQUIRY_STATUS_META[inq.status] || INQUIRY_STATUS_META.new;
                return (
                  <div key={inq.id} className="flex items-start justify-between gap-4 py-3.5">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#101E2B]">
                        {inq.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {inq.service} · {inq.phone || inq.email}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${st.badge}`}
                    >
                      {st.en}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#101E2B]">Recently Updated Projects</h2>
            <Link
              to="/admin/projects"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0167C1] hover:underline"
            >
              Manage all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-5 divide-y divide-slate-100">
            {recentProjects.length === 0 ? (
              <p className="py-6 text-sm text-slate-500">No projects yet.</p>
            ) : (
              recentProjects.map((proj) => {
                const st = PROJECT_STATUS_META[proj.status] || PROJECT_STATUS_META.ongoing;
                return (
                  <div key={proj.id} className="flex items-center gap-3.5 py-3.5">
                    <img
                      src={proj.coverImage || 'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188733/tawakkal-engineering/site/commercial-building.jpg'}
                      alt={proj.title?.en}
                      className="h-11 w-14 shrink-0 rounded-lg object-cover bg-slate-100"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#101E2B]">
                        {proj.title?.en}
                      </p>
                      <p className="text-xs text-slate-500">{proj.location?.en}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${st.badge}`}
                    >
                      {st.en}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
