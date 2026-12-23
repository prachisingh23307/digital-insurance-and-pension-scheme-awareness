import { DocumentItem, TrackedApplication, WelfareScheme, WorkerProfile } from '../types';

type BootstrapResponse = {
  profile: WorkerProfile;
  documents: DocumentItem[];
  applications: TrackedApplication[];
};

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({ error: 'Request failed.' }));
    throw new Error(body.error || 'Request failed.');
  }
  return response.json();
}

export const api = {
  bootstrap: () => request<BootstrapResponse>('/api/bootstrap'),
  login: (name: string, mobile: string) => request<WorkerProfile>('/api/auth/login', { method: 'POST', body: JSON.stringify({ name, mobile }) }),
  logout: () => request<WorkerProfile>('/api/auth/logout', { method: 'POST' }),
  updateProfile: (updates: Partial<WorkerProfile>) => request<WorkerProfile>('/api/profile', { method: 'PUT', body: JSON.stringify(updates) }),
  toggleDocument: (id: string, checked: boolean) => request<DocumentItem>(`/api/documents/${id}`, { method: 'PUT', body: JSON.stringify({ checked }) }),
  createApplication: (schemeId: string) => request<TrackedApplication>(`/api/applications/${schemeId}`, { method: 'POST' }),
  trackApplication: (reference: string) => request<TrackedApplication>(`/api/applications/track/${encodeURIComponent(reference)}`),
  getSchemes: () => request<WelfareScheme[]>('/api/schemes'),
};
