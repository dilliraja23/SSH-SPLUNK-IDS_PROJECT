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
    const isAuthEndpoint = endpoint === '/login' || endpoint === '/register'

    // A 401 on a normal request means the saved session expired, so send
    // the user back to sign in. A 401 on the login form itself just means
    // "wrong password" — don't redirect, just show the message below.
    if (response.status === 401 && !isAuthEndpoint) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }

    let message = `Something went wrong (${response.status})`
    try {
      const errorJson = await response.json()
      message = errorJson.detail || message
    } catch {
      // Response wasn't JSON; fall back to the default message above.
    }
    throw new Error(message)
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
