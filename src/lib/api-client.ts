const API_BASE_URL = process.env.API_BASE_URL ?? 'http://localhost:3000';

export async function postWaitlist(data: {
  email: string;
  locale: string;
}): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/waitlist`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...data, source: 'landing' }),
  });
  if (!res.ok) {
    throw new Error(`Waitlist API error: ${res.status}`);
  }
}
