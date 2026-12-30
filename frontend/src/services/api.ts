export type Project = {
  id: number
  name: string
  organization: string
  description: string
  category: string
  latitude: number
  longitude: number
  radius_km: number
  beneficiary_group: string
  resource_type: string
  resource_quantity: number
  start_date: string
  end_date: string
  status: string
}

export type Community = {
  id: number
  name: string
  latitude: number
  longitude: number
  population: number
  resource_type: string
  required_quantity: number
  available_supply: number
  unmet_demand: number
}

const API = 'http://localhost:8000'

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  })
  if (!response.ok) {
    const body = await response.json().catch(() => ({ detail: 'Request failed' }))
    throw new Error(body.detail || 'Request failed')
  }
  if (response.status === 204) return undefined as T
  return response.json()
}

export const api = {
  dashboard: () => request<any>('/api/dashboard'),
  projects: () => request<Project[]>('/api/projects'),
  communities: () => request<Community[]>('/api/communities'),
  overlaps: () => request<any[]>('/api/overlaps'),
  optimizer: () => request<any>('/api/optimizer'),
  createProject: (data: Omit<Project, 'id'>) => request<Project>('/api/projects', { method: 'POST', body: JSON.stringify(data) }),
  updateProject: (id: number, data: Omit<Project, 'id'>) => request<Project>(`/api/projects/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProject: (id: number) => request<void>(`/api/projects/${id}`, { method: 'DELETE' }),
}
