import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  AlertTriangle,
  ExternalLink,
  FolderKanban,
  Images,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
  Upload,
  UserCheck,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { db } from '../../config/firebase';
import { useAuth } from '../../context/AuthContext';
import { useSite } from '../../context/SiteContext';
import { uploadImageToCloudinary } from '../../services/cloudinaryService';
import { saveGalleryPhotoToFirestore } from '../../services/firestoreService';
import {
  getLocalized,
  INQUIRY_STATUS_META,
  PROJECT_CATEGORY_META,
  PROJECT_STATUS_META,
  SERVICE_DIVISION_META,
} from '../../utils/localize';
import { ConfirmModal } from '../../components/ui/ConfirmModal';

function formatTimestamp(ts) {
  if (!ts) return '—';
  try {
    const date = typeof ts.toDate === 'function' ? ts.toDate() : new Date(ts);
    if (Number.isNaN(date.getTime())) return '—';
    return date.toLocaleString('en-PK', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '—';
  }
}

function toMillis(ts) {
  if (!ts) return 0;
  try {
    if (typeof ts.toMillis === 'function') return ts.toMillis();
    if (typeof ts.toDate === 'function') return ts.toDate().getTime();
    return new Date(ts).getTime() || 0;
  } catch {
    return 0;
  }
}

function initials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const { user, isAdmin, loading, logout } = useAuth();
  const { services, projects, gallery, settings, refreshSiteData } = useSite();

  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Live Firestore collections for Admin
  const [usersList, setUsersList] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loadingAdminData, setLoadingAdminData] = useState(false);
  const [userSearch, setUserSearch] = useState('');
  const [inquiryFilter, setInquiryFilter] = useState('all'); // all | complaint | new | in_progress | resolved
  const [galleryCategory, setGalleryCategory] = useState('all');

  // Gallery upload form
  const [file, setFile] = useState(null);
  const [titleEn, setTitleEn] = useState('');
  const [titleUr, setTitleUr] = useState('');
  const [captionEn, setCaptionEn] = useState('');
  const [category, setCategory] = useState('petrol-pumps');
  const [locationText, setLocationText] = useState('Karachi, Sindh');
  const [uploading, setUploading] = useState(false);

  // New project quick-add form
  const [projTitleEn, setProjTitleEn] = useState('');
  const [projCategory, setProjCategory] = useState('petrol-pumps');
  const [projStatus, setProjStatus] = useState('completed');
  const [projLocation, setProjLocation] = useState('Karachi, Sindh');
  const [projDesc, setProjDesc] = useState('');
  const [projFile, setProjFile] = useState(null);
  const [savingProject, setSavingProject] = useState(false);

  // Settings form
  const [settingsForm, setSettingsForm] = useState({
    phone: settings?.phone || '+92 336 2443915',
    secondaryPhone: settings?.secondaryPhone || '+92 300 0591813',
    whatsapp: settings?.whatsapp || '+92 336 2443915',
    email: settings?.email || 'info@tawakkalengineering.pk',
    addressEn: getLocalized(settings?.address, 'en', 'Karachi, Sindh, Pakistan'),
    workingHoursEn: getLocalized(settings?.workingHours, 'en', 'Mon – Sat: 9:00 AM – 6:00 PM'),
  });

  // Unified confirmation modal state (Sign Out, Complaints/Inquiries status & delete, Gallery/Project delete, Save Settings)
  const [confirmState, setConfirmState] = useState(null);

  const loadAdminCollections = useCallback(async () => {
    if (!db) return;
    setLoadingAdminData(true);
    try {
      const [inqSnap, usersSnap] = await Promise.all([
        getDocs(collection(db, 'inquiries')).catch(() => null),
        getDocs(collection(db, 'users')).catch(() => null),
      ]);

      if (inqSnap) {
        const list = inqSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
        setInquiries(list);
      }

      if (usersSnap) {
        const list = usersSnap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => toMillis(b.lastLoginAt || b.createdAt) - toMillis(a.lastLoginAt || a.createdAt));
        setUsersList(list);
      }
    } finally {
      setLoadingAdminData(false);
    }
  }, []);

  useEffect(() => {
    if (!isAdmin) return;
    const timer = setTimeout(() => {
      loadAdminCollections();
    }, 0);
    return () => clearTimeout(timer);
  }, [isAdmin, loadAdminCollections]);

  const userStats = useMemo(() => {
    const totalRegistered = usersList.length;
    const currentlyLoggedIn = usersList.filter((u) => u.isLoggedIn === true).length;
    const customersCount = usersList.filter((u) => u.role !== 'admin').length;
    const totalLogins = usersList.reduce((acc, u) => acc + (Number(u.loginCount) || 1), 0);
    return { totalRegistered, currentlyLoggedIn, customersCount, totalLogins };
  }, [usersList]);

  const inquiryStats = useMemo(() => {
    const total = inquiries.length;
    const newCount = inquiries.filter((i) => (i.status || 'new') === 'new').length;
    const complaintsCount = inquiries.filter((i) => i.inquiryType === 'complaint').length;
    const resolvedCount = inquiries.filter((i) => i.status === 'resolved').length;
    return { total, newCount, complaintsCount, resolvedCount };
  }, [inquiries]);

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return usersList;
    return usersList.filter(
      (u) =>
        (u.name || '').toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q) ||
        (u.phone || '').toLowerCase().includes(q)
    );
  }, [usersList, userSearch]);

  const filteredInquiries = useMemo(() => {
    if (inquiryFilter === 'all') return inquiries;
    if (inquiryFilter === 'complaint') {
      return inquiries.filter((i) => i.inquiryType === 'complaint');
    }
    return inquiries.filter((i) => (i.status || 'new') === inquiryFilter);
  }, [inquiries, inquiryFilter]);

  const filteredGallery = useMemo(() => {
    if (galleryCategory === 'all') return gallery;
    return gallery.filter((g) => g.category === galleryCategory);
  }, [gallery, galleryCategory]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0D141C] text-white">
        <p className="text-sm font-semibold text-stone-300">Verifying session...</p>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return <Navigate to="/login" replace />;
  }

  // Confirmed Actions
  const askSignOut = () => {
    setConfirmState({
      title: 'Sign Out of Admin Panel?',
      message:
        'Are you sure you want to end your administrator session? You will need to sign in again to access the control panel.',
      confirmLabel: 'Yes, Sign Out',
      variant: 'danger',
      onConfirm: async () => {
        setConfirmState(null);
        await logout();
        toast.success('Signed out of Admin Panel.');
        navigate('/', { replace: true });
      },
    });
  };

  const askUpdateInquiryStatus = (inq, nextStatus) => {
    const isComplaint = inq.inquiryType === 'complaint';
    const label = nextStatus.replace('_', ' ');
    setConfirmState({
      title: isComplaint ? `Update Complaint Status to "${label}"?` : `Mark Inquiry as "${label}"?`,
      message: `Confirm updating ${inq.name}'s ${isComplaint ? 'complaint' : 'inquiry'} status to "${label}" in Firestore.`,
      confirmLabel: `Confirm ${label}`,
      variant: 'primary',
      onConfirm: async () => {
        setConfirmState(null);
        if (!db) return;
        try {
          await updateDoc(doc(db, 'inquiries', inq.id), {
            status: nextStatus,
            updatedAt: serverTimestamp(),
          });
          setInquiries((prev) =>
            prev.map((item) => (item.id === inq.id ? { ...item, status: nextStatus } : item))
          );
          toast.success(`${isComplaint ? 'Complaint' : 'Inquiry'} marked as ${label}.`);
        } catch (err) {
          toast.error(err?.message || 'Could not update status. Check Firestore rules.');
        }
      },
    });
  };

  const askDeleteInquiry = (inq) => {
    const isComplaint = inq.inquiryType === 'complaint';
    setConfirmState({
      title: isComplaint ? 'Delete Customer Complaint?' : 'Delete Customer Inquiry?',
      message: `Are you sure you want to permanently remove this ${isComplaint ? 'complaint' : 'inquiry'} from ${inq.name}? This cannot be undone.`,
      confirmLabel: 'Yes, Delete',
      variant: 'danger',
      onConfirm: async () => {
        setConfirmState(null);
        if (!db) return;
        try {
          await deleteDoc(doc(db, 'inquiries', inq.id));
          setInquiries((prev) => prev.filter((item) => item.id !== inq.id));
          toast.success(`${isComplaint ? 'Complaint' : 'Inquiry'} deleted.`);
        } catch (err) {
          toast.error(err?.message || 'Delete failed. Check Firestore rules.');
        }
      },
    });
  };

  const askDeleteGallery = (item) => {
    setConfirmState({
      title: 'Delete Gallery Photo?',
      message: `Remove "${getLocalized(item.title, 'en')}" from your live Firestore gallery?`,
      confirmLabel: 'Yes, Delete Photo',
      variant: 'danger',
      onConfirm: async () => {
        setConfirmState(null);
        if (!db) return;
        try {
          await deleteDoc(doc(db, 'gallery', item.id));
          toast.success('Photo removed from Firestore gallery.');
          await refreshSiteData();
        } catch (err) {
          toast.error(err?.message || 'Could not delete photo. Check Firestore rules.');
        }
      },
    });
  };

  const askDeleteProject = (proj) => {
    setConfirmState({
      title: 'Delete Project?',
      message: `Permanently delete "${getLocalized(proj.title, 'en')}" from Cloud Firestore?`,
      confirmLabel: 'Yes, Delete Project',
      variant: 'danger',
      onConfirm: async () => {
        setConfirmState(null);
        if (!db) return;
        try {
          await deleteDoc(doc(db, 'projects', proj.id));
          toast.success('Project removed from Firestore.');
          await refreshSiteData();
        } catch (err) {
          toast.error(err?.message || 'Could not delete project.');
        }
      },
    });
  };

  const handleUploadPhoto = async (e) => {
    e.preventDefault();
    if (!file) return toast.error('Select a photo file first.');
    if (!titleEn.trim()) return toast.error('Enter a photo title.');

    setUploading(true);
    try {
      const uploaded = await uploadImageToCloudinary(file, 'tawakkal-engineering/site-photos');
      await saveGalleryPhotoToFirestore({
        imageUrl: uploaded.imageUrl,
        publicId: uploaded.publicId,
        title: { en: titleEn.trim(), ur: titleUr.trim() || titleEn.trim() },
        caption: { en: captionEn.trim(), ur: captionEn.trim() },
        category,
        location: locationText.trim() || 'Karachi, Sindh',
        order: gallery.length + 1,
      });
      toast.success('Uploaded to Cloudinary & published to Firestore!');
      setFile(null);
      setTitleEn('');
      setTitleUr('');
      setCaptionEn('');
      await refreshSiteData();
    } catch (err) {
      toast.error(err?.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!projTitleEn.trim() || !projDesc.trim()) {
      return toast.error('Project title and description are required.');
    }
    if (!db) return;

    setSavingProject(true);
    try {
      let coverUrl = gallery[0]?.imageUrl || '';
      if (projFile) {
        const up = await uploadImageToCloudinary(projFile, 'tawakkal-engineering/projects');
        coverUrl = up.imageUrl;
      }
      const slug = projTitleEn
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      await addDoc(collection(db, 'projects'), {
        slug: `${slug}-${Date.now().toString().slice(-4)}`,
        title: { en: projTitleEn.trim(), ur: projTitleEn.trim() },
        category: projCategory,
        status: projStatus,
        location: { en: projLocation.trim() || 'Karachi, Sindh', ur: projLocation.trim() || 'کراچی، سندھ' },
        shortDescription: { en: projDesc.trim(), ur: projDesc.trim() },
        description: { en: projDesc.trim(), ur: projDesc.trim() },
        coverImage: coverUrl,
        images: coverUrl ? [coverUrl] : [],
        servicesPerformed: [],
        year: String(new Date().getFullYear()),
        featured: false,
        published: true,
        order: projects.length + 1,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      toast.success('Project created & published to Firestore!');
      setProjTitleEn('');
      setProjDesc('');
      setProjFile(null);
      await refreshSiteData();
    } catch (err) {
      toast.error(err?.message || 'Failed to add project.');
    } finally {
      setSavingProject(false);
    }
  };

  const askSaveSettings = (e) => {
    e.preventDefault();
    setConfirmState({
      title: 'Save Website Contact Settings?',
      message: 'This will immediately update contact details across the public website via Firestore.',
      confirmLabel: 'Save Changes',
      variant: 'primary',
      onConfirm: async () => {
        setConfirmState(null);
        if (!db) return;
        try {
          await setDoc(
            doc(db, 'settings', 'main'),
            {
              phone: settingsForm.phone.trim(),
              secondaryPhone: settingsForm.secondaryPhone.trim(),
              whatsapp: settingsForm.whatsapp.trim(),
              email: settingsForm.email.trim(),
              address: { en: settingsForm.addressEn.trim(), ur: 'کراچی، سندھ، پاکستان' },
              workingHours: {
                en: settingsForm.workingHoursEn.trim(),
                ur: 'پیر تا ہفتہ: صبح 9:00 تا شام 6:00',
              },
              updatedAt: serverTimestamp(),
            },
            { merge: true }
          );
          toast.success('Website settings updated in Firestore!');
          await refreshSiteData();
        } catch (err) {
          toast.error(err?.message || 'Could not update settings.');
        }
      },
    });
  };

  const navItems = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    {
      id: 'users',
      label: 'Users & Logins',
      icon: Users,
      badge: userStats.totalRegistered,
      badgeTone: 'bg-sky-500/20 text-sky-300',
    },
    {
      id: 'inquiries',
      label: 'Inquiries & Complaints',
      icon: Inbox,
      badge: inquiryStats.newCount || inquiryStats.total,
      badgeTone: inquiryStats.complaintsCount > 0 ? 'bg-red-500/25 text-red-300' : 'bg-amber-500/20 text-amber-300',
    },
    { id: 'projects', label: 'Projects', icon: FolderKanban, badge: projects.length },
    { id: 'services', label: 'Services', icon: Wrench, badge: services.length },
    { id: 'gallery', label: 'Gallery (Cloudinary)', icon: Images, badge: gallery.length },
    { id: 'settings', label: 'Site Settings', icon: Settings },
  ];

  const activeNavMeta = navItems.find((n) => n.id === activeTab) || navItems[0];

  return (
    <div className="flex min-h-screen bg-[#F3EFEA] text-[#101E2B]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Dedicated Dark Architectural Sidebar */}
      <aside
        className={`fixed inset-y-0 start-0 z-50 flex w-68 flex-col border-e border-white/10 bg-[#0D141C] text-stone-200 transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Block */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
          <Link to="/" className="inline-flex items-center rounded-xl bg-[#FBF8F4] px-3 py-1.5 shadow-xs">
            <img src="/tawakkal-engineering-logo.svg" alt="Tawakkal Engineering" className="h-6 w-auto" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-stone-400 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-5 pt-4 pb-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0167C1]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-sky-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            Admin Control Panel
          </span>
        </div>

        {/* Sidebar Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                  active
                    ? 'bg-[#0167C1] text-white shadow-sm'
                    : 'text-stone-300 hover:bg-white/8 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      active
                        ? 'bg-white/20 text-white'
                        : item.badgeTone || 'bg-white/10 text-stone-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Admin Profile & Sign Out */}
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0167C1] text-xs font-extrabold text-white">
              {initials(user.name)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-white">{user.name}</p>
              <p className="truncate text-[10px] text-stone-400" dir="ltr">
                {user.email}
              </p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 px-3 py-2 text-[11px] font-semibold text-stone-200 transition hover:bg-white/10"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Public Site</span>
            </Link>
            <button
              type="button"
              onClick={askSignOut}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-red-600/90 px-3 py-2 text-[11px] font-bold text-white transition hover:bg-red-500"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Top Admin Header Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-[#DFD5C9] bg-[#FBF8F4]/95 px-5 py-3.5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-[#DFD5C9] bg-white p-2 text-[#101E2B] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-[#101E2B] sm:text-xl">
                {activeNavMeta.label}
              </h1>
              <p className="hidden text-[11px] text-stone-500 sm:block">
                Tawakkal Engineering Company · Firebase Auth + Cloud Firestore + Cloudinary
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                loadAdminCollections();
                refreshSiteData();
                toast.success('Live Firestore data refreshed');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD5C9] bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 transition hover:border-[#0167C1] hover:text-[#0167C1]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingAdminData ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              type="button"
              onClick={askSignOut}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#141210] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-red-600"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </header>

        {/* Main Workspace Body */}
        <main className="flex-1 p-5 sm:p-8">
          {/* 1. DASHBOARD OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Top KPI Cards */}
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                <button
                  type="button"
                  onClick={() => setActiveTab('users')}
                  className="rounded-2xl border border-[#DFD5C9] bg-white p-5 text-left shadow-2xs transition hover:border-[#0167C1]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                      Logged-In Users
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <UserCheck className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-3xl font-extrabold text-[#101E2B]">
                    {userStats.currentlyLoggedIn}
                  </p>
                  <p className="mt-1 text-[11px] text-stone-500">
                    {userStats.totalRegistered} registered · {userStats.totalLogins} total logins
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('inquiries')}
                  className="rounded-2xl border border-[#DFD5C9] bg-white p-5 text-left shadow-2xs transition hover:border-[#0167C1]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                      Inquiries & Complaints
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                      <Inbox className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-3xl font-extrabold text-[#101E2B]">{inquiryStats.total}</p>
                  <p className="mt-1 text-[11px] text-stone-500">
                    {inquiryStats.newCount} new · {inquiryStats.complaintsCount} complaints
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('projects')}
                  className="rounded-2xl border border-[#DFD5C9] bg-white p-5 text-left shadow-2xs transition hover:border-[#0167C1]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                      Projects
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#0167C1]">
                      <FolderKanban className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-3xl font-extrabold text-[#101E2B]">{projects.length}</p>
                  <p className="mt-1 text-[11px] text-stone-500">Published portfolio items</p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('services')}
                  className="rounded-2xl border border-[#DFD5C9] bg-white p-5 text-left shadow-2xs transition hover:border-[#0167C1]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                      Services
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-100 text-[#6E4F37]">
                      <Wrench className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-3xl font-extrabold text-[#101E2B]">{services.length}</p>
                  <p className="mt-1 text-[11px] text-stone-500">Across 4 divisions</p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('gallery')}
                  className="rounded-2xl border border-[#DFD5C9] bg-white p-5 text-left shadow-2xs transition hover:border-[#0167C1]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                      Site Photos
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-[#0167C1]">
                      <Images className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-3xl font-extrabold text-[#101E2B]">{gallery.length}</p>
                  <p className="mt-1 text-[11px] text-stone-500">Hosted on Cloudinary CDN</p>
                </button>
              </div>

              {/* Two-Column Activity Tables */}
              <div className="grid gap-6 lg:grid-cols-12">
                {/* Recent Logged-In Users */}
                <div className="rounded-2xl border border-[#DFD5C9] bg-white p-6 shadow-2xs lg:col-span-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-base font-bold text-[#101E2B]">Recent User Logins</h2>
                      <p className="text-xs text-stone-500">
                        Live registered accounts & sign-in counts from Firestore
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('users')}
                      className="text-xs font-bold text-[#0167C1] hover:underline"
                    >
                      View all →
                    </button>
                  </div>

                  {usersList.length === 0 ? (
                    <p className="mt-6 rounded-xl bg-[#F6F1EB] p-5 text-center text-xs text-stone-500">
                      No user sign-ins recorded in Firestore yet. Publish firestore.rules and sign in to track user activity live.
                    </p>
                  ) : (
                    <div className="mt-5 divide-y divide-[#EDE5DC]">
                      {usersList.slice(0, 6).map((u) => (
                        <div key={u.id} className="flex items-center justify-between gap-3 py-3">
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0167C1]/10 text-xs font-extrabold text-[#0167C1]">
                              {initials(u.name || u.email)}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-xs font-bold text-[#101E2B]">
                                {u.name || 'Unnamed User'}
                              </p>
                              <p className="truncate text-[11px] text-stone-500" dir="ltr">
                                {u.email}
                              </p>
                            </div>
                          </div>
                          <div className="shrink-0 text-right">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                u.isLoggedIn
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : 'bg-stone-100 text-stone-600'
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  u.isLoggedIn ? 'bg-emerald-500' : 'bg-stone-400'
                                }`}
                              />
                              {u.isLoggedIn ? 'Signed In' : 'Signed Out'}
                            </span>
                            <p className="mt-1 text-[10px] text-stone-400">
                              {u.loginCount || 1} {(u.loginCount || 1) === 1 ? 'login' : 'logins'}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Recent Inquiries & Complaints */}
                <div className="rounded-2xl border border-[#DFD5C9] bg-white p-6 shadow-2xs lg:col-span-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-base font-bold text-[#101E2B]">
                        Recent Inquiries & Complaints
                      </h2>
                      <p className="text-xs text-stone-500">
                        Direct submissions from Contact page
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('inquiries')}
                      className="text-xs font-bold text-[#0167C1] hover:underline"
                    >
                      Manage all →
                    </button>
                  </div>

                  {inquiries.length === 0 ? (
                    <p className="mt-6 rounded-xl bg-[#F6F1EB] p-5 text-center text-xs text-stone-500">
                      No inquiries or complaints received yet.
                    </p>
                  ) : (
                    <div className="mt-5 divide-y divide-[#EDE5DC]">
                      {inquiries.slice(0, 6).map((inq) => {
                        const statusMeta =
                          INQUIRY_STATUS_META[inq.status || 'new'] || INQUIRY_STATUS_META.new;
                        const isComplaint = inq.inquiryType === 'complaint';
                        return (
                          <div key={inq.id} className="py-3">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <p className="text-xs font-bold text-[#101E2B]">{inq.name}</p>
                                {isComplaint && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-bold text-red-700">
                                    <AlertTriangle className="h-3 w-3" />
                                    Complaint
                                  </span>
                                )}
                              </div>
                              <span
                                className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${statusMeta.badge}`}
                              >
                                {statusMeta.en}
                              </span>
                            </div>
                            <p className="mt-1 line-clamp-1 text-xs text-stone-600">{inq.message}</p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 2. USERS & LOGINS MODULE */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-[#DFD5C9] bg-white p-5">
                  <p className="text-xs font-semibold text-stone-500">Total Registered Users</p>
                  <p className="mt-2 text-3xl font-extrabold text-[#101E2B]">
                    {userStats.totalRegistered}
                  </p>
                </div>
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
                  <p className="text-xs font-semibold text-emerald-700">Currently Logged In</p>
                  <p className="mt-2 text-3xl font-extrabold text-emerald-800">
                    {userStats.currentlyLoggedIn}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#DFD5C9] bg-white p-5">
                  <p className="text-xs font-semibold text-stone-500">Total Login Sessions</p>
                  <p className="mt-2 text-3xl font-extrabold text-[#0167C1]">
                    {userStats.totalLogins}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#DFD5C9] bg-white p-5">
                  <p className="text-xs font-semibold text-stone-500">Client Accounts</p>
                  <p className="mt-2 text-3xl font-extrabold text-[#6E4F37]">
                    {userStats.customersCount}
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#DFD5C9] bg-white shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDE5DC] px-6 py-4">
                  <h2 className="text-sm font-bold text-[#101E2B]">
                    Registered Accounts & Login Activity ({filteredUsers.length})
                  </h2>
                  <div className="relative w-full sm:w-64">
                    <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                    <input
                      type="text"
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      placeholder="Search name, email, phone..."
                      className="w-full rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] py-2 pe-3 ps-9 text-xs focus:border-[#0167C1] focus:outline-none"
                    />
                  </div>
                </div>

                {filteredUsers.length === 0 ? (
                  <p className="p-10 text-center text-sm text-stone-500">
                    No matching users found in Firestore.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#F6F1EB] text-[11px] font-bold uppercase tracking-wider text-stone-600">
                        <tr>
                          <th className="px-6 py-3.5">User</th>
                          <th className="px-6 py-3.5">Phone</th>
                          <th className="px-6 py-3.5">Role</th>
                          <th className="px-6 py-3.5">Status</th>
                          <th className="px-6 py-3.5">Total Logins</th>
                          <th className="px-6 py-3.5">Last Login</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EDE5DC]">
                        {filteredUsers.map((u) => (
                          <tr key={u.id} className="hover:bg-[#FBF8F4]">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0167C1] text-[11px] font-bold text-white">
                                  {initials(u.name || u.email)}
                                </span>
                                <div>
                                  <p className="font-bold text-[#101E2B]">{u.name || 'Client'}</p>
                                  <p className="text-[11px] text-stone-500" dir="ltr">
                                    {u.email}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-stone-600" dir="ltr">
                              {u.phone || '—'}
                            </td>
                            <td className="px-6 py-4">
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                                  u.role === 'admin'
                                    ? 'bg-sky-100 text-[#0167C1]'
                                    : 'bg-amber-100 text-[#6E4F37]'
                                }`}
                              >
                                {u.role || 'customer'}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                  u.isLoggedIn
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-stone-100 text-stone-600'
                                }`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    u.isLoggedIn ? 'bg-emerald-500' : 'bg-stone-400'
                                  }`}
                                />
                                {u.isLoggedIn ? 'Signed In' : 'Signed Out'}
                              </span>
                            </td>
                            <td className="px-6 py-4 font-bold text-[#101E2B]">
                              {u.loginCount || 1}
                            </td>
                            <td className="px-6 py-4 text-stone-500">
                              {formatTimestamp(u.lastLoginAt || u.createdAt)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 3. INQUIRIES & COMPLAINTS MODULE (All changes require confirmation modal) */}
          {activeTab === 'inquiries' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { id: 'all', label: `All (${inquiries.length})` },
                  { id: 'complaint', label: `Complaints (${inquiryStats.complaintsCount})` },
                  { id: 'new', label: `New (${inquiryStats.newCount})` },
                  {
                    id: 'in_progress',
                    label: `In Progress (${inquiries.filter((i) => i.status === 'in_progress').length})`,
                  },
                  { id: 'resolved', label: `Resolved (${inquiryStats.resolvedCount})` },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setInquiryFilter(f.id)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                      inquiryFilter === f.id
                        ? f.id === 'complaint'
                          ? 'bg-red-600 text-white'
                          : 'bg-[#0167C1] text-white'
                        : 'border border-[#DFD5C9] bg-white text-stone-700 hover:border-[#0167C1]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {filteredInquiries.length === 0 ? (
                <div className="rounded-2xl border border-[#DFD5C9] bg-white p-12 text-center text-sm text-stone-500">
                  No matching inquiries or complaints found.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredInquiries.map((inq) => {
                    const isComplaint = inq.inquiryType === 'complaint';
                    const currentStatus = inq.status || 'new';
                    return (
                      <div
                        key={inq.id}
                        className={`rounded-2xl border bg-white p-6 shadow-2xs ${
                          isComplaint ? 'border-red-200' : 'border-[#DFD5C9]'
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-base font-bold text-[#101E2B]">{inq.name}</h3>
                              {isComplaint ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-bold text-red-700">
                                  <AlertTriangle className="h-3 w-3" />
                                  Complaint / Service Issue
                                </span>
                              ) : (
                                <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0167C1]">
                                  {inq.inquiryType === 'site-visit' ? 'Site Visit' : 'Inquiry'}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-xs text-stone-500" dir="ltr">
                              {inq.phone}
                              {inq.email ? ` · ${inq.email}` : ''}
                              {inq.service ? ` · ${inq.service}` : ''}
                              {inq.location ? ` · ${inq.location}` : ''}
                            </p>
                            <p className="mt-0.5 text-[11px] text-stone-400">
                              Submitted: {formatTimestamp(inq.createdAt)}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {['new', 'in_progress', 'resolved'].map((st) => (
                              <button
                                key={st}
                                type="button"
                                disabled={currentStatus === st}
                                onClick={() => askUpdateInquiryStatus(inq, st)}
                                className={`rounded-full px-3 py-1 text-[11px] font-bold capitalize transition ${
                                  currentStatus === st
                                    ? 'bg-[#0167C1] text-white'
                                    : 'border border-[#DFD5C9] bg-[#FBF8F4] text-stone-700 hover:border-[#0167C1]'
                                }`}
                              >
                                {st.replace('_', ' ')}
                              </button>
                            ))}
                            <button
                              type="button"
                              onClick={() => askDeleteInquiry(inq)}
                              aria-label="Delete"
                              className="rounded-full border border-red-200 bg-red-50 p-1.5 text-red-600 transition hover:bg-red-600 hover:text-white"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <p className="mt-4 rounded-xl bg-[#F6F1EB] p-4 text-sm leading-relaxed text-stone-700">
                          {inq.message}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 4. PROJECTS MODULE */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <form
                onSubmit={handleCreateProject}
                className="rounded-2xl border border-[#DFD5C9] bg-white p-6 shadow-2xs"
              >
                <h2 className="flex items-center gap-2 text-sm font-bold text-[#101E2B]">
                  <Plus className="h-4 w-4 text-[#0167C1]" />
                  <span>Add New Project (Firestore + Cloudinary Cover)</span>
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <input
                    type="text"
                    required
                    value={projTitleEn}
                    onChange={(e) => setProjTitleEn(e.target.value)}
                    placeholder="Project Title *"
                    className="rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] px-3.5 py-2.5 text-xs"
                  />
                  <select
                    value={projCategory}
                    onChange={(e) => setProjCategory(e.target.value)}
                    className="rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] px-3.5 py-2.5 text-xs"
                  >
                    {Object.entries(PROJECT_CATEGORY_META)
                      .filter(([k]) => k !== 'all')
                      .map(([k, m]) => (
                        <option key={k} value={k}>
                          {m.en}
                        </option>
                      ))}
                  </select>
                  <select
                    value={projStatus}
                    onChange={(e) => setProjStatus(e.target.value)}
                    className="rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] px-3.5 py-2.5 text-xs"
                  >
                    <option value="completed">Completed</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="upcoming">Upcoming</option>
                  </select>
                  <input
                    type="text"
                    value={projLocation}
                    onChange={(e) => setProjLocation(e.target.value)}
                    placeholder="Location (e.g. DHA, Karachi)"
                    className="rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] px-3.5 py-2.5 text-xs"
                  />
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-12">
                  <textarea
                    rows={2}
                    required
                    value={projDesc}
                    onChange={(e) => setProjDesc(e.target.value)}
                    placeholder="Project description and scope performed *"
                    className="rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] px-3.5 py-2.5 text-xs sm:col-span-8"
                  />
                  <div className="sm:col-span-4">
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) => setProjFile(e.target.files?.[0] || null)}
                      className="w-full rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] px-3 py-2 text-xs"
                    />
                    <button
                      type="submit"
                      disabled={savingProject}
                      className="mt-2 w-full rounded-xl bg-[#0167C1] px-4 py-2 text-xs font-bold text-white hover:bg-[#091622] disabled:opacity-60"
                    >
                      {savingProject ? 'Saving...' : 'Publish Project'}
                    </button>
                  </div>
                </div>
              </form>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {projects.map((proj) => {
                  const st = PROJECT_STATUS_META[proj.status] || PROJECT_STATUS_META.ongoing;
                  return (
                    <div
                      key={proj.id || proj.slug}
                      className="overflow-hidden rounded-2xl border border-[#DFD5C9] bg-white shadow-2xs"
                    >
                      <div className="relative aspect-[16/10] bg-[#EDE5DC]">
                        <img
                          src={proj.coverImage}
                          alt={getLocalized(proj.title, 'en')}
                          className="h-full w-full object-cover"
                        />
                        <span
                          className={`absolute start-3 top-3 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${st.badge}`}
                        >
                          {st.en}
                        </span>
                      </div>
                      <div className="p-4">
                        <h3 className="line-clamp-1 text-sm font-bold text-[#101E2B]">
                          {getLocalized(proj.title, 'en')}
                        </h3>
                        <p className="mt-1 text-xs text-stone-500">
                          {getLocalized(proj.location, 'en')} · {(proj.images || []).length} photos
                        </p>
                        <div className="mt-4 flex items-center justify-between border-t border-[#EDE5DC] pt-3">
                          <Link
                            to={`/projects/${proj.slug}`}
                            className="text-xs font-bold text-[#0167C1] hover:underline"
                          >
                            View Live →
                          </Link>
                          <button
                            type="button"
                            onClick={() => askDeleteProject(proj)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 5. SERVICES MODULE */}
          {activeTab === 'services' && (
            <div className="overflow-hidden rounded-2xl border border-[#DFD5C9] bg-white shadow-2xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F6F1EB] text-[11px] font-bold uppercase tracking-wider text-stone-600">
                    <tr>
                      <th className="px-6 py-3.5">Service</th>
                      <th className="px-6 py-3.5">Division</th>
                      <th className="px-6 py-3.5">Scope Items</th>
                      <th className="px-6 py-3.5">Status</th>
                      <th className="px-6 py-3.5">Live Page</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDE5DC]">
                    {services.map((svc) => (
                      <tr key={svc.id || svc.slug} className="hover:bg-[#FBF8F4]">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={svc.coverImage}
                              alt=""
                              className="h-11 w-16 rounded-lg object-cover"
                            />
                            <span className="font-bold text-[#101E2B]">
                              {getLocalized(svc.title, 'en')}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-stone-600">
                          {SERVICE_DIVISION_META[svc.division]?.en || svc.division}
                        </td>
                        <td className="px-6 py-4 text-stone-600">
                          {(svc.scopeOfWork || []).length} items
                        </td>
                        <td className="px-6 py-4">
                          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                            Published
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <Link
                            to={`/services/${svc.slug}`}
                            className="font-bold text-[#0167C1] hover:underline"
                          >
                            Open →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 6. GALLERY MODULE (Cloudinary + Firestore) */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              <form
                onSubmit={handleUploadPhoto}
                className="rounded-2xl border border-[#DFD5C9] bg-white p-6 shadow-2xs"
              >
                <h2 className="flex items-center gap-2 text-sm font-bold text-[#101E2B]">
                  <Upload className="h-4 w-4 text-[#0167C1]" />
                  <span>Upload Real Site Photo Directly to Cloudinary & Firestore</span>
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    required
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    placeholder="Title (English) *"
                    className="rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] px-3.5 py-2.5 text-xs"
                  />
                  <input
                    type="text"
                    dir="rtl"
                    value={titleUr}
                    onChange={(e) => setTitleUr(e.target.value)}
                    placeholder="اردو عنوان"
                    className="rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] px-3.5 py-2.5 text-xs"
                  />
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] px-3.5 py-2.5 text-xs"
                  >
                    {Object.entries(PROJECT_CATEGORY_META)
                      .filter(([k]) => k !== 'all')
                      .map(([k, m]) => (
                        <option key={k} value={k}>
                          {m.en}
                        </option>
                      ))}
                  </select>
                  <input
                    type="text"
                    value={locationText}
                    onChange={(e) => setLocationText(e.target.value)}
                    placeholder="Location"
                    className="rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] px-3.5 py-2.5 text-xs"
                  />
                  <input
                    type="text"
                    value={captionEn}
                    onChange={(e) => setCaptionEn(e.target.value)}
                    placeholder="Short site caption"
                    className="rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] px-3.5 py-2.5 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  disabled={uploading}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#0167C1] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#091622] disabled:opacity-60"
                >
                  <Upload className="h-4 w-4" />
                  <span>{uploading ? 'Uploading to Cloudinary...' : 'Upload & Publish Photo'}</span>
                </button>
              </form>

              <div className="flex flex-wrap gap-2">
                {Object.entries(PROJECT_CATEGORY_META).map(([k, m]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setGalleryCategory(k)}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                      galleryCategory === k
                        ? 'bg-[#091622] text-white'
                        : 'border border-[#DFD5C9] bg-white text-stone-700 hover:border-[#0167C1]'
                    }`}
                  >
                    {m.en} (
                    {k === 'all' ? gallery.length : gallery.filter((g) => g.category === k).length})
                  </button>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {filteredGallery.map((item) => (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-[#DFD5C9] bg-white shadow-2xs"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#EDE5DC]">
                      <img
                        src={item.imageUrl}
                        alt={getLocalized(item.title, 'en')}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-3.5">
                      <p className="line-clamp-1 text-xs font-bold text-[#101E2B]">
                        {getLocalized(item.title, 'en')}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-[11px] text-stone-500">
                        <span>{item.category}</span>
                        <button
                          type="button"
                          onClick={() => askDeleteGallery(item)}
                          className="inline-flex items-center gap-1 font-semibold text-red-600 hover:underline"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. SETTINGS MODULE */}
          {activeTab === 'settings' && (
            <form
              onSubmit={askSaveSettings}
              className="max-w-3xl rounded-2xl border border-[#DFD5C9] bg-white p-7 shadow-2xs"
            >
              <h2 className="text-base font-bold text-[#101E2B]">Company Contact & Site Settings</h2>
              <p className="mt-1 text-xs text-stone-500">
                Saved directly to Cloud Firestore (`settings/main`).
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-stone-700">Primary Phone</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={settingsForm.phone}
                    onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] px-3.5 py-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700">Secondary Phone</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={settingsForm.secondaryPhone}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, secondaryPhone: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] px-3.5 py-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700">WhatsApp Number</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={settingsForm.whatsapp}
                    onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] px-3.5 py-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700">Official Email</label>
                  <input
                    type="email"
                    dir="ltr"
                    value={settingsForm.email}
                    onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] px-3.5 py-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700">Address</label>
                  <input
                    type="text"
                    value={settingsForm.addressEn}
                    onChange={(e) => setSettingsForm({ ...settingsForm, addressEn: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] px-3.5 py-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700">Working Hours</label>
                  <input
                    type="text"
                    value={settingsForm.workingHoursEn}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, workingHoursEn: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#DFD5C9] bg-[#FBF8F4] px-3.5 py-2.5 text-xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 rounded-xl bg-[#0167C1] px-6 py-2.5 text-xs font-bold text-white transition hover:bg-[#091622]"
              >
                Save Website Settings
              </button>
            </form>
          )}
        </main>
      </div>

      {/* Confirmation Modal for Sign Out, Complaint/Inquiry Actions, Deletes & Settings */}
      <ConfirmModal
        open={Boolean(confirmState)}
        title={confirmState?.title || ''}
        message={confirmState?.message || ''}
        confirmLabel={confirmState?.confirmLabel || 'Confirm'}
        cancelLabel="Cancel"
        variant={confirmState?.variant || 'primary'}
        onConfirm={() => confirmState?.onConfirm?.()}
        onCancel={() => setConfirmState(null)}
      />
    </div>
  );
}
