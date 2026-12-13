import { useEffect, useState } from 'react';
import { Eye, EyeOff, Pencil, Plus, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { adminApi } from '../../services/api';
import { useSite } from '../../context/SiteContext';
import { SERVICE_DIVISION_META } from '../../utils/localize';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { ImageUploader } from '../../components/ui/ImageUploader';

const emptyService = {
  title: { en: '', ur: '' },
  slug: '',
  division: 'construction-civil',
  shortDescription: { en: '', ur: '' },
  description: { en: '', ur: '' },
  scopeTextEn: '',
  scopeTextUr: '',
  coverImage: '',
  seoTitle: { en: '', ur: '' },
  seoDescription: { en: '', ur: '' },
  order: 1,
  featured: true,
  published: true,
};

export function AdminServicesPage() {
  const { refreshSiteData } = useSite();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyService);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadServices = async () => {
    try {
      const data = await adminApi.getServices();
      setItems(data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyService, order: items.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({
      title: { en: item.title?.en || '', ur: item.title?.ur || '' },
      slug: item.slug || '',
      division: item.division || 'construction-civil',
      shortDescription: {
        en: item.shortDescription?.en || '',
        ur: item.shortDescription?.ur || '',
      },
      description: {
        en: item.description?.en || '',
        ur: item.description?.ur || '',
      },
      scopeTextEn: (item.scopeOfWork || []).map((s) => s.en || '').join('\n'),
      scopeTextUr: (item.scopeOfWork || []).map((s) => s.ur || '').join('\n'),
      coverImage: item.coverImage || '',
      seoTitle: { en: item.seoTitle?.en || '', ur: item.seoTitle?.ur || '' },
      seoDescription: {
        en: item.seoDescription?.en || '',
        ur: item.seoDescription?.ur || '',
      },
      order: item.order ?? 1,
      featured: Boolean(item.featured),
      published: item.published !== false,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const enLines = form.scopeTextEn
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      const urLines = form.scopeTextUr.split('\n').map((l) => l.trim());
      const scopeOfWork = enLines.map((en, idx) => ({
        en,
        ur: urLines[idx] || '',
      }));

      const payload = {
        title: form.title,
        slug: form.slug,
        division: form.division,
        shortDescription: form.shortDescription,
        description: form.description,
        scopeOfWork,
        coverImage: form.coverImage,
        seoTitle: form.seoTitle,
        seoDescription: form.seoDescription,
        order: Number(form.order) || 1,
        featured: form.featured,
        published: form.published,
      };

      if (editingId) {
        await adminApi.updateService(editingId, payload);
        toast.success('Service updated successfully.');
      } else {
        await adminApi.createService(payload);
        toast.success('Service created successfully.');
      }

      setModalOpen(false);
      await loadServices();
      refreshSiteData();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (item) => {
    try {
      await adminApi.updateService(item.id, {
        ...item,
        published: !item.published,
      });
      toast.success(
        item.published ? 'Service unpublished from public site.' : 'Service published live.'
      );
      await loadServices();
      refreshSiteData();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await adminApi.deleteService(deleteTarget.id);
      toast.success('Service deleted permanently.');
      setDeleteTarget(null);
      await loadServices();
      refreshSiteData();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#101E2B]">Services Management</h1>
          <p className="mt-1 text-sm text-slate-500">
            Create, edit, publish, or remove engineering services (English + Urdu).
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-[#0167C1] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0875CE]"
        >
          <Plus className="h-4 w-4" />
          Add Service
        </button>
      </div>

      {loading ? (
        <p className="text-sm text-slate-500">Loading services...</p>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Service</th>
                  <th className="px-5 py-3.5">Division</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={item.coverImage || 'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188733/tawakkal-engineering/site/commercial-building.jpg'}
                          alt={item.title?.en}
                          className="h-11 w-16 rounded-lg object-cover bg-slate-100"
                        />
                        <div>
                          <div className="font-semibold text-[#101E2B]">{item.title?.en}</div>
                          <div className="text-xs text-slate-400" dir="rtl">
                            {item.title?.ur || '—'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs font-medium text-slate-600">
                      {SERVICE_DIVISION_META[item.division]?.en || item.division}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          item.published !== false
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {item.published !== false ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => togglePublish(item)}
                          title={item.published !== false ? 'Unpublish' : 'Publish'}
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
                        >
                          {item.published !== false ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          title="Edit"
                          className="rounded-lg border border-slate-200 p-2 text-[#0167C1] hover:bg-[#EBF4FC]"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          title="Delete"
                          className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create/Edit Service Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#091622]/55 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-[#101E2B]">
                {editingId ? 'Edit Service' : 'Create New Service'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Title (English) *</label>
                  <input
                    required
                    value={form.title.en}
                    onChange={(e) => setForm({ ...form, title: { ...form.title, en: e.target.value } })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Title (Urdu — اردو)</label>
                  <input
                    dir="rtl"
                    value={form.title.ur}
                    onChange={(e) => setForm({ ...form, title: { ...form.title, ur: e.target.value } })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Division</label>
                  <select
                    value={form.division}
                    onChange={(e) => setForm({ ...form, division: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm"
                  >
                    {Object.entries(SERVICE_DIVISION_META).map(([key, meta]) => (
                      <option key={key} value={key}>
                        {meta.number} - {meta.en}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">URL Slug (optional)</label>
                  <input
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="auto-generated-from-title"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Display Order</label>
                  <input
                    type="number"
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Short Summary (English)</label>
                  <textarea
                    rows={2}
                    value={form.shortDescription.en}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        shortDescription: { ...form.shortDescription, en: e.target.value },
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Short Summary (Urdu)</label>
                  <textarea
                    rows={2}
                    dir="rtl"
                    value={form.shortDescription.ur}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        shortDescription: { ...form.shortDescription, ur: e.target.value },
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Full Description (English)</label>
                  <textarea
                    rows={4}
                    value={form.description.en}
                    onChange={(e) =>
                      setForm({ ...form, description: { ...form.description, en: e.target.value } })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Full Description (Urdu)</label>
                  <textarea
                    rows={4}
                    dir="rtl"
                    value={form.description.ur}
                    onChange={(e) =>
                      setForm({ ...form, description: { ...form.description, ur: e.target.value } })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Scope of Work — EN (one item per line)
                  </label>
                  <textarea
                    rows={3}
                    value={form.scopeTextEn}
                    onChange={(e) => setForm({ ...form, scopeTextEn: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Scope of Work — UR (one item per line)
                  </label>
                  <textarea
                    rows={3}
                    dir="rtl"
                    value={form.scopeTextUr}
                    onChange={(e) => setForm({ ...form, scopeTextUr: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <ImageUploader
                label="Cover Image"
                folder="services"
                value={form.coverImage}
                onChange={(url) => setForm({ ...form, coverImage: url })}
              />

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(e) => setForm({ ...form, published: e.target.checked })}
                    className="h-4 w-4 rounded accent-[#0167C1]"
                  />
                  Published on Public Site
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="h-4 w-4 rounded accent-[#0167C1]"
                  />
                  Feature on Homepage
                </label>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-slate-200 px-5 py-2 text-sm font-medium text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-[#0167C1] px-6 py-2 text-sm font-semibold text-white hover:bg-[#0875CE] disabled:opacity-60"
                >
                  {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Service?"
        message={`Are you sure you want to permanently delete "${deleteTarget?.title?.en}"? This action cannot be undone.`}
        confirmLabel="Yes, Delete Service"
        cancelLabel="Cancel"
        variant="danger"
        loading={saving}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
