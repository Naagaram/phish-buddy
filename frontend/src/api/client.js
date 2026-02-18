const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });

  const data = await res.json();
  if (!res.ok || data.ok === false) {
    throw new Error(data.message || 'Request failed');
  }
  return data;
}

export const api = {
  recommend(payload) {
    return request('/recommend', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },
  saveTaste(payload) {
    return request('/saveTaste', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },
  feedback(payload) {
    return request('/feedback', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },
  watchHistory(userId) {
    return request(`/watchHistory?userId=${encodeURIComponent(userId)}`);
  }
};
