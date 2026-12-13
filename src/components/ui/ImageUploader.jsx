import { useState } from 'react';
import imageCompression from 'browser-image-compression';
import { CloudUpload, Loader2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { adminApi } from '../../services/api';

export function ImageUploader({
  value = '',
  onChange,
  onUploaded,
  folder = 'uploads',
  label = 'Image (Cloudinary)',
}) {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type)) {
      toast.error('Only JPEG, PNG, and WebP images are allowed.');
      return;
    }

    setUploading(true);
    try {
      const compressed = await imageCompression(file, {
        maxSizeMB: 1.2,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
      });
      const res = await adminApi.uploadImage(compressed, folder);
      onChange?.(res.data.url);
      onUploaded?.(res.data);
      toast.success('Image uploaded to Cloudinary.');
    } catch (err) {
      toast.error(err.message || 'Cloudinary image upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder="https://res.cloudinary.com/..."
          className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#101E2B] focus:border-[#0167C1] focus:outline-none"
        />
        <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#0167C1] bg-[#EBF4FC] px-4 py-2.5 text-xs font-semibold text-[#0167C1] transition hover:bg-[#0167C1] hover:text-white">
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <CloudUpload className="h-4 w-4" />}
          <span>{uploading ? 'Uploading...' : 'Upload to Cloudinary'}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={handleFileChange}
            disabled={uploading}
          />
        </label>
      </div>

      {value && (
        <div className="relative mt-2 inline-block overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          <img
            src={value}
            alt="Preview"
            className="h-28 w-48 object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <button
            type="button"
            onClick={() => {
              onChange?.('');
              onUploaded?.({ url: '', publicId: '' });
            }}
            title="Remove image"
            className="absolute right-1.5 top-1.5 rounded-full bg-[#091622]/80 p-1 text-white hover:bg-red-600"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
