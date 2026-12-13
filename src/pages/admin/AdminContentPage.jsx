import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { adminApi } from '../../services/api';
import { useSite } from '../../context/SiteContext';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { ImageUploader } from '../../components/ui/ImageUploader';

export function AdminContentPage() {
  const { refreshSiteData } = useSite();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminApi
      .getCompany()
      .then((data) => setForm(data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  const updateBilingual = (field, lang, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: { ...(prev[field] || {}), [lang]: value },
    }));
  };

  const handleConfirmSave = async () => {
    setSaving(true);
    try {
      await adminApi.updateCompany(form);
      toast.success('Website content published successfully.');
      setConfirmOpen(false);
      refreshSiteData();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading || !form) {
    return <p className="text-sm text-slate-500">Loading company content...</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#101E2B]">Website Content</h1>
          <p className="mt-1 text-sm text-slate-500">
            Update Homepage hero headlines, About Us history, mission, vision, and owner message in English & Urdu.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-[#0167C1] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0875CE]"
        >
          <Save className="h-4 w-4" />
          Save & Publish
        </button>
      </div>

      <div className="space-y-6">
        {/* Homepage Hero Section */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="text-base font-bold text-[#101E2B]">Homepage Hero</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700">Hero Primary Word (EN)</label>
              <input
                value={form.heroTitlePrimary?.en || ''}
                onChange={(e) => updateBilingual('heroTitlePrimary', 'en', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Hero Primary Word (UR)</label>
              <input
                dir="rtl"
                value={form.heroTitlePrimary?.ur || ''}
                onChange={(e) => updateBilingual('heroTitlePrimary', 'ur', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Hero Italic Accent Word (EN)</label>
              <input
                value={form.heroTitleAccent?.en || ''}
                onChange={(e) => updateBilingual('heroTitleAccent', 'en', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Hero Accent Word (UR)</label>
              <input
                dir="rtl"
                value={form.heroTitleAccent?.ur || ''}
                onChange={(e) => updateBilingual('heroTitleAccent', 'ur', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Hero Subtitle (EN)</label>
              <textarea
                rows={2}
                value={form.heroSubtitle?.en || ''}
                onChange={(e) => updateBilingual('heroSubtitle', 'en', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Hero Subtitle (UR)</label>
              <textarea
                rows={2}
                dir="rtl"
                value={form.heroSubtitle?.ur || ''}
                onChange={(e) => updateBilingual('heroSubtitle', 'ur', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
        </section>

        {/* About Statement & History */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="text-base font-bold text-[#101E2B]">About Us, Mission & Vision</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700">Editorial Statement (EN)</label>
              <textarea
                rows={3}
                value={form.aboutStatement?.en || ''}
                onChange={(e) => updateBilingual('aboutStatement', 'en', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Editorial Statement (UR)</label>
              <textarea
                rows={3}
                dir="rtl"
                value={form.aboutStatement?.ur || ''}
                onChange={(e) => updateBilingual('aboutStatement', 'ur', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Company History (EN)</label>
              <textarea
                rows={4}
                value={form.history?.en || ''}
                onChange={(e) => updateBilingual('history', 'en', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Company History (UR)</label>
              <textarea
                rows={4}
                dir="rtl"
                value={form.history?.ur || ''}
                onChange={(e) => updateBilingual('history', 'ur', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Mission (EN)</label>
              <textarea
                rows={3}
                value={form.mission?.en || ''}
                onChange={(e) => updateBilingual('mission', 'en', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Mission (UR)</label>
              <textarea
                rows={3}
                dir="rtl"
                value={form.mission?.ur || ''}
                onChange={(e) => updateBilingual('mission', 'ur', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Vision (EN)</label>
              <textarea
                rows={3}
                value={form.vision?.en || ''}
                onChange={(e) => updateBilingual('vision', 'en', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Vision (UR)</label>
              <textarea
                rows={3}
                dir="rtl"
                value={form.vision?.ur || ''}
                onChange={(e) => updateBilingual('vision', 'ur', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
        </section>

        {/* Owner / Leadership Profile */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="text-base font-bold text-[#101E2B]">Owner / Leadership Message</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700">Owner Name (EN)</label>
              <input
                value={form.ownerName?.en || ''}
                onChange={(e) => updateBilingual('ownerName', 'en', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Owner Name (UR)</label>
              <input
                dir="rtl"
                value={form.ownerName?.ur || ''}
                onChange={(e) => updateBilingual('ownerName', 'ur', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Owner Message (EN)</label>
              <textarea
                rows={3}
                value={form.ownerMessage?.en || ''}
                onChange={(e) => updateBilingual('ownerMessage', 'en', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Owner Message (UR)</label>
              <textarea
                rows={3}
                dir="rtl"
                value={form.ownerMessage?.ur || ''}
                onChange={(e) => updateBilingual('ownerMessage', 'ur', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Owner Executive Bio (EN)</label>
              <textarea
                rows={4}
                value={form.ownerBio?.en || ''}
                onChange={(e) => updateBilingual('ownerBio', 'en', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Owner Executive Bio (UR)</label>
              <textarea
                rows={4}
                dir="rtl"
                value={form.ownerBio?.ur || ''}
                onChange={(e) => updateBilingual('ownerBio', 'ur', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
          <ImageUploader
            label="Owner Portrait Photo"
            folder="company"
            value={form.ownerPhoto || ''}
            onChange={(url) => setForm({ ...form, ownerPhoto: url })}
          />
        </section>
      </div>

      <ConfirmModal
        open={confirmOpen}
        title="Publish Website Content Changes?"
        message="This will immediately update the live Homepage and About Us pages for all public visitors."
        confirmLabel="Yes, Publish Changes"
        cancelLabel="Cancel"
        variant="primary"
        loading={saving}
        onConfirm={handleConfirmSave}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
