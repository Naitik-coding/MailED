// Re-export from src/services for backwards compatibility
export { api } from './services/api.js';
export { 
  getAuthToken, 
  setAuthToken, 
  getStoredUser, 
  setStoredUser, 
  clearAuthToken, 
  clearStoredUser,
  isAdmin,
  isStaff,
  DEMO_ADMIN,
  DEMO_STAFF
} from './services/auth.js';
