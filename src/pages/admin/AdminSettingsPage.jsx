import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { adminApi } from '../../services/api';
import { useSite } from '../../context/SiteContext';
import { ConfirmModal } from '../../components/ui/ConfirmModal';

export function AdminSettingsPage() {
  const { refreshSiteData } = useSite();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminApi
      .getSettings()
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
      await adminApi.updateSettings(form);
      toast.success('Website settings saved successfully.');
      setConfirmOpen(false);
      refreshSiteData();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading || !form) {
    return <p className="text-sm text-slate-500">Loading settings...</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#101E2B]">Website Settings</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage contact phone, WhatsApp, email, Karachi office address, and language options.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-[#0167C1] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0875CE]"
        >
          <Save className="h-4 w-4" />
          Save Settings
        </button>
      </div>

      <div className="space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="text-base font-bold text-[#101E2B]">Contact Information</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-slate-700">Phone Number</label>
              <input
                value={form.phone || ''}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">WhatsApp Number</label>
              <input
                value={form.whatsapp || ''}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Official Email</label>
              <input
                type="email"
                value={form.email || ''}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700">Office Address (EN)</label>
              <input
                value={form.address?.en || ''}
                onChange={(e) => updateBilingual('address', 'en', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Office Address (UR)</label>
              <input
                dir="rtl"
                value={form.address?.ur || ''}
                onChange={(e) => updateBilingual('address', 'ur', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Working Hours (EN)</label>
              <input
                value={form.workingHours?.en || ''}
                onChange={(e) => updateBilingual('workingHours', 'en', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Working Hours (UR)</label>
              <input
                dir="rtl"
                value={form.workingHours?.ur || ''}
                onChange={(e) => updateBilingual('workingHours', 'ur', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="text-base font-bold text-[#101E2B]">Language & SEO Configuration</h2>
          <div className="flex flex-wrap items-center gap-6">
            <label className="inline-flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={form.enableUrdu !== false}
                onChange={(e) => setForm({ ...form, enableUrdu: e.target.checked })}
                className="h-4 w-4 accent-[#0167C1]"
              />
              Enable Urdu (اردو) Bilingual Switcher
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700">Default SEO Title (EN)</label>
              <input
                value={form.seoTitle?.en || ''}
                onChange={(e) => updateBilingual('seoTitle', 'en', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700">Default SEO Title (UR)</label>
              <input
                dir="rtl"
                value={form.seoTitle?.ur || ''}
                onChange={(e) => updateBilingual('seoTitle', 'ur', e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
        </section>
      </div>

      <ConfirmModal
        open={confirmOpen}
        title="Save Website Settings?"
        message="Confirm updating contact details and configuration across the public website."
        confirmLabel="Yes, Save Settings"
        cancelLabel="Cancel"
        variant="primary"
        loading={saving}
        onConfirm={handleConfirmSave}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
