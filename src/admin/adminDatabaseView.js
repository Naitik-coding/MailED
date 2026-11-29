// MailEd - Admin Portal: Database & Assignment View Component
// Displays actual persisted backend records across Emails, Tickets, Classifications, Assignments, and History

export function renderAdminDatabaseView(data = {}, activeSubTab = 'all') {
  const emails = data.emails || [];
  const tickets = data.tickets || [];
  const classifications = data.classifications || [];
  const assignments = data.assignments || [];
  const history = data.history || [];

  return `
    <div class="flex flex-col w-full pb-16 animate-fade-in">
      <!-- Header Banner -->
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pt-2">
        <div class="flex flex-col gap-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-semibold uppercase tracking-widest text-purple-700 bg-purple-100 px-2.5 py-0.5 rounded-full">
              SQLite Persistent Database Ledger
            </span>
            <span class="text-slate-400">•</span>
            <span class="text-xs text-[#44474c] flex items-center gap-1.5 font-medium">
              <span class="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
              Live Backend Database Synchronization Active
            </span>
          </div>
          <div class="flex items-center gap-3 mt-1">
            <h1 class="text-2xl lg:text-3xl font-extrabold text-[#0b1c30] tracking-tight font-headline">
              Database &amp; Assignment View
            </h1>
            <span class="text-xs font-semibold px-2.5 py-1 rounded-xl bg-[#e5eeff] text-[#0054cd] hidden sm:inline-block">
              Relational Transactions Verified
            </span>
          </div>
        </div>

        <div class="flex items-center gap-2 flex-wrap">
          <button id="btn-refresh-db-view" class="flex items-center gap-1.5 bg-white text-[#0b1c30] text-xs font-semibold px-3 py-2 rounded-xl shadow-sm border border-slate-200 hover:bg-[#eff4ff] transition-all">
            <span class="material-symbols-outlined text-[18px] text-[#0054cd]">refresh</span>
            <span>Refresh Backend Records</span>
          </button>
        </div>
      </div>

      <!-- KPI Summary Cards -->
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
        <div class="bg-white rounded-xl p-3.5 shadow-sm border border-slate-200/80 flex flex-col">
          <span class="text-[11px] font-semibold uppercase text-slate-500">Emails</span>
          <span class="text-2xl font-extrabold text-[#0b1c30] mt-1 font-headline">${emails.length}</span>
          <span class="text-[11px] text-slate-400 mt-1 font-mono">emails table</span>
        </div>
        <div class="bg-white rounded-xl p-3.5 shadow-sm border border-slate-200/80 flex flex-col">
          <span class="text-[11px] font-semibold uppercase text-slate-500">Tickets</span>
          <span class="text-2xl font-extrabold text-[#0054cd] mt-1 font-headline">${tickets.length}</span>
          <span class="text-[11px] text-slate-400 mt-1 font-mono">tickets table</span>
        </div>
        <div class="bg-white rounded-xl p-3.5 shadow-sm border border-slate-200/80 flex flex-col">
          <span class="text-[11px] font-semibold uppercase text-slate-500">Classifications</span>
          <span class="text-2xl font-extrabold text-[#316ee9] mt-1 font-headline">${classifications.length}</span>
          <span class="text-[11px] text-slate-400 mt-1 font-mono">classifications</span>
        </div>
        <div class="bg-white rounded-xl p-3.5 shadow-sm border border-slate-200/80 flex flex-col">
          <span class="text-[11px] font-semibold uppercase text-slate-500">Assignments</span>
          <span class="text-2xl font-extrabold text-[#009668] mt-1 font-headline">${assignments.length}</span>
          <span class="text-[11px] text-slate-400 mt-1 font-mono">assignments</span>
        </div>
        <div class="bg-white rounded-xl p-3.5 shadow-sm border border-slate-200/80 flex flex-col">
          <span class="text-[11px] font-semibold uppercase text-slate-500">History Log</span>
          <span class="text-2xl font-extrabold text-[#0b1c30] mt-1 font-headline">${history.length}</span>
          <span class="text-[11px] text-slate-400 mt-1 font-mono">ticket_history</span>
        </div>
      </div>

      <!-- Sub-Tab Navigation -->
      <div class="flex items-center gap-2 border-b border-slate-200 mb-6 overflow-x-auto pb-1">
        <button class="db-subtab-btn px-4 py-2 text-xs font-bold rounded-t-lg transition-all ${activeSubTab === 'all' ? 'bg-[#0e1c2f] text-white shadow-sm' : 'text-slate-600 hover:text-[#0b1c30]'}" data-subtab="all">
          All Operational Records
        </button>
        <button class="db-subtab-btn px-4 py-2 text-xs font-semibold rounded-t-lg transition-all ${activeSubTab === 'emails' ? 'bg-[#0e1c2f] text-white shadow-sm' : 'text-slate-600 hover:text-[#0b1c30]'}" data-subtab="emails">
          Emails (${emails.length})
        </button>
        <button class="db-subtab-btn px-4 py-2 text-xs font-semibold rounded-t-lg transition-all ${activeSubTab === 'tickets' ? 'bg-[#0e1c2f] text-white shadow-sm' : 'text-slate-600 hover:text-[#0b1c30]'}" data-subtab="tickets">
          Tickets (${tickets.length})
        </button>
        <button class="db-subtab-btn px-4 py-2 text-xs font-semibold rounded-t-lg transition-all ${activeSubTab === 'classifications' ? 'bg-[#0e1c2f] text-white shadow-sm' : 'text-slate-600 hover:text-[#0b1c30]'}" data-subtab="classifications">
          Classifications (${classifications.length})
        </button>
        <button class="db-subtab-btn px-4 py-2 text-xs font-semibold rounded-t-lg transition-all ${activeSubTab === 'assignments' ? 'bg-[#0e1c2f] text-white shadow-sm' : 'text-slate-600 hover:text-[#0b1c30]'}" data-subtab="assignments">
          Assignments (${assignments.length})
        </button>
        <button class="db-subtab-btn px-4 py-2 text-xs font-semibold rounded-t-lg transition-all ${activeSubTab === 'history' ? 'bg-[#0e1c2f] text-white shadow-sm' : 'text-slate-600 hover:text-[#0b1c30]'}" data-subtab="history">
          History (${history.length})
        </button>
      </div>

      <!-- Section: Tickets -->
      ${activeSubTab === 'all' || activeSubTab === 'tickets' ? `
        <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 mb-6 overflow-hidden">
          <div class="px-5 py-3.5 bg-[#eff4ff]/60 border-b border-slate-200/80 flex items-center justify-between">
            <span class="font-bold text-xs uppercase tracking-wider text-[#0b1c30] flex items-center gap-1.5">
              <span class="material-symbols-outlined text-[16px] text-[#0054cd]">confirmation_number</span>
              Tickets Table (tickets)
            </span>
            <span class="text-xs text-slate-500 font-mono">${tickets.length} rows</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead>
                <tr class="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold text-[11px]">
                  <th class="py-2.5 px-3">ID</th>
                  <th class="py-2.5 px-3">Ticket #</th>
                  <th class="py-2.5 px-3">Title / Subject</th>
                  <th class="py-2.5 px-3">Department</th>
                  <th class="py-2.5 px-3">Category</th>
                  <th class="py-2.5 px-3">Priority</th>
                  <th class="py-2.5 px-3">Status</th>
                  <th class="py-2.5 px-3">Assigned Staff</th>
                  <th class="py-2.5 px-3">Created</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 font-mono">
                ${tickets.length === 0 ? '<tr><td colspan="9" class="p-4 text-center text-slate-400 font-sans">No tickets recorded in database.</td></tr>' : tickets.map(t => `
                  <tr class="hover:bg-[#eff4ff]/30">
                    <td class="py-2.5 px-3 text-slate-400">#${t.id}</td>
                    <td class="py-2.5 px-3 font-bold text-[#0054cd]">${t.ticket_number}</td>
                    <td class="py-2.5 px-3 font-sans font-medium text-[#0b1c30] max-w-xs truncate" title="${t.title}">${t.title}</td>
                    <td class="py-2.5 px-3 font-sans"><span class="px-2 py-0.5 rounded bg-blue-50 text-[#0054cd] text-[10px] font-bold">${t.department}</span></td>
                    <td class="py-2.5 px-3 font-sans text-slate-600">${t.category || '-'}</td>
                    <td class="py-2.5 px-3 font-sans"><span class="px-2 py-0.5 rounded text-[10px] font-bold ${t.priority === 'Urgent' ? 'bg-rose-100 text-[#ba1a1a]' : 'bg-slate-100 text-slate-700'}">${t.priority}</span></td>
                    <td class="py-2.5 px-3 font-sans font-semibold">${t.status}</td>
                    <td class="py-2.5 px-3 font-sans text-[11px] text-slate-600">${t.assigned_staff_email || 'Unassigned'}</td>
                    <td class="py-2.5 px-3 text-slate-400 text-[10px]">${new Date(t.created_at).toLocaleString()}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : ''}

      <!-- Section: Emails -->
      ${activeSubTab === 'all' || activeSubTab === 'emails' ? `
        <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 mb-6 overflow-hidden">
          <div class="px-5 py-3.5 bg-[#eff4ff]/60 border-b border-slate-200/80 flex items-center justify-between">
            <span class="font-bold text-xs uppercase tracking-wider text-[#0b1c30] flex items-center gap-1.5">
              <span class="material-symbols-outlined text-[16px] text-[#0054cd]">mail</span>
              Emails Table (emails)
            </span>
            <span class="text-xs text-slate-500 font-mono">${emails.length} rows</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead>
                <tr class="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold text-[11px]">
                  <th class="py-2.5 px-3">Record ID</th>
                  <th class="py-2.5 px-3">Gmail Message ID</th>
                  <th class="py-2.5 px-3">Sender</th>
                  <th class="py-2.5 px-3">Recipient</th>
                  <th class="py-2.5 px-3">Subject</th>
                  <th class="py-2.5 px-3">Timestamp</th>
                  <th class="py-2.5 px-3">Source</th>
                  <th class="py-2.5 px-3">Eligible?</th>
                  <th class="py-2.5 px-3">Message</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 font-mono">
                ${emails.length === 0 ? '<tr><td colspan="9" class="p-4 text-center text-slate-400 font-sans">No emails recorded in database.</td></tr>' : emails.map(e => `
                  <tr class="hover:bg-[#eff4ff]/30">
                    <td class="py-2.5 px-3 font-bold text-[#0b1c30]">#${e.id}</td>
                    <td class="py-2.5 px-3 text-[#0054cd] text-[10px] truncate max-w-[120px]" title="${e.message_id}">${e.message_id}</td>
                    <td class="py-2.5 px-3 font-sans text-slate-700">${e.sender}</td>
                    <td class="py-2.5 px-3 font-sans text-slate-500">${e.recipient}</td>
                    <td class="py-2.5 px-3 font-sans font-medium text-[#0b1c30] max-w-xs truncate" title="${e.subject}">${e.subject}</td>
                    <td class="py-2.5 px-3 text-slate-400 text-[10px]">${new Date(e.timestamp).toLocaleString()}</td>
                    <td class="py-2.5 px-3 font-sans text-[11px] text-slate-500">${e.source}</td>
                    <td class="py-2.5 px-3">${e.is_ticket_eligible ? '<span class="text-[#009668] font-bold">YES</span>' : '<span class="text-[#ba1a1a] font-bold">NO (Unclassified)</span>'}</td>
                    <td class="py-2.5 px-3"><button type="button" class="btn-view-full-email whitespace-nowrap px-2.5 py-1 rounded-lg bg-[#0054cd] text-white font-semibold hover:bg-[#0040a1]" data-email-id="${e.id}">Read full message</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : ''}

      <!-- Section: Classifications -->
      ${activeSubTab === 'all' || activeSubTab === 'classifications' ? `
        <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 mb-6 overflow-hidden">
          <div class="px-5 py-3.5 bg-[#eff4ff]/60 border-b border-slate-200/80 flex items-center justify-between">
            <span class="font-bold text-xs uppercase tracking-wider text-[#0b1c30] flex items-center gap-1.5">
              <span class="material-symbols-outlined text-[16px] text-[#0054cd]">auto_awesome</span>
              Classifications Table (classifications)
            </span>
            <span class="text-xs text-slate-500 font-mono">${classifications.length} rows</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead>
                <tr class="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold text-[11px]">
                  <th class="py-2.5 px-3">Class ID</th>
                  <th class="py-2.5 px-3">Email ID</th>
                  <th class="py-2.5 px-3">Predicted Department</th>
                  <th class="py-2.5 px-3">Category</th>
                  <th class="py-2.5 px-3">Priority</th>
                  <th class="py-2.5 px-3">Outcome</th>
                  <th class="py-2.5 px-3">Model</th>
                  <th class="py-2.5 px-3">Timestamp</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 font-mono">
                ${classifications.length === 0 ? '<tr><td colspan="8" class="p-4 text-center text-slate-400 font-sans">No classifications recorded in database.</td></tr>' : classifications.map(c => `
                  <tr class="hover:bg-[#eff4ff]/30">
                    <td class="py-2.5 px-3 text-slate-400">#${c.id}</td>
                    <td class="py-2.5 px-3 font-bold text-[#0b1c30]">#${c.email_id}</td>
                    <td class="py-2.5 px-3 font-sans font-bold text-[#0054cd]">${c.predicted_department}</td>
                    <td class="py-2.5 px-3 font-sans text-slate-600">${c.category || '-'}</td>
                    <td class="py-2.5 px-3 font-sans"><span class="px-2 py-0.5 rounded text-[10px] font-bold ${c.priority === 'Urgent' ? 'bg-rose-100 text-[#ba1a1a]' : 'bg-slate-100 text-slate-700'}">${c.priority}</span></td>
                    <td class="py-2.5 px-3 font-sans text-[11px] text-slate-700">${c.classification_outcome}</td>
                    <td class="py-2.5 px-3 text-[10px] text-slate-500">${c.model_used}</td>
                    <td class="py-2.5 px-3 text-slate-400 text-[10px]">${new Date(c.created_at).toLocaleString()}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : ''}

      <!-- Section: Assignments -->
      ${activeSubTab === 'all' || activeSubTab === 'assignments' ? `
        <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 mb-6 overflow-hidden">
          <div class="px-5 py-3.5 bg-[#eff4ff]/60 border-b border-slate-200/80 flex items-center justify-between">
            <span class="font-bold text-xs uppercase tracking-wider text-[#0b1c30] flex items-center gap-1.5">
              <span class="material-symbols-outlined text-[16px] text-[#0054cd]">assignment_ind</span>
              Assignments Table (assignments)
            </span>
            <span class="text-xs text-slate-500 font-mono">${assignments.length} rows</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead>
                <tr class="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold text-[11px]">
                  <th class="py-2.5 px-3">Assignment ID</th>
                  <th class="py-2.5 px-3">Ticket ID</th>
                  <th class="py-2.5 px-3">Staff Email</th>
                  <th class="py-2.5 px-3">Department</th>
                  <th class="py-2.5 px-3">Assigned By</th>
                  <th class="py-2.5 px-3">Timestamp</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 font-mono">
                ${assignments.length === 0 ? '<tr><td colspan="6" class="p-4 text-center text-slate-400 font-sans">No assignments recorded in database.</td></tr>' : assignments.map(a => `
                  <tr class="hover:bg-[#eff4ff]/30">
                    <td class="py-2.5 px-3 text-slate-400">#${a.id}</td>
                    <td class="py-2.5 px-3 font-bold text-[#0054cd]">#${a.ticket_id}</td>
                    <td class="py-2.5 px-3 font-sans font-medium text-[#0b1c30]">${a.assigned_staff_email}</td>
                    <td class="py-2.5 px-3 font-sans"><span class="px-2 py-0.5 rounded bg-blue-50 text-[#0054cd] text-[10px] font-bold">${a.department}</span></td>
                    <td class="py-2.5 px-3 font-sans text-slate-500 text-[11px]">${a.assigned_by}</td>
                    <td class="py-2.5 px-3 text-slate-400 text-[10px]">${new Date(a.assigned_at).toLocaleString()}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : ''}

      <!-- Section: History -->
      ${activeSubTab === 'all' || activeSubTab === 'history' ? `
        <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 mb-6 overflow-hidden">
          <div class="px-5 py-3.5 bg-[#eff4ff]/60 border-b border-slate-200/80 flex items-center justify-between">
            <span class="font-bold text-xs uppercase tracking-wider text-[#0b1c30] flex items-center gap-1.5">
              <span class="material-symbols-outlined text-[16px] text-[#0054cd]">history</span>
              Audit History Table (ticket_history)
            </span>
            <span class="text-xs text-slate-500 font-mono">${history.length} rows</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead>
                <tr class="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold text-[11px]">
                  <th class="py-2.5 px-3">History ID</th>
                  <th class="py-2.5 px-3">Ticket ID</th>
                  <th class="py-2.5 px-3">Action Type</th>
                  <th class="py-2.5 px-3">Actor</th>
                  <th class="py-2.5 px-3">Details / Audit Note</th>
                  <th class="py-2.5 px-3">Timestamp</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 font-mono">
                ${history.length === 0 ? '<tr><td colspan="6" class="p-4 text-center text-slate-400 font-sans">No history records in database.</td></tr>' : history.map(h => `
                  <tr class="hover:bg-[#eff4ff]/30">
                    <td class="py-2.5 px-3 text-slate-400">#${h.id}</td>
                    <td class="py-2.5 px-3 font-bold text-[#0054cd]">#${h.ticket_id}</td>
                    <td class="py-2.5 px-3 font-sans"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">${h.action_type}</span></td>
                    <td class="py-2.5 px-3 font-sans font-medium text-[#0b1c30]">${h.actor}</td>
                    <td class="py-2.5 px-3 font-sans text-slate-600 max-w-md truncate" title="${h.details}">${h.details}</td>
                    <td class="py-2.5 px-3 text-slate-400 text-[10px]">${new Date(h.timestamp).toLocaleString()}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : ''}

      <dialog id="admin-email-reader" class="fixed inset-0 m-auto w-[min(900px,calc(100vw-2rem))] max-h-[90vh] rounded-2xl p-0 shadow-2xl backdrop:bg-[#0b1c30]/60">
        <div class="flex items-center justify-between gap-4 p-5 border-b border-slate-200 bg-[#eff4ff]">
          <div class="min-w-0">
            <h2 id="admin-email-reader-subject" class="font-headline font-bold text-lg text-[#0b1c30] break-words">Original email</h2>
            <p id="admin-email-reader-meta" class="mt-1 text-xs text-slate-600 break-words"></p>
          </div>
          <button id="btn-close-admin-email-reader" type="button" aria-label="Close full email" class="flex-shrink-0 w-9 h-9 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        <pre id="admin-email-reader-body" class="max-h-[68vh] overflow-y-auto whitespace-pre-wrap break-words p-5 text-sm leading-relaxed text-slate-800 font-body"></pre>
      </dialog>
    </div>
  `;
}

