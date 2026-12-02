import { useState } from 'react';
import { Image as ImageIcon, Upload, X } from 'lucide-react';
import { mediaApi, type MediaAssetItem } from '../services/api';

interface MediaFieldProps {
  label: string;
  value: string;
  previewUrl?: string | null;
  folder: string;
  accept?: string;
  onChange: (value: string, previewUrl?: string) => void;
}

export function MediaField({
  label,
  value,
  previewUrl,
  folder,
  accept = 'image/*,video/*,.pdf',
  onChange,
}: MediaFieldProps) {
  const [busy, setBusy] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [assets, setAssets] = useState<MediaAssetItem[]>([]);
  const [error, setError] = useState('');

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const created = await mediaApi.upload(file, folder);
      onChange(created.url, created.url);
    } catch {
      setError('Upload failed');
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  }

  async function openPicker() {
    setPickerOpen((v) => !v);
    if (!pickerOpen && assets.length === 0) {
      try {
        setAssets(await mediaApi.list());
      } catch {
        setError('Unable to load media library');
      }
    }
  }

  const displayUrl = previewUrl || (value.startsWith('http') || value.startsWith('/') ? value : '');

  return (
    <div style={{ display: 'grid', gap: 6, margin: '12px 0' }}>
      <span style={{ fontSize: 13, fontWeight: 600 }}>{label}</span>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Paste URL or upload/pick below"
          value={value}
          onChange={(e) => onChange(e.target.value, e.target.value)}
          style={{ flex: 1, minWidth: 180 }}
        />
        <label
          className="primary"
          style={{
            margin: 0,
            cursor: busy ? 'wait' : 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 12px',
            borderRadius: 8,
            fontSize: 12,
          }}
        >
          <Upload size={14} />
          <span>{busy ? 'Uploading…' : 'Upload'}</span>
          <input type="file" accept={accept} disabled={busy} onChange={handleUpload} style={{ display: 'none' }} />
        </label>
        <button type="button" onClick={() => void openPicker()} style={{ fontSize: 12 }}>
          <ImageIcon size={14} /> Library
        </button>
        {value && (
          <button type="button" onClick={() => onChange('', '')} title="Clear">
            <X size={14} />
          </button>
        )}
      </div>

      {displayUrl && (
        <img
          src={displayUrl}
          alt={label}
          style={{ width: 72, height: 72, objectFit: 'cover', borderRadius: 8, border: '1px solid var(--ds-border)' }}
        />
      )}

      {error && <small role="alert">{error}</small>}

      {pickerOpen && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))',
            gap: 8,
            maxHeight: 200,
            overflowY: 'auto',
            padding: 8,
            border: '1px solid var(--ds-border)',
            borderRadius: 10,
            background: 'var(--ds-bg)',
          }}
        >
          {assets.length === 0 ? (
            <small>No assets uploaded yet.</small>
          ) : (
            assets.map((asset) => (
              <button
                key={asset.id}
                type="button"
                onClick={() => {
                  onChange(asset.url, asset.url);
                  setPickerOpen(false);
                }}
                style={{ display: 'grid', gap: 4, padding: 6, textAlign: 'left', fontSize: 11 }}
              >
                {asset.kind === 'image' ? (
                  <img src={asset.url} alt={asset.originalName} style={{ width: '100%', height: 56, objectFit: 'cover', borderRadius: 6 }} />
                ) : (
                  <div style={{ height: 56, display: 'grid', placeItems: 'center', background: 'var(--ds-panel)', borderRadius: 6 }}>
                    {asset.kind.toUpperCase()}
                  </div>
                )}
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{asset.originalName}</span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
