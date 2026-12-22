const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
    this.isApiError = true;
  }
}

async function request(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let detail = response.statusText;
    try {
      const body = await response.json();
      detail = body.detail || detail;
    } catch (_) {
      // ignore JSON parse errors
    }
    throw new ApiError(detail, response.status);
  }

  if (response.status === 204) return null;
  return response.json();
}

function buildQuery(params) {
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue;
    qs.append(key, String(value));
  }
  return qs.toString();
}

// --- Profile endpoints ---
export const profileApi = {
  list: () => request('/api/v1/profiles/'),
  get: (id) => request(`/api/v1/profiles/${id}`),
  create: (data) => request('/api/v1/profiles/', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/api/v1/profiles/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/api/v1/profiles/${id}`, { method: 'DELETE' }),
};

// --- Education endpoints ---
export const educationApi = {
  listByProfile: (profileId) =>
    request(`/api/v1/educations/profile/${profileId}`),
  create: (profileId, data) =>
    request(`/api/v1/educations/?profile_id=${profileId}`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    request(`/api/v1/educations/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/api/v1/educations/${id}`, { method: 'DELETE' }),
};

// --- Skill endpoints ---
export const skillApi = {
  listByProfile: (profileId) =>
    request(`/api/v1/skills/profile/${profileId}`),
  create: (profileId, data) =>
    request(`/api/v1/skills/?profile_id=${profileId}`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    request(`/api/v1/skills/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/api/v1/skills/${id}`, { method: 'DELETE' }),
};

// --- Project endpoints ---
export const projectApi = {
  listByProfile: (profileId) =>
    request(`/api/v1/projects/profile/${profileId}`),
  create: (profileId, data) =>
    request(`/api/v1/projects/?profile_id=${profileId}`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    request(`/api/v1/projects/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/api/v1/projects/${id}`, { method: 'DELETE' }),
};

// --- Experience endpoints ---
export const experienceApi = {
  listByProfile: (profileId) =>
    request(`/api/v1/experiences/profile/${profileId}`),
  create: (profileId, data) =>
    request(`/api/v1/experiences/?profile_id=${profileId}`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    request(`/api/v1/experiences/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/api/v1/experiences/${id}`, { method: 'DELETE' }),
};

// --- Achievement endpoints ---
export const achievementApi = {
  listByProfile: (profileId) =>
    request(`/api/v1/achievements/profile/${profileId}`),
  create: (profileId, data) =>
    request(`/api/v1/achievements/?profile_id=${profileId}`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    request(`/api/v1/achievements/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/api/v1/achievements/${id}`, { method: 'DELETE' }),
};

// --- Certification endpoints ---
export const certificationApi = {
  listByProfile: (profileId) =>
    request(`/api/v1/certifications/profile/${profileId}`),
  create: (profileId, data) =>
    request(`/api/v1/certifications/?profile_id=${profileId}`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    request(`/api/v1/certifications/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/api/v1/certifications/${id}`, { method: 'DELETE' }),
};

// --- Preference endpoints ---
export const preferenceApi = {
  getByProfile: (profileId) =>
    request(`/api/v1/preferences/profile/${profileId}`),
  create: (profileId, data) =>
    request(`/api/v1/preferences/?profile_id=${profileId}`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id, data) =>
    request(`/api/v1/preferences/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/api/v1/preferences/${id}`, { method: 'DELETE' }),
};

// --- Opportunity endpoints ---
export const opportunityApi = {
  list: (params) =>
    request(`/api/v1/opportunities/?${buildQuery(params || {})}`),
  get: (id) => request(`/api/v1/opportunities/${id}`),
  create: (data) =>
    request('/api/v1/opportunities/', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/api/v1/opportunities/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/api/v1/opportunities/${id}`, { method: 'DELETE' }),
  search: (q, params = {}) =>
    request(`/api/v1/opportunities/search?q=${encodeURIComponent(q)}`),
  matchForProfile: (profileId) =>
    request(`/api/v1/opportunities/matches/${profileId}`),
  matchSingle: (opportunityId, profileId) =>
    request(`/api/v1/opportunities/${opportunityId}/match/${profileId}`),
  discover: () =>
    request('/api/v1/opportunities/discover', { method: 'POST' }),
};

export default { request };
