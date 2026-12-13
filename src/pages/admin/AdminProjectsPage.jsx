import { useEffect, useState } from 'react';
import { Pencil, Plus, Star, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { adminApi } from '../../services/api';
import { useSite } from '../../context/SiteContext';
import { PROJECT_CATEGORY_META, PROJECT_STATUS_META } from '../../utils/localize';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { ImageUploader } from '../../components/ui/ImageUploader';

const emptyProject = {
  title: { en: '', ur: '' },
  slug: '',
  category: 'petrol-pumps',
  status: 'completed',
  location: { en: 'Karachi, Pakistan', ur: 'کراچی، پاکستان' },
  client: '',
  year: String(new Date().getFullYear()),
  shortDescription: { en: '', ur: '' },
  description: { en: '', ur: '' },
  servicesEn: '',
  servicesUr: '',
  coverImage: '',
  extraImages: '',
  featured: false,
  published: true,
};

export function AdminProjectsPage() {
  const { refreshSiteData } = useSite();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyProject);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadProjects = async () => {
    try {
      const data = await adminApi.getProjects();
      setItems(data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyProject);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({
      title: { en: item.title?.en || '', ur: item.title?.ur || '' },
      slug: item.slug || '',
      category: item.category || 'commercial',
      status: item.status || 'ongoing',
      location: {
        en: item.location?.en || 'Karachi, Pakistan',
        ur: item.location?.ur || 'کراچی، پاکستان',
      },
      client: item.client || '',
      year: item.year || '',
      shortDescription: {
        en: item.shortDescription?.en || '',
        ur: item.shortDescription?.ur || '',
      },
      description: {
        en: item.description?.en || '',
        ur: item.description?.ur || '',
      },
      servicesEn: (item.servicesPerformed || []).map((s) => s.en || '').join('\n'),
      servicesUr: (item.servicesPerformed || []).map((s) => s.ur || '').join('\n'),
      coverImage: item.coverImage || '',
      extraImages: (item.images || [])
        .filter((img) => img !== item.coverImage)
        .join('\n'),
      featured: Boolean(item.featured),
      published: item.published !== false,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const enLines = form.servicesEn
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      const urLines = form.servicesUr.split('\n').map((l) => l.trim());
      const servicesPerformed = enLines.map((en, idx) => ({
        en,
        ur: urLines[idx] || '',
      }));

      const extraList = form.extraImages
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      const images = [form.coverImage, ...extraList].filter(Boolean);

      const payload = {
        title: form.title,
        slug: form.slug,
        category: form.category,
        status: form.status,
        location: form.location,
        client: form.client,
        year: form.year,
        shortDescription: form.shortDescription,
        description: form.description,
        servicesPerformed,
        coverImage: form.coverImage,
        images,
        featured: form.featured,
        published: form.published,
      };

      if (editingId) {
        await adminApi.updateProject(editingId, payload);
        toast.success('Project updated successfully.');
      } else {
        await adminApi.createProject(payload);
        toast.success('Project created successfully.');
      }

      setModalOpen(false);
      await loadProjects();
      refreshSiteData();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await adminApi.deleteProject(deleteTarget.id);
      toast.success('Project deleted permanently.');
      setDeleteTarget(null);
      await loadProjects();
      refreshSiteData();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const categoryEntries = Object.entries(PROJECT_CATEGORY_META).filter(([k]) => k !== 'all');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#101E2B]">Projects Portfolio</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage completed and ongoing projects, categories, photos, and homepage featuring.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-[#0167C1] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0875CE]"
        >
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </div>

      {loading ? (
        <p className="text-sm text-slate-500">Loading projects...</p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => {
            const st = PROJECT_STATUS_META[item.status] || PROJECT_STATUS_META.ongoing;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <div className="relative h-44 bg-slate-100">
                  <img
                    src={item.coverImage || 'https://res.cloudinary.com/da8mvgjvl/image/upload/f_auto,q_auto/v1797188733/tawakkal-engineering/site/commercial-building.jpg'}
                    alt={item.title?.en}
                    className="h-full w-full object-cover"
                  />
                  <span
                    className={`absolute left-3 top-3 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${st.badge}`}
                  >
                    {st.en}
                  </span>
                  {item.featured && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#091622]/85 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                      <Star className="h-3 w-3 fill-amber-300" /> Featured
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0167C1]">
                    {PROJECT_CATEGORY_META[item.category]?.en || item.category} ·{' '}
                    {item.location?.en}
                  </div>
                  <h3 className="mt-1 font-bold text-[#101E2B]">{item.title?.en}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                    {item.shortDescription?.en}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-xs font-medium text-slate-500">
                      {item.published !== false ? 'Published' : 'Draft'}
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        className="rounded-lg border border-slate-200 p-2 text-[#0167C1] hover:bg-[#EBF4FC]"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#091622]/55 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-[#101E2B]">
                {editingId ? 'Edit Project' : 'Add New Project'}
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
                  <label className="text-xs font-semibold text-slate-700">Project Title (English) *</label>
                  <input
                    required
                    value={form.title.en}
                    onChange={(e) => setForm({ ...form, title: { ...form.title, en: e.target.value } })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Project Title (Urdu)</label>
                  <input
                    dir="rtl"
                    value={form.title.ur}
                    onChange={(e) => setForm({ ...form, title: { ...form.title, ur: e.target.value } })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                  >
                    {categoryEntries.map(([key, meta]) => (
                      <option key={key} value={key}>
                        {meta.en}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                  >
                    <option value="completed">Completed</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="upcoming">Upcoming</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Client / Sector</label>
                  <input
                    value={form.client}
                    onChange={(e) => setForm({ ...form, client: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Year</label>
                  <input
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Location (English)</label>
                  <input
                    value={form.location.en}
                    onChange={(e) =>
                      setForm({ ...form, location: { ...form.location, en: e.target.value } })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Location (Urdu)</label>
                  <input
                    dir="rtl"
                    value={form.location.ur}
                    onChange={(e) =>
                      setForm({ ...form, location: { ...form.location, ur: e.target.value } })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Short Summary (EN)</label>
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
                  <label className="text-xs font-semibold text-slate-700">Short Summary (UR)</label>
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
                  <label className="text-xs font-semibold text-slate-700">Full Description (EN)</label>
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
                  <label className="text-xs font-semibold text-slate-700">Full Description (UR)</label>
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
                    Services Performed — EN (1 per line)
                  </label>
                  <textarea
                    rows={3}
                    value={form.servicesEn}
                    onChange={(e) => setForm({ ...form, servicesEn: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Services Performed — UR (1 per line)
                  </label>
                  <textarea
                    rows={3}
                    dir="rtl"
                    value={form.servicesUr}
                    onChange={(e) => setForm({ ...form, servicesUr: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <ImageUploader
                label="Cover Photo"
                folder="projects"
                value={form.coverImage}
                onChange={(url) => setForm({ ...form, coverImage: url })}
              />

              <div className="flex flex-wrap gap-6 pt-2">
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(e) => setForm({ ...form, published: e.target.checked })}
                    className="h-4 w-4 accent-[#0167C1]"
                  />
                  Published
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="h-4 w-4 accent-[#0167C1]"
                  />
                  Featured on Homepage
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
                  {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Project?"
        message={`Are you sure you want to permanently remove "${deleteTarget?.title?.en}" from the portfolio?`}
        confirmLabel="Yes, Delete Project"
        cancelLabel="Cancel"
        variant="danger"
        loading={saving}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
