/**
 * POST booking payload to your server (Cloudflare Worker, AWS Lambda, etc.).
 * The server should send calendar invites (e.g. .ics via Resend) to the
 * submitter and everett@pulseid.com — see handoff / team docs for the Worker.
 *
 * Set at build time: VITE_BOOKING_ENDPOINT (e.g. https://bookings.yourdomain.workers.dev)
 * GitHub Actions: add repo secret VITE_BOOKING_ENDPOINT with that URL.
 */
export async function submitBooking(payload) {
  const url = import.meta.env.VITE_BOOKING_ENDPOINT;
  if (!url) {
    return { ok: true, demo: true };
  }
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { raw: text };
  }
  if (!res.ok) {
    const err = new Error(data.message || data.error || text || `HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return { ok: true, demo: false, ...data };
}
