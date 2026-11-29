// MailEd - Dual-Portal Application Orchestrator
// Supports two dedicated operational environments: Admin Portal & Staff Portal

import { INITIAL_TICKETS } from './data/tickets.js';
import { api } from './services/api.js';
import { 
  isAdmin
} from './services/auth.js';
import { showToast } from './components/toast.js';
import { renderHeader } from './components/header.js';
import { renderSidebar } from './components/sidebar.js';

// Admin Portal Views
import { renderAdminOverviewView } from './admin/adminOverviewView.js';
import { renderAdminSyncSection } from './admin/adminSyncSection.js';
import { renderAdminStaffManagementView } from './admin/adminStaffManagementView.js';
import { renderAdminDatabaseView } from './admin/adminDatabaseView.js';
import { renderAdminUnclassifiedView } from './admin/adminUnclassifiedView.js';

// Staff Portal Views
import { renderStaffDashboardView } from './staff/staffDashboardView.js';
import { renderDepartmentWorkspaceView } from './staff/departmentWorkspaceView.js';
import { renderTicketManagementView } from './staff/ticketManagementView.js';

// Auth View
import { renderLoginView } from './views/loginView.js';

// Global Application State
const state = {
  currentUser: null,
  currentView: 'login',
  tickets: [...INITIAL_TICKETS],
  dbRecords: { emails: [], tickets: [], classifications: [], assignments: [], history: [] },
  unclassifiedEmails: [],
  users: [],
  departments: [],
  syncStatus: null,
  selectedTicketId: 'TK-8941',
  activeStaffFilter: 'assigned_to_me',
  activeDbSubTab: 'all',
  lastSyncTimeText: 'Ready',
  loginTab: 'login',
  loginError: '',
  isSyncing: false
};

// Normalize backend ticket into UI structure
function mapBackendTicket(bt) {
  return {
    id: bt.ticket_number || `TK-${bt.id}`,
    backend_id: bt.id,
    subject: bt.title,
    title: bt.title,
    department: bt.department,
    departmentCode: bt.department ? bt.department.toUpperCase() : "DEPT",
    priority: bt.priority,
    status: bt.status,
    aiCategory: bt.category || "General Inquiry",
    category: bt.category,
    summary: bt.summary,
    assigned_staff_email: bt.assigned_staff_email || null,
    unread: bt.status === 'Open',
    student: {
      name: bt.email?.sender ? bt.email.sender.split('<')[0].trim() : "Campus Inquirer",
      email: bt.email?.sender || "student@thapar.edu",
      id: "TIET-UG",
      major: bt.department
    },
    email: bt.email,
    notes: bt.notes || [],
    replies: bt.replies || [],
    history: bt.history || []
  };
}

// Data Loaders
async function loadBackendTickets() {
  const user = state.currentUser;
  try {
    const backendTickets = await api.getTickets();
    if (state.currentUser !== user) return;
    if (backendTickets && backendTickets.length > 0) {
      state.tickets = backendTickets.map(mapBackendTicket);
      if (!state.selectedTicketId && state.tickets.length > 0) {
        state.selectedTicketId = state.tickets[0].id;
      }
    }
  } catch (e) {
    console.warn("Using seeded tickets:", e.message);
  }
}

async function loadDatabaseRecords() {
  try {
    const records = await api.getDatabaseRecords();
    if (records) {
      state.dbRecords = records;
    }
  } catch (e) {
    console.warn("Could not load DB records:", e.message);
  }
}

async function loadUnclassifiedEmails() {
  try {
    const unclass = await api.getUnclassifiedEmails();
    if (unclass) {
      state.unclassifiedEmails = unclass;
    }
  } catch (e) {
    console.warn("Could not load unclassified:", e.message);
  }
}

async function loadRegisteredUsers() {
  try {
    const users = await api.getUsers();
    if (users) {
      state.users = users;
    }
  } catch (e) {
    console.warn("Could not load users:", e.message);
  }
}

async function loadDepartments() {
  try {
    const depts = await api.getDepartments();
    if (depts) {
      state.departments = depts;
    }
  } catch (e) {
    console.warn("Could not load departments:", e.message);
  }
}

async function loadSyncStatus() {
  try {
    const status = await api.getSyncStatus();
    if (status) {
      state.syncStatus = status;
      if (status.last_sync_timestamp) {
        state.lastSyncTimeText = new Date(status.last_sync_timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
    }
  } catch (e) {
    console.warn("Could not load sync status:", e.message);
  }
}

// Navigation & Permission Controller
export function switchView(viewName) {
  if (!viewName) return;

  if (!state.currentUser && viewName !== 'login') {
    state.currentView = 'login';
    render();
    return;
  }

  // Strict Role-Based Access Control:
  const adminOnlyViews = ['admin-overview', 'admin-sync', 'admin-staff', 'admin-database', 'admin-unclassified'];
  if (adminOnlyViews.includes(viewName) && !isAdmin(state.currentUser)) {
    showToast("Access Restricted: Administrator privileges required.", "warning");
    state.currentView = 'staff-dashboard';
    render();
    return;
  }

  state.currentView = viewName;

  // Lazy load required records for active view
  if (viewName === 'admin-overview') {
    loadBackendTickets();
    loadDepartments();
    loadDatabaseRecords();
    loadSyncStatus();
    loadUnclassifiedEmails();
  } else if (viewName === 'admin-staff') {
    loadRegisteredUsers();
  } else if (viewName === 'admin-database') {
    loadDatabaseRecords();
  } else if (viewName === 'admin-unclassified') {
    loadUnclassifiedEmails();
  } else if (viewName === 'admin-sync') {
    loadSyncStatus();
  } else if (viewName === 'staff-dashboard' || viewName === 'staff-workspace') {
    const user = state.currentUser;
    loadBackendTickets().then(() => {
      if (state.currentUser === user && state.currentView === viewName) render();
    });
  }

  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function signOut() {
  api.logout();
  state.currentUser = null;
  state.currentView = 'login';
  state.loginTab = 'login';
  state.loginError = '';
  state.selectedTicketId = null;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Select ticket and transition to management
export async function handleSelectTicket(ticketId) {
  state.selectedTicketId = ticketId;

  // Attempt to fetch fresh detail if backend record
  const local = state.tickets.find(t => t.id === ticketId);
  if (local && local.backend_id) {
    try {
      const fullDetail = await api.getTicket(local.backend_id);
      const mapped = mapBackendTicket(fullDetail);
      const idx = state.tickets.findIndex(t => t.id === ticketId);
      if (idx !== -1) {
        state.tickets[idx] = mapped;
      }
    } catch (e) {
      console.warn("Could not fetch full ticket details:", e);
    }
  }

  state.currentView = 'staff-ticket-management';
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Manual Gmail Sync Action (Exclusively Admin Triggered)
export async function handleManualSyncLastEmail() {
  if (!isAdmin(state.currentUser)) {
    showToast("Permission Denied: Only Admin accounts can synchronize Gmail.", "warning");
    return;
  }

  if (state.isSyncing) return;
  state.isSyncing = true;

  const btnSyncTop = document.getElementById('btn-sync-last-email');
  const btnSyncGateway = document.getElementById('btn-sync-gateway-trigger');
  const btnIcon = document.getElementById('btn-sync-icon') || document.getElementById('gateway-sync-icon');
  const btnText = document.getElementById('btn-sync-text') || document.getElementById('gateway-sync-text');

  if (btnSyncTop) btnSyncTop.disabled = true;
  if (btnSyncGateway) btnSyncGateway.disabled = true;
  if (btnIcon) btnIcon.classList.add('animate-spin');
  if (btnText) btnText.textContent = "Connecting to Gmail API...";

  showToast("Querying monitored Gmail inbox (ajha_be24@thapar.edu)...", "info");

  try {
    const result = await api.syncLastEmail();

    if (result.status === "success") {
      const ticketNum = result.ticket_number || `TK-${result.ticket_id}`;
      showToast(`Ingested: ${result.subject} -> [${result.department}]`, "success");
      state.lastSyncTimeText = `Just now (${ticketNum})`;

      // Refresh data
      await loadBackendTickets();
      await loadDatabaseRecords();
      await loadDepartments();
      await loadSyncStatus();
      await loadUnclassifiedEmails();

      render();
    } else if (result.status === "no_new_emails") {
      showToast("Inbox verified: No new unprocessed emails found.", "info");
      state.lastSyncTimeText = "Up to date";
      render();
    } else if (result.status === "duplicate_skipped") {
      showToast(`Duplicate skipped: ${result.message}`, "warning");
      render();
    } else {
      showToast(`Sync Notice: ${result.message}`, "warning");
      render();
    }
  } catch (err) {
    showToast(`Gmail Sync Error: ${err.message}`, "error");
  } finally {
    state.isSyncing = false;
    if (btnSyncTop) btnSyncTop.disabled = false;
    if (btnSyncGateway) btnSyncGateway.disabled = false;
    if (btnIcon) btnIcon.classList.remove('animate-spin');
    if (btnText) btnText.textContent = "Sync Last Email";
  }
}

// Primary Render Engine
export function render() {
  const headerContainer = document.getElementById('header-container');
  const sidebarContainer = document.getElementById('sidebar-container');
  const appViewport = document.getElementById('app-viewport');

  if (!appViewport) return;

  const appLayout = document.getElementById('app-layout');
  if (appLayout) {
    appLayout.classList.toggle('portal-layout', Boolean(state.currentUser));
  }

  // Mount Header and Sidebar
  if (headerContainer) {
    headerContainer.innerHTML = state.currentUser ? renderHeader(state.currentUser, state.lastSyncTimeText) : '';
  }
  if (sidebarContainer) {
    sidebarContainer.innerHTML = state.currentUser ? renderSidebar(state.currentUser, state.currentView) : '';
  }

  // Mount Viewport Content based on active view
  if (state.currentView === 'admin-overview') {
    appViewport.innerHTML = renderAdminOverviewView({
      tickets: state.tickets,
      departments: state.departments,
      history: state.dbRecords.history,
      syncStatus: state.syncStatus,
      unclassifiedCount: state.unclassifiedEmails.length
    });
  } else if (state.currentView === 'admin-sync') {
    appViewport.innerHTML = renderAdminSyncSection({
      syncStatus: state.syncStatus,
      lastSyncTimeText: state.lastSyncTimeText
    });
    const gatewayBtn = document.getElementById('btn-sync-gateway-trigger');
    if (gatewayBtn) gatewayBtn.onclick = handleManualSyncLastEmail;
  } else if (state.currentView === 'admin-staff') {
    appViewport.innerHTML = renderAdminStaffManagementView({ users: state.users });
    const btnRefresh = document.getElementById('btn-refresh-staff-list');
    if (btnRefresh) {
      btnRefresh.onclick = async () => {
        await loadRegisteredUsers();
        render();
        showToast("Staff directory refreshed!", "success");
      };
    }
  } else if (state.currentView === 'admin-database') {
    appViewport.innerHTML = renderAdminDatabaseView(state.dbRecords, state.activeDbSubTab);
    attachDatabaseViewListeners();
  } else if (state.currentView === 'admin-unclassified') {
    appViewport.innerHTML = renderAdminUnclassifiedView(state.unclassifiedEmails);
    const btnRefresh = document.getElementById('btn-refresh-unclassified');
    if (btnRefresh) {
      btnRefresh.onclick = async () => {
        await loadUnclassifiedEmails();
        render();
        showToast("Unclassified correspondence refreshed!", "success");
      };
    }
  } else if (state.currentView === 'staff-dashboard') {
    appViewport.innerHTML = renderStaffDashboardView({
      currentUser: state.currentUser,
      tickets: state.tickets,
      activeFilter: state.activeStaffFilter
    });
    attachStaffDashboardListeners();
  } else if (state.currentView === 'staff-workspace') {
    appViewport.innerHTML = renderDepartmentWorkspaceView({
      currentUser: state.currentUser,
      tickets: state.tickets,
      selectedDepartment: state.currentUser?.department
    });
    attachStaffDashboardListeners();
  } else if (state.currentView === 'staff-ticket-management') {
    const selected = state.tickets.find(t => t.id === state.selectedTicketId) || state.tickets[0];
    appViewport.innerHTML = renderTicketManagementView(selected);
    attachTicketManagementListeners(selected);
  } else if (state.currentView === 'login') {
    appViewport.innerHTML = renderLoginView(state.loginTab || 'login', state.loginError || '');
    attachLoginViewListeners();
  }
}

// View-Specific Listeners
function attachDatabaseViewListeners() {
  const emailReader = document.getElementById('admin-email-reader');
  const closeEmailReader = () => emailReader?.close();

  document.querySelectorAll('.btn-view-full-email').forEach(button => {
    button.onclick = () => {
      const email = state.dbRecords.emails.find(item => String(item.id) === button.dataset.emailId);
      if (!email || !emailReader) return;

      document.getElementById('admin-email-reader-subject').textContent = email.subject || '(No subject)';
      document.getElementById('admin-email-reader-meta').textContent =
        `From: Admin  •  To: ${email.recipient || 'Unknown'}  •  ${email.timestamp ? new Date(email.timestamp).toLocaleString() : ''}`;
      document.getElementById('admin-email-reader-body').textContent = email.body_text || '(No message body was stored.)';
      emailReader.showModal();
    };
  });

  const closeReaderButton = document.getElementById('btn-close-admin-email-reader');
  if (closeReaderButton) closeReaderButton.onclick = closeEmailReader;
  if (emailReader) {
    emailReader.onclick = event => {
      if (event.target === emailReader) closeEmailReader();
    };
  }

  const btnRefresh = document.getElementById('btn-refresh-db-view');
  if (btnRefresh) {
    btnRefresh.onclick = async () => {
      await loadDatabaseRecords();
      render();
      showToast("Database records re-queried from SQLite!", "success");
    };
  }

  document.querySelectorAll('.db-subtab-btn').forEach(btn => {
    btn.onclick = () => {
      state.activeDbSubTab = btn.getAttribute('data-subtab');
      render();
    };
  });
}

function attachStaffDashboardListeners() {
  document.querySelectorAll('.staff-filter-btn').forEach(btn => {
    btn.onclick = (e) => {
      state.activeStaffFilter = e.currentTarget.getAttribute('data-filter');
      render();
    };
  });

  document.querySelectorAll('.btn-open-ticket').forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      handleSelectTicket(id);
    };
  });
}

function attachTicketManagementListeners(ticket) {
  const btnBack = document.getElementById('btn-back-to-staff-queue');
  if (btnBack) {
    btnBack.onclick = () => switchView('staff-dashboard');
  }

  // Status Change Dropdown
  const selectStatus = document.getElementById('select-ticket-status');
  if (selectStatus && ticket) {
    selectStatus.onchange = async (e) => {
      const newStatus = e.target.value;
      try {
        if (ticket.backend_id) {
          await api.updateTicketStatus(ticket.backend_id, newStatus);
        }
        ticket.status = newStatus;
        showToast(`Ticket ${ticket.id} status updated to: ${newStatus}`, 'success');
        render();
      } catch (err) {
        showToast(`Failed to update status: ${err.message}`, 'error');
      }
    };
  }

  // Composer Mode Switcher
  const tabEmail = document.getElementById('tab-mode-email');
  const tabNote = document.getElementById('tab-mode-note');
  const textarea = document.getElementById('composer-textarea');
  const btnSend = document.getElementById('btn-send-response');
  const btnSendText = document.getElementById('btn-send-response-text');
  let composerMode = 'email';

  if (tabEmail && tabNote && textarea && btnSend) {
    tabEmail.onclick = () => {
      composerMode = 'email';
      tabEmail.className = "composer-tab-btn px-4 py-2 rounded-t-lg text-xs font-bold bg-white text-[#0054cd] shadow-sm flex items-center gap-1.5";
      tabNote.className = "composer-tab-btn px-4 py-2 rounded-t-lg text-xs font-semibold text-slate-600 hover:text-[#0b1c30] flex items-center gap-1.5";
      textarea.placeholder = `Type your official response to ${ticket.student?.name || 'Inquirer'}...`;
      textarea.classList.remove('border-2', 'border-[#f59e0b]');
      if (btnSendText) btnSendText.textContent = "Approve & Send via Gmail";
    };

    tabNote.onclick = () => {
      composerMode = 'note';
      tabNote.className = "composer-tab-btn px-4 py-2 rounded-t-lg text-xs font-bold bg-[#fffbeb] text-[#92400e] shadow-sm flex items-center gap-1.5";
      tabEmail.className = "composer-tab-btn px-4 py-2 rounded-t-lg text-xs font-semibold text-slate-600 hover:text-[#0b1c30] flex items-center gap-1.5";
      textarea.placeholder = "Type an internal staff note for case dossier (Will NOT be sent to student)...";
      textarea.classList.add('border-2', 'border-[#f59e0b]');
      if (btnSendText) btnSendText.textContent = "Save Internal Note";
    };
  }

  // Dispatch response or save note
  if (btnSend && textarea && ticket) {
    btnSend.onclick = async () => {
      const text = textarea.value.trim();
      if (!text) {
        showToast(composerMode === 'note' ? 'Type an internal note first.' : 'Type your reply before sending.', 'warning');
        textarea.focus();
        return;
      }

      btnSend.disabled = true;
      const originalText = btnSendText ? btnSendText.textContent : "Send";
      if (btnSendText) btnSendText.textContent = "Processing...";

      try {
        if (composerMode === 'note') {
          if (ticket.backend_id) {
            await api.addNote(ticket.backend_id, text);
          }
          ticket.notes = ticket.notes || [];
          ticket.notes.push({
            id: Date.now(),
            staff_name: state.currentUser?.full_name || "Staff Operator",
            note: text,
            created_at: new Date().toISOString()
          });
          showToast(`Internal staff note recorded for ticket ${ticket.id}`, 'info');
        } else {
          // Explicit staff-approved reply
          if (ticket.backend_id) {
            const replyResult = await api.sendReply(ticket.backend_id, {
              body: text,
              approve_and_send: true
            });
            if (replyResult.status === 'sent') {
              ticket.status = "Resolved";
              showToast(`Approved response dispatched via Gmail to ${replyResult.recipient}!`, 'success');
            } else {
              showToast('Gmail did not send this reply. Your draft is still here.', 'error');
              return;
            }
          } else {
            showToast('This is a local demo ticket with no verified sender address. Reply was not sent.', 'warning');
            return;
          }
        }
        await handleSelectTicket(ticket.id);
      } catch (err) {
        showToast(`Action failed: ${err.message}`, 'error');
      } finally {
        btnSend.disabled = false;
        if (btnSendText) btnSendText.textContent = originalText;
      }
    };
  }
}

function attachLoginViewListeners() {
  const tabLogin = document.getElementById('login-tab-btn');
  const tabRegister = document.getElementById('register-tab-btn');
  const formLogin = document.getElementById('page-login-form');
  const formRegister = document.getElementById('page-register-form');

  if (tabLogin) {
    tabLogin.onclick = () => {
      state.loginTab = 'login';
      state.loginError = '';
      render();
    };
  }

  if (tabRegister) {
    tabRegister.onclick = () => {
      state.loginTab = 'register';
      state.loginError = '';
      render();
    };
  }

  if (formLogin) {
    formLogin.onsubmit = async (e) => {
      e.preventDefault();
      const institute_id = document.getElementById('page-login-inst-id').value.trim();
      const username = document.getElementById('page-login-username').value.trim();
      const password = document.getElementById('page-login-password').value.trim();
      const accessCode = document.getElementById('page-login-mail-code')?.value.trim() || '';
      const submitBtn = document.getElementById('btn-page-login-submit');
      if (submitBtn) submitBtn.disabled = true;

      let data;
      try {
        data = await api.login(institute_id, username, password, accessCode);
      } catch (err) {
        state.loginError = err.message;
        render();
        return;
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }

      state.currentUser = data.user;
      state.loginError = '';
      switchView(isAdmin(data.user) ? 'admin-overview' : 'staff-dashboard');
      showToast(`Welcome, ${data.user.full_name}.`, 'success');
    };
  }

  if (formRegister) {
    formRegister.onsubmit = async (e) => {
      e.preventDefault();
      const institute_id = document.getElementById('page-reg-inst-id').value.trim();
      const institution = document.getElementById('page-reg-institution').value.trim();
      const username = document.getElementById('page-reg-username').value.trim();
      const full_name = document.getElementById('page-reg-fullname').value.trim();
      const department = document.getElementById('page-reg-department').value;
      const email = document.getElementById('page-reg-email').value.trim();
      const password = document.getElementById('page-reg-password').value.trim();
      const submitBtn = document.getElementById('btn-page-reg-submit');
      if (submitBtn) submitBtn.disabled = true;

      let data;
      try {
        data = await api.register({
          institute_id,
          institution,
          username,
          full_name,
          department,
          email,
          password
        });
      } catch (err) {
        state.loginError = err.message;
        render();
        return;
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }

      state.currentUser = data.user;
      state.loginTab = 'login';
      state.loginError = '';
      switchView('staff-dashboard');
      showToast(`Staff account created. Welcome, ${data.user.full_name}.`, 'success');
    };
  }
}

// Global Click Delegation
document.addEventListener('click', (e) => {
  if (e.target.closest('#btn-signout, #btn-sidebar-signout')) {
    e.preventDefault();
    signOut();
    return;
  }

  // Navigation links
  const navBtn = e.target.closest('.nav-link, [data-view]');
  if (navBtn) {
    const view = navBtn.getAttribute('data-view');
    if (view) {
      e.preventDefault();
      switchView(view);
      return;
    }
  }

  // Top header sync button
  if (e.target.closest('#btn-sync-last-email')) {
    e.preventDefault();
    handleManualSyncLastEmail();
    return;
  }

  // Brand logo
  if (e.target.closest('#brand-logo')) {
    e.preventDefault();
    const defaultView = isAdmin(state.currentUser) ? 'admin-overview' : 'staff-dashboard';
    switchView(defaultView);
    return;
  }

  // Tenant pill
  if (e.target.closest('#tenant-node-pill')) {
    showToast('Active Tenant: Thapar Institute of Engineering & Technology (TIET) • Node #01', 'info');
    return;
  }

  // Ticket row click
  const ticketRow = e.target.closest('.ticket-row');
  if (ticketRow) {
    const id = ticketRow.getAttribute('data-id');
    if (id) handleSelectTicket(id);
    return;
  }
});

// App Bootstrap
async function initApp() {
  // Require an explicit sign-in on every fresh app opening.
  api.logout();
  state.currentUser = null;
  state.currentView = 'login';
  render();
}

initApp();
