// All calls to the backend go through here.
// VITE_API_URL is empty on your laptop (Vite forwards /api) and set to the backend address when live.
const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export async function apiPost(path, body) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
  } catch {
    throw Object.assign(new Error('Could not reach the server. Check your internet and try again.'), { status: 0 });
  }
  let data = null;
  try { data = await res.json(); } catch { /* empty body */ }
  if (!res.ok) {
    if (data?.detail) console.error('Server error detail:', data.detail);
    if (!data && res.status >= 500) {
      throw Object.assign(new Error(import.meta.env.DEV
        ? 'The backend server is not running. Open a terminal, go to the "backend" folder and run: npm run dev'
        : 'Our server is not responding right now. Please try again in a few minutes.'), { status: res.status });
    }
    throw Object.assign(new Error(data?.error || 'Something went wrong. Please try again.'), { status: res.status, retryAfter: data?.retryAfter });
  }
  return data;
}
