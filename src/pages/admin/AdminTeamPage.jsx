import { useEffect, useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { adminApi } from '../../services/api';
import { useSite } from '../../context/SiteContext';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { ImageUploader } from '../../components/ui/ImageUploader';

const emptyMember = {
  name: { en: '', ur: '' },
  role: { en: '', ur: '' },
  department: 'Civil Engineering',
  bio: { en: '', ur: '' },
  photoUrl: '',
  email: '',
  phone: '',
  order: 1,
  isLeadership: false,
  published: true,
};

export function AdminTeamPage() {
  const { refreshSiteData } = useSite();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyMember);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadTeam = async () => {
    try {
      const data = await adminApi.getTeam();
      setItems(data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTeam();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyMember, order: items.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({
      name: { en: item.name?.en || '', ur: item.name?.ur || '' },
      role: { en: item.role?.en || '', ur: item.role?.ur || '' },
      department: item.department || 'Engineering',
      bio: { en: item.bio?.en || '', ur: item.bio?.ur || '' },
      photoUrl: item.photoUrl || '',
      email: item.email || '',
      phone: item.phone || '',
      order: item.order ?? 1,
      isLeadership: Boolean(item.isLeadership),
      published: item.published !== false,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, order: Number(form.order) || 1 };
      if (editingId) {
        await adminApi.updateTeamMember(editingId, payload);
        toast.success('Team profile updated.');
      } else {
        await adminApi.createTeamMember(payload);
        toast.success('Team member added.');
      }
      setModalOpen(false);
      await loadTeam();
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
      await adminApi.deleteTeamMember(deleteTarget.id);
      toast.success('Team profile deleted.');
      setDeleteTarget(null);
      await loadTeam();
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
          <h1 className="text-2xl font-bold text-[#101E2B]">Team Management</h1>
          <p className="mt-1 text-sm text-slate-500">
            Update owner, management, engineers, and technical staff profiles.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-[#0167C1] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0875CE]"
        >
          <Plus className="h-4 w-4" />
          Add Team Member
        </button>
      </div>

      {loading ? (
        <p className="text-sm text-slate-500">Loading team...</p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {items.map((member) => (
            <div
              key={member.id}
              className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-[#EBF4FC]">
                {member.photoUrl ? (
                  <img
                    src={member.photoUrl}
                    alt={member.name?.en}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-3">
                    <img src="/tawakkal-engineering-icon.svg" alt="" className="h-full w-full" />
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#7A5C43]">
                  {member.department}
                </div>
                <h3 className="text-base font-bold text-[#101E2B]">{member.name?.en}</h3>
                <p className="text-xs font-medium text-[#0167C1]">{member.role?.en}</p>
                <p className="mt-2 line-clamp-2 text-xs text-slate-500">{member.bio?.en}</p>
              </div>
              <div className="flex shrink-0 gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(member)}
                  className="rounded-lg border border-slate-200 p-2 text-[#0167C1] hover:bg-[#EBF4FC]"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(member)}
                  className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#091622]/55 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-[#101E2B]">
                {editingId ? 'Edit Team Profile' : 'Add Team Member'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Full Name (English) *</label>
                  <input
                    required
                    value={form.name.en}
                    onChange={(e) => setForm({ ...form, name: { ...form.name, en: e.target.value } })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Full Name (Urdu)</label>
                  <input
                    dir="rtl"
                    value={form.name.ur}
                    onChange={(e) => setForm({ ...form, name: { ...form.name, ur: e.target.value } })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Role / Title (English)</label>
                  <input
                    value={form.role.en}
                    onChange={(e) => setForm({ ...form, role: { ...form.role, en: e.target.value } })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Role / Title (Urdu)</label>
                  <input
                    dir="rtl"
                    value={form.role.ur}
                    onChange={(e) => setForm({ ...form, role: { ...form.role, ur: e.target.value } })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Department</label>
                  <input
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Email (optional)</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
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
                  <label className="text-xs font-semibold text-slate-700">Biography (English)</label>
                  <textarea
                    rows={3}
                    value={form.bio.en}
                    onChange={(e) => setForm({ ...form, bio: { ...form.bio, en: e.target.value } })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Biography (Urdu)</label>
                  <textarea
                    rows={3}
                    dir="rtl"
                    value={form.bio.ur}
                    onChange={(e) => setForm({ ...form, bio: { ...form.bio, ur: e.target.value } })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <ImageUploader
                label="Profile Photo"
                folder="team"
                value={form.photoUrl}
                onChange={(url) => setForm({ ...form, photoUrl: url })}
              />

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
                  {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Add Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Remove Team Member?"
        message={`Are you sure you want to permanently remove "${deleteTarget?.name?.en}" from Our Team?`}
        confirmLabel="Yes, Remove"
        cancelLabel="Cancel"
        variant="danger"
        loading={saving}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
