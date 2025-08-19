const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers.Authorization = `Bearer ${token}`

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  const isJson = response.headers.get('content-type')?.includes('application/json')
  const data = isJson ? await response.json() : null
  if (!response.ok) {
    const message = data?.message || response.statusText
    throw new Error(message)
  }
  return data
}

export const api = {
  // Auth
  register: (payload) => request('/api/auth/register', { method: 'POST', body: payload }),
  login: (payload) => request('/api/auth/login', { method: 'POST', body: payload }),

  // Tasks
  getTasks: (token) => request('/api/tasks', { token }),
  createTask: (payload, token) => request('/api/tasks', { method: 'POST', body: payload, token }),
  updateTask: (taskId, payload, token) => request(`/api/tasks/${taskId}`, { method: 'PUT', body: payload, token }),
  deleteTask: (taskId, token) => request(`/api/tasks/${taskId}`, { method: 'DELETE', token }),
}


