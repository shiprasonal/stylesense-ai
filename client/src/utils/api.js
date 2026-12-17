const API_URL = 'https://stylesense-ai-server.onrender.com/api';

export async function generateOutfit({ occasion, weather, mood, personType }) {
  const res = await fetch(`${API_URL}/outfit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ occasion, weather, mood, personType }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Network error' }));
    throw new Error(err.error || 'Failed to generate outfit');
  }

  return res.json();
}
