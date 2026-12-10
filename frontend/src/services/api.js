const BASE = import.meta.env.VITE_API_URL || '/api';
async function req(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, { headers: { 'Content-Type': 'application/json' }, ...options });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Something went wrong. Please try again.');
  return data;
}
export const api = {
  getCourses: (params = {}) => { const q = new URLSearchParams(params).toString(); return req(`/courses${q ? `?${q}` : ''}`); },
  getCourse: (slug) => req(`/courses/${slug}`),
  createOrder: (payload) => req('/orders', { method: 'POST', body: JSON.stringify(payload) }),
  getOrder: (id) => req(`/orders/${id}`),
  getEnrollments: (email) => req(`/enrollments?email=${encodeURIComponent(email)}`),
  updateProgress: (id, progress) => req(`/enrollments/${id}/progress`, { method: 'PATCH', body: JSON.stringify({ progress }) }),
  subscribeNewsletter: (email) => req('/newsletter', { method: 'POST', body: JSON.stringify({ email }) }),
};
export const inr = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');

/**
 * Keep-alive ping-pong against Render's 15-minute idle spin-down limit.
 * Pings immediately on mount, every 10 minutes, and when the tab becomes visible.
 */
export function startBackendKeepAlive(intervalMs = 10 * 60 * 1000) {
  let lastPingAt = 0;
  const ping = () => {
    lastPingAt = Date.now();
    fetch(`${BASE}/ping`, { method: 'GET' }).catch(() => {});
  };
  ping();
  const timer = setInterval(ping, intervalMs);
  const onVisible = () => {
    if (!document.hidden && Date.now() - lastPingAt >= intervalMs - 60 * 1000) {
      ping();
    }
  };
  document.addEventListener('visibilitychange', onVisible);
  return () => {
    clearInterval(timer);
    document.removeEventListener('visibilitychange', onVisible);
  };
}
