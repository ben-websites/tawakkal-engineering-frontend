import { useEffect, useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { adminApi } from '../../services/api';
import { PROJECT_CATEGORY_META } from '../../utils/localize';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { ImageUploader } from '../../components/ui/ImageUploader';

const emptyItem = {
  title: { en: '', ur: '' },
  caption: { en: '', ur: '' },
  category: 'commercial',
  location: { en: 'Karachi, Pakistan', ur: 'کراچی، پاکستان' },
  imageUrl: '',
  imagePublicId: '',
  published: true,
};

export function AdminGalleryPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyItem);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadGallery = async () => {
    try {
      const data = await adminApi.getGallery();
      setItems(data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGallery();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.imageUrl) {
      toast.error('Please upload an image or provide an image URL.');
      return;
    }
    setSaving(true);
    try {
      await adminApi.createGalleryItem(form);
      toast.success('Photo added to gallery.');
      setModalOpen(false);
      setForm(emptyItem);
      await loadGallery();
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
      await adminApi.deleteGalleryItem(deleteTarget.id);
      toast.success('Gallery photo deleted.');
      setDeleteTarget(null);
      await loadGallery();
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
          <h1 className="text-2xl font-bold text-[#101E2B]">Gallery Management</h1>
          <p className="mt-1 text-sm text-slate-500">
            Upload, caption, categorize, and organize site photography.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(emptyItem);
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-full bg-[#0167C1] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0875CE]"
        >
          <Plus className="h-4 w-4" />
          Upload Photo
        </button>
      </div>

      {loading ? (
        <p className="text-sm text-slate-500">Loading gallery...</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <img
                src={item.imageUrl}
                alt={item.title?.en}
                className="h-48 w-full object-cover bg-slate-100"
              />
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0167C1]">
                      {PROJECT_CATEGORY_META[item.category]?.en || item.category}
                    </span>
                    <h3 className="mt-0.5 text-sm font-bold text-[#101E2B]">
                      {item.title?.en || 'Untitled Photo'}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                      {item.caption?.en}
                    </p>
                  </div>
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
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#091622]/55 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-[#101E2B]">Add Gallery Photograph</h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-6 space-y-5">
              <ImageUploader
                label="Photograph (Cloudinary) *"
                folder="gallery"
                value={form.imageUrl}
                onChange={(url) => setForm({ ...form, imageUrl: url })}
                onUploaded={(meta) =>
                  setForm((prev) => ({
                    ...prev,
                    imageUrl: meta.url || prev.imageUrl,
                    imagePublicId: meta.publicId || '',
                  }))
                }
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Title (English)</label>
                  <input
                    required
                    value={form.title.en}
                    onChange={(e) => setForm({ ...form, title: { ...form.title, en: e.target.value } })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Title (Urdu)</label>
                  <input
                    dir="rtl"
                    value={form.title.ur}
                    onChange={(e) => setForm({ ...form, title: { ...form.title, ur: e.target.value } })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm"
                  >
                    {categoryEntries.map(([key, meta]) => (
                      <option key={key} value={key}>
                        {meta.en}
                      </option>
                    ))}
                  </select>
                </div>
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
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Caption (English)</label>
                  <textarea
                    rows={2}
                    value={form.caption.en}
                    onChange={(e) =>
                      setForm({ ...form, caption: { ...form.caption, en: e.target.value } })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Caption (Urdu)</label>
                  <textarea
                    rows={2}
                    dir="rtl"
                    value={form.caption.ur}
                    onChange={(e) =>
                      setForm({ ...form, caption: { ...form.caption, ur: e.target.value } })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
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
                  {saving ? 'Saving...' : 'Add to Gallery'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Gallery Image?"
        message={`Are you sure you want to permanently remove "${deleteTarget?.title?.en || 'this photo'}" from the gallery?`}
        confirmLabel="Yes, Delete"
        cancelLabel="Cancel"
        variant="danger"
        loading={saving}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
