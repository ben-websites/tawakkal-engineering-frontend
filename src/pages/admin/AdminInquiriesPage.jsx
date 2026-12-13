import { useEffect, useState } from 'react';
import { Calendar, Mail, MapPin, Phone, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { adminApi } from '../../services/api';
import { INQUIRY_STATUS_META } from '../../utils/localize';
import { ConfirmModal } from '../../components/ui/ConfirmModal';

export function AdminInquiriesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  const loadInquiries = async () => {
    try {
      const data = await adminApi.getInquiries();
      setItems(data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInquiries();
  }, []);

  const updateStatus = async (item, nextStatus) => {
    try {
      await adminApi.updateInquiry(item.id, { status: nextStatus });
      toast.success(`Inquiry marked as "${INQUIRY_STATUS_META[nextStatus]?.en || nextStatus}".`);
      setItems((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, status: nextStatus } : i))
      );
    } catch (err) {
      toast.error(err.message);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setBusy(true);
    try {
      await adminApi.deleteInquiry(deleteTarget.id);
      toast.success('Inquiry deleted permanently.');
      setItems((prev) => prev.filter((i) => i.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  const filtered = filter === 'all' ? items : items.filter((i) => i.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#101E2B]">Customer Inquiries</h1>
          <p className="mt-1 text-sm text-slate-500">
            Review incoming contact requests and track follow-up status (New, In Progress, Resolved).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            ['all', 'All'],
            ['new', 'New'],
            ['in_progress', 'In Progress'],
            ['resolved', 'Resolved'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                filter === key
                  ? 'bg-[#0167C1] text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p className="text-sm text-slate-500">Loading inquiries...</p>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
          No inquiries in this view.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const st = INQUIRY_STATUS_META[item.status] || INQUIRY_STATUS_META.new;
            const dateStr = item.createdAt
              ? new Date(item.createdAt).toLocaleString()
              : 'Recently';

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-base font-bold text-[#101E2B]">{item.name}</h2>
                      {item.companyName && (
                        <span className="text-xs text-slate-500">· {item.companyName}</span>
                      )}
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${st.badge}`}
                      >
                        {st.en}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-500">
                      {item.phone && (
                        <a href={`tel:${item.phone}`} className="inline-flex items-center gap-1 hover:text-[#0167C1]">
                          <Phone className="h-3.5 w-3.5" /> {item.phone}
                        </a>
                      )}
                      {item.email && (
                        <a href={`mailto:${item.email}`} className="inline-flex items-center gap-1 hover:text-[#0167C1]">
                          <Mail className="h-3.5 w-3.5" /> {item.email}
                        </a>
                      )}
                      {item.location && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" /> {item.location}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" /> {dateStr}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={item.status || 'new'}
                      onChange={(e) => updateStatus(item, e.target.value)}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
                    >
                      <option value="new">New</option>
                      <option value="in_progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                      title="Delete Inquiry"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 rounded-xl bg-slate-50 p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#0167C1]">
                    Service: {item.service || 'General Inquiry'}
                  </div>
                  <p className="mt-1.5 whitespace-pre-line text-sm text-slate-700">
                    {item.message}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Customer Inquiry?"
        message={`Are you sure you want to permanently delete the inquiry from "${deleteTarget?.name}"?`}
        confirmLabel="Yes, Delete"
        cancelLabel="Cancel"
        variant="danger"
        loading={busy}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
