// MailEd - Unified Backend API Client
import { getAuthToken, setAuthToken, setStoredUser, clearAuthToken, clearStoredUser } from './auth.js';

const rawApiUrl = (typeof window !== 'undefined' && window.__API_BASE__) 
  || (import.meta.env && (import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE)) 
  || 'http://localhost:8000';

const cleanBaseUrl = rawApiUrl.replace(/\/+$/, '');
const API_BASE = cleanBaseUrl.endsWith('/api/v1') ? cleanBaseUrl : `${cleanBaseUrl}/api/v1`;

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers
  };

  try {
    const res = await fetch(url, config);
    if (!res.ok) {
      let errMsg = `Request failed: ${res.status} ${res.statusText}`;
      try {
        const errJson = await res.json();
        errMsg = errJson.detail || errMsg;
      } catch (e) {}
      throw new Error(errMsg);
    }
    return await res.json();
  } catch (error) {
    console.warn(`[API] Error on ${endpoint}:`, error.message);
    if (/load failed|failed to fetch|networkerror|network request failed/i.test(error.message)) {
      throw new Error(`Cannot reach the MailEd backend at ${API_BASE}. For local use, start the backend; for a deployed site, set VITE_API_URL to the deployed backend URL and rebuild the frontend.`);
    }
    throw error;
  }
}

export const api = {
  // Authentication & Session
  async login(institute_id, username, password, mail_access_code = '') {
    const data = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ institute_id, username, password, mail_access_code })
    });
    setAuthToken(data.access_token);
    setStoredUser(data.user);
    return data;
  },

  async register(userData) {
    const data = await request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
    setAuthToken(data.access_token);
    setStoredUser(data.user);
    return data;
  },

  async getMe() {
    return await request('/auth/me');
  },

  logout() {
    clearAuthToken();
    clearStoredUser();
  },

  // Staff & Admin Management
  async getUsers() {
    return await request('/auth/users');
  },

  // Manual Gmail Sync (Admin Only)
  async syncLastEmail() {
    return await request('/sync/last-email', {
      method: 'POST'
    });
  },

  async getSyncStatus() {
    return await request('/sync/status');
  },

  // Tickets
  async getTickets(params = {}) {
    const query = new URLSearchParams();
    if (params.department && params.department !== 'All Departments') {
      query.append('department', params.department);
    }
    if (params.status) query.append('status', params.status);
    if (params.search) query.append('search', params.search);
    const qs = query.toString() ? `?${query.toString()}` : '';
    return await request(`/tickets${qs}`);
  },

  async getTicket(id) {
    return await request(`/tickets/${id}`);
  },

  async updateTicketStatus(id, status) {
    return await request(`/tickets/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });
  },

  async addNote(id, note) {
    return await request(`/tickets/${id}/notes`, {
      method: 'POST',
      body: JSON.stringify({ note })
    });
  },

  async sendReply(id, replyData) {
    return await request(`/tickets/${id}/reply`, {
      method: 'POST',
      body: JSON.stringify(replyData)
    });
  },

  // Database View (Admin Only)
  async getDatabaseRecords() {
    return await request('/database/records');
  },

  // Unclassified Correspondence (Admin Only)
  async getUnclassifiedEmails() {
    return await request('/unclassified');
  },

  // Supported Departments
  async getDepartments() {
    return await request('/departments');
  }
};

