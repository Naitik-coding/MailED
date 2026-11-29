// MailEd - Authentication & Session Service

const TOKEN_KEY = "campusdesk_token";
const USER_KEY = "campusdesk_user";

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY) || "";
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export function clearAuthToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function getStoredUser() {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

export function setStoredUser(user) {
  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(USER_KEY);
  }
}

export function clearStoredUser() {
  localStorage.removeItem(USER_KEY);
}

export function isAdmin(user) {
  return Boolean(user && user.role === "admin");
}

export function isStaff(user) {
  return Boolean(user && user.role === "staff");
}

export const DEMO_ADMIN = {
  institute_id: "0001",
  institution: "TIET",
  username: "Admin_TIET",
  full_name: "Dean of Operations (Admin)",
  email: "admin@thapar.edu",
  department: "Administration",
  role: "admin"
};

export const DEMO_STAFF = {
  institute_id: "0001",
  institution: "TIET",
  username: "Aayush_Jha",
  full_name: "Aayush Jha",
  email: "ajha_be24@thapar.edu",
  department: "Lost & Found",
  role: "staff"
};

