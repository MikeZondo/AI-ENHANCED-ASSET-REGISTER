// Asset API helpers
export async function createAsset(data: any) {
  const res = await fetch('/api/assets', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Failed to create asset');
  return res.json();
}

export async function listAssets(params: Record<string, string> = {}) {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`/api/assets${query ? '?' + query : ''}`);
  if (!res.ok) throw new Error('Failed to fetch assets');
  return res.json();
}

// Disposal API helpers
export async function requestDisposal(data: any) {
  const res = await fetch('/api/disposal/request', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Failed to request disposal');
  return res.json();
}

export async function listDisposalRequests() {
  const res = await fetch('/api/disposal/requests');
  if (!res.ok) throw new Error('Failed to fetch disposal requests');
  return res.json();
}

export async function approveDisposalRequest(id: number, status: string) {
  const res = await fetch(`/api/disposal/request/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
  if (!res.ok) throw new Error('Failed to update disposal request');
  return res.json();
}

export async function recordDisposal(data: any) {
  const res = await fetch('/api/disposal', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Failed to record disposal');
  return res.json();
}

export async function listDisposals() {
  const res = await fetch('/api/disposal');
  if (!res.ok) throw new Error('Failed to fetch disposals');
  return res.json();
}
