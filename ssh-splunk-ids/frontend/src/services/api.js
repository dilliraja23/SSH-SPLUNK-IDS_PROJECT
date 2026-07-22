const API_BASE_URL = 'http://localhost:8000'

async function fetchApi(endpoint, options = {}) {
  const token = localStorage.getItem('token')
  const url = `${API_BASE_URL}${endpoint}`
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  })
  if (!response.ok) {
    if (response.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    const errorBody = await response.text()
    throw new Error(errorBody || `API error: ${response.status}`)
  }
  return response.json()
}

export const api = {
  health: () => fetchApi('/health'),
  register: (userData) =>
    fetchApi('/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),
  login: (username, password) =>
    fetchApi('/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  getAlerts: () => fetchApi('/alerts'),
  getDashboardStats: () => fetchApi('/stats/dashboard'),
  runSearch: (query, earliestTime = '-24h', latestTime = 'now') =>
    fetchApi('/search', {
      method: 'POST',
      body: JSON.stringify({ query, earliest_time: earliestTime, latest_time: latestTime }),
    }),
  getNotificationSettings: () => fetchApi('/notification-settings'),
  saveNotificationSettings: (payload) =>
    fetchApi('/notification-settings', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getSystemSettings: () => fetchApi('/system-settings'),
  saveSystemSettings: (payload) =>
    fetchApi('/system-settings', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  testSystemSettings: (payload) =>
    fetchApi('/system-settings/test', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
}
