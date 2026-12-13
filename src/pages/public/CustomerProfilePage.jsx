import { useEffect, useState } from 'react';
import { Navigate } from 'react-router';
import { Calendar, Inbox, Save, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { authApi } from '../../services/api';
import { INQUIRY_STATUS_META } from '../../utils/localize';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { PillButton } from '../../components/ui/PillButton';

export function CustomerProfilePage() {
  const { user, profile, isAdmin, loading, refreshProfile } = useAuth();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    companyName: '',
    city: 'Karachi, Pakistan',
  });
  const [inquiries, setInquiries] = useState([]);
  const [loadingInquiries, setLoadingInquiries] = useState(true);
  const [confirmSave, setConfirmSave] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name || user?.displayName || '',
        phone: profile.phone || '',
        companyName: profile.companyName || '',
        city: profile.city || 'Karachi, Pakistan',
      });
    }
  }, [profile, user]);

  useEffect(() => {
    if (!user) return;
    authApi
      .getMyInquiries()
      .then((data) => setInquiries(Array.isArray(data) ? data : []))
      .catch(() => setInquiries([]))
      .finally(() => setLoadingInquiries(false));
  }, [user]);

  if (!loading && !user) {
    return <Navigate to="/login" replace />;
  }

  if (!loading && isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  const handleSave = async () => {
    setSaving(true);
    try {
      await authApi.updateMe(form);
      await refreshProfile();
      toast.success('Profile updated successfully.');
      setConfirmSave(false);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0167C1]">
            <User className="h-3.5 w-3.5" />
            Customer Account
          </span>
          <h1 className="mt-2 text-3xl font-bold text-[#101E2B]">
            Welcome, {profile?.name || user?.displayName || 'Client'}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{user?.email}</p>
        </div>
        <PillButton to="/contact" variant="primary" size="sm">
          Submit New Inquiry
        </PillButton>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Profile Form */}
        <div className="rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] p-7 lg:col-span-5">
          <h2 className="text-lg font-bold text-[#101E2B]">Account Details</h2>
          <div className="mt-5 space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-700">Full Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Phone / WhatsApp</label>
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Company / Organization</label>
              <input
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">City</label>
              <input
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#DFD5C9] bg-white px-4 py-2.5 text-sm"
              />
            </div>
            <button
              type="button"
              onClick={() => setConfirmSave(true)}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0167C1] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0875CE]"
            >
              <Save className="h-4 w-4" />
              Save Profile Changes
            </button>
          </div>
        </div>

        {/* Submitted Inquiries */}
        <div className="rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] p-7 lg:col-span-7">
          <div className="flex items-center gap-2">
            <Inbox className="h-5 w-5 text-[#0167C1]" />
            <h2 className="text-lg font-bold text-[#101E2B]">My Project Inquiries</h2>
          </div>

          {loadingInquiries ? (
            <p className="mt-6 text-sm text-slate-500">Loading your inquiries...</p>
          ) : inquiries.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-[#DFD5C9] bg-[#F6F1EB] p-8 text-center">
              <p className="text-sm text-slate-600">
                You haven’t submitted any project inquiries with this email yet.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              {inquiries.map((inq) => {
                const st = INQUIRY_STATUS_META[inq.status] || INQUIRY_STATUS_META.new;
                return (
                  <div
                    key={inq.id}
                    className="rounded-2xl border border-[#E7DED3] bg-white p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#0167C1]">
                        {inq.service}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${st.badge}`}
                      >
                        {st.en}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">{inq.message}</p>
                    <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-slate-400">
                      <Calendar className="h-3.5 w-3.5" />
                      {inq.createdAt ? new Date(inq.createdAt).toLocaleString() : 'Submitted'}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        open={confirmSave}
        title="Save Profile Updates?"
        message="Confirm updating your customer profile information."
        confirmLabel="Yes, Save Changes"
        cancelLabel="Cancel"
        loading={saving}
        onConfirm={handleSave}
        onCancel={() => setConfirmSave(false)}
      />
    </div>
  );
}
