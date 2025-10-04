// QR Code Center API helpers
export async function generateQrForAsset(assetId: number) {
  const res = await fetch(`/api/qr/assets/${assetId}/generate`, { method: 'POST' });
  if (!res.ok) throw new Error('Failed to generate QR');
  return res.json();
}

export async function bulkGenerateQr(assetIds: number[]) {
  const res = await fetch('/api/qr/assets/bulk', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ asset_ids: assetIds })
  });
  if (!res.ok) throw new Error('Failed to bulk generate QR');
  return res.blob(); // ZIP file
}

export async function printLabels() {
  const res = await fetch('/api/qr/labels');
  if (!res.ok) throw new Error('Failed to get labels');
  return res.json();
}

export async function scanQr(payload: string, geo_location?: string, device_id?: string) {
  const res = await fetch('/api/qr/scan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ qr_payload: payload, geo_location, device_id })
  });
  if (!res.ok) throw new Error('Failed to scan QR');
  return res.json();
}

export async function verifyQr(payload: string) {
  const res = await fetch('/api/qr/verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ qr_payload: payload })
  });
  if (!res.ok) throw new Error('Failed to verify QR');
  return res.json();
}
