// MailEd - Database & Assignment View Component
// Displays actual persisted backend records across Emails, Tickets, Classifications, Assignments, and History

export function renderDatabaseView(data = {}, activeSubTab = 'all') {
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
            <span class="text-xs font-semibold uppercase tracking-widest text-[#0054cd] bg-[#dce9ff] px-2.5 py-0.5 rounded-full">
              PostgreSQL / SQLite Production Ledger
            </span>
            <span class="text-slate-400">•</span>
            <span class="text-xs text-[#44474c] flex items-center gap-1.5 font-medium">
              <span class="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
              Live Backend Database Synchronization Active
            </span>
          </div>
          <div class="flex items-center gap-3 mt-1">
            <h1 class="text-2xl lg:text-3xl font-extrabold text-[#0b1c30] tracking-tight font-headline">
              Database & Assignment View
            </h1>
            <span class="text-xs font-semibold px-2.5 py-1 rounded-xl bg-[#e5eeff] text-[#44474c] hidden sm:inline-block">
              Relational Integrity Verified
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
          <span class="text-2xl font-extrabold text-[#10b981] mt-1 font-headline">${classifications.length}</span>
          <span class="text-[11px] text-slate-400 mt-1 font-mono">classifications</span>
        </div>
        <div class="bg-white rounded-xl p-3.5 shadow-sm border border-slate-200/80 flex flex-col">
          <span class="text-[11px] font-semibold uppercase text-slate-500">Assignments</span>
          <span class="text-2xl font-extrabold text-[#f59e0b] mt-1 font-headline">${assignments.length}</span>
          <span class="text-[11px] text-slate-400 mt-1 font-mono">assignments table</span>
        </div>
        <div class="bg-white rounded-xl p-3.5 shadow-sm border border-slate-200/80 flex flex-col col-span-2 sm:col-span-1">
          <span class="text-[11px] font-semibold uppercase text-slate-500">Audit History</span>
          <span class="text-2xl font-extrabold text-[#6366f1] mt-1 font-headline">${history.length}</span>
          <span class="text-[11px] text-slate-400 mt-1 font-mono">ticket_history</span>
        </div>
      </div>

      <!-- Navigation Tabs for Database Entities -->
      <div class="flex items-center gap-2 overflow-x-auto bg-white p-1.5 rounded-xl border border-slate-200/80 shadow-sm mb-6">
        <button class="db-subtab-btn px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeSubTab === 'all' ? 'bg-[#0054cd] text-white shadow-sm' : 'text-slate-600 hover:bg-[#eff4ff]'}" data-subtab="all">
          All 5 Relational Tables
        </button>
        <button class="db-subtab-btn px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeSubTab === 'emails' ? 'bg-[#0054cd] text-white shadow-sm' : 'text-slate-600 hover:bg-[#eff4ff]'}" data-subtab="emails">
          1. Emails (${emails.length})
        </button>
        <button class="db-subtab-btn px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeSubTab === 'tickets' ? 'bg-[#0054cd] text-white shadow-sm' : 'text-slate-600 hover:bg-[#eff4ff]'}" data-subtab="tickets">
          2. Tickets (${tickets.length})
        </button>
        <button class="db-subtab-btn px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeSubTab === 'classifications' ? 'bg-[#0054cd] text-white shadow-sm' : 'text-slate-600 hover:bg-[#eff4ff]'}" data-subtab="classifications">
          3. Classifications (${classifications.length})
        </button>
        <button class="db-subtab-btn px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeSubTab === 'assignments' ? 'bg-[#0054cd] text-white shadow-sm' : 'text-slate-600 hover:bg-[#eff4ff]'}" data-subtab="assignments">
          4. Assignments (${assignments.length})
        </button>
        <button class="db-subtab-btn px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeSubTab === 'history' ? 'bg-[#0054cd] text-white shadow-sm' : 'text-slate-600 hover:bg-[#eff4ff]'}" data-subtab="history">
          5. Audit History (${history.length})
        </button>
      </div>

      <!-- TABLE 1: EMAILS -->
      ${activeSubTab === 'all' || activeSubTab === 'emails' ? `
      <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 mb-8 overflow-hidden">
        <div class="px-5 py-3.5 bg-[#eff4ff] border-b border-slate-200/80 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-[#0054cd] text-[20px]">mark_email_unread</span>
            <span class="font-headline font-bold text-sm text-[#0b1c30]">1. Emails Table (Raw Ingested Records)</span>
          </div>
          <span class="text-xs font-mono text-slate-500 font-semibold">${emails.length} records</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th class="py-2.5 px-4">Record ID</th>
                <th class="py-2.5 px-4">Gmail Message ID</th>
                <th class="py-2.5 px-4">Sender</th>
                <th class="py-2.5 px-4">Recipient</th>
                <th class="py-2.5 px-4">Subject</th>
                <th class="py-2.5 px-4">Original Body</th>
                <th class="py-2.5 px-4">Timestamp</th>
                <th class="py-2.5 px-4">Source</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${emails.map(e => `
                <tr class="hover:bg-[#eff4ff]/40 transition-colors">
                  <td class="py-3 px-4 font-mono font-bold text-[#0054cd]">#${e.id}</td>
                  <td class="py-3 px-4 font-mono text-[11px] text-slate-600 max-w-[140px] truncate" title="${e.message_id}">${e.message_id}</td>
                  <td class="py-3 px-4 font-medium text-[#0b1c30] max-w-[160px] truncate" title="${e.sender}">${e.sender}</td>
                  <td class="py-3 px-4 text-slate-500 max-w-[140px] truncate" title="${e.recipient}">${e.recipient}</td>
                  <td class="py-3 px-4 font-semibold text-[#0b1c30] max-w-[200px] truncate" title="${e.subject}">${e.subject}</td>
                  <td class="py-3 px-4 text-slate-600 max-w-[240px] truncate" title="${e.body_text}">${e.body_text.slice(0, 100)}...</td>
                  <td class="py-3 px-4 font-mono text-[11px] text-slate-500 whitespace-nowrap">${new Date(e.timestamp).toLocaleString()}</td>
                  <td class="py-3 px-4"><span class="px-2 py-0.5 rounded bg-[#e5eeff] text-[#0040a1] text-[10px] font-semibold">${e.source}</span></td>
                </tr>
              `).join('')}
              ${emails.length === 0 ? '<tr><td colspan="8" class="text-center py-6 text-slate-400">No email records persisted yet. Click "Sync Last Email" to ingest.</td></tr>' : ''}
            </tbody>
          </table>
        </div>
      </div>
      ` : ''}

      <!-- TABLE 2: TICKETS -->
      ${activeSubTab === 'all' || activeSubTab === 'tickets' ? `
      <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 mb-8 overflow-hidden">
        <div class="px-5 py-3.5 bg-[#eff4ff] border-b border-slate-200/80 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-[#0054cd] text-[20px]">confirmation_number</span>
            <span class="font-headline font-bold text-sm text-[#0b1c30]">2. Tickets Table (Operational Cases)</span>
          </div>
          <span class="text-xs font-mono text-slate-500 font-semibold">${tickets.length} records</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th class="py-2.5 px-4">Ticket ID</th>
                <th class="py-2.5 px-4">Title</th>
                <th class="py-2.5 px-4">AI Summary</th>
                <th class="py-2.5 px-4">Department</th>
                <th class="py-2.5 px-4">Category</th>
                <th class="py-2.5 px-4">Priority</th>
                <th class="py-2.5 px-4">Status</th>
                <th class="py-2.5 px-4">Creation Time</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${tickets.map(t => `
                <tr class="hover:bg-[#eff4ff]/40 transition-colors">
                  <td class="py-3 px-4 font-mono font-bold text-[#0054cd] whitespace-nowrap">${t.ticket_number} (ID: ${t.id})</td>
                  <td class="py-3 px-4 font-semibold text-[#0b1c30] max-w-[180px] truncate" title="${t.title}">${t.title}</td>
                  <td class="py-3 px-4 text-slate-600 max-w-[220px] truncate" title="${t.summary}">${t.summary}</td>
                  <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-[#dae2ff] text-[#0040a1] font-semibold text-[11px]">${t.department}</span></td>
                  <td class="py-3 px-4 text-slate-600 text-[11px] font-medium">${t.category}</td>
                  <td class="py-3 px-4">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${t.priority === 'Urgent' ? 'bg-[#ffdad6] text-[#ba1a1a]' : t.priority === 'High' ? 'bg-[#fffbeb] text-[#d97706]' : 'bg-[#e5eeff] text-[#0054cd]'}">
                      ${t.priority}
                    </span>
                  </td>
                  <td class="py-3 px-4"><span class="px-2 py-0.5 rounded bg-slate-100 font-semibold text-slate-700 text-[11px]">${t.status}</span></td>
                  <td class="py-3 px-4 font-mono text-[11px] text-slate-500 whitespace-nowrap">${new Date(t.created_at).toLocaleString()}</td>
                </tr>
              `).join('')}
              ${tickets.length === 0 ? '<tr><td colspan="8" class="text-center py-6 text-slate-400">No ticket records in database.</td></tr>' : ''}
            </tbody>
          </table>
        </div>
      </div>
      ` : ''}

      <!-- TABLE 3: CLASSIFICATIONS -->
      ${activeSubTab === 'all' || activeSubTab === 'classifications' ? `
      <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 mb-8 overflow-hidden">
        <div class="px-5 py-3.5 bg-[#eff4ff] border-b border-slate-200/80 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-[#10b981] text-[20px]">auto_awesome</span>
            <span class="font-headline font-bold text-sm text-[#0b1c30]">3. Classifications Table (AI Triage Metadata)</span>
          </div>
          <span class="text-xs font-mono text-slate-500 font-semibold">${classifications.length} records</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th class="py-2.5 px-4">Classification ID</th>
                <th class="py-2.5 px-4">Email ID</th>
                <th class="py-2.5 px-4">Predicted Department</th>
                <th class="py-2.5 px-4">Classification Outcome</th>
                <th class="py-2.5 px-4">AI Model Used</th>
                <th class="py-2.5 px-4">Reasoning</th>
                <th class="py-2.5 px-4">Timestamp</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${classifications.map(c => `
                <tr class="hover:bg-[#eff4ff]/40 transition-colors">
                  <td class="py-3 px-4 font-mono font-bold text-[#10b981]">#${c.id}</td>
                  <td class="py-3 px-4 font-mono text-slate-600">Email #${c.email_id}</td>
                  <td class="py-3 px-4 font-bold text-[#0b1c30]">${c.predicted_department}</td>
                  <td class="py-3 px-4">
                    <span class="px-2 py-0.5 rounded font-semibold text-[10px] ${c.is_unclassified ? 'bg-[#ffdad6] text-[#ba1a1a]' : 'bg-[#d1fae5] text-[#065f46]'}">
                      ${c.classification_outcome}
                    </span>
                  </td>
                  <td class="py-3 px-4 font-mono text-[11px] text-slate-500">${c.model_used}</td>
                  <td class="py-3 px-4 text-slate-600 max-w-[260px] truncate" title="${c.reasoning}">${c.reasoning || 'N/A'}</td>
                  <td class="py-3 px-4 font-mono text-[11px] text-slate-500 whitespace-nowrap">${new Date(c.created_at).toLocaleString()}</td>
                </tr>
              `).join('')}
              ${classifications.length === 0 ? '<tr><td colspan="7" class="text-center py-6 text-slate-400">No classification records yet.</td></tr>' : ''}
            </tbody>
          </table>
        </div>
      </div>
      ` : ''}

      <!-- TABLE 4: ASSIGNMENTS -->
      ${activeSubTab === 'all' || activeSubTab === 'assignments' ? `
      <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 mb-8 overflow-hidden">
        <div class="px-5 py-3.5 bg-[#eff4ff] border-b border-slate-200/80 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-[#f59e0b] text-[20px]">badge</span>
            <span class="font-headline font-bold text-sm text-[#0b1c30]">4. Assignments Table (Staff Allocation & Department Validation)</span>
          </div>
          <span class="text-xs font-mono text-slate-500 font-semibold">${assignments.length} records</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th class="py-2.5 px-4">Assignment ID</th>
                <th class="py-2.5 px-4">Ticket ID</th>
                <th class="py-2.5 px-4">Assigned Staff Email</th>
                <th class="py-2.5 px-4">Department</th>
                <th class="py-2.5 px-4">Assigned By</th>
                <th class="py-2.5 px-4">Assignment Timestamp</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${assignments.map(a => `
                <tr class="hover:bg-[#eff4ff]/40 transition-colors">
                  <td class="py-3 px-4 font-mono font-bold text-[#f59e0b]">#${a.id}</td>
                  <td class="py-3 px-4 font-mono font-bold text-[#0054cd]">Ticket #${a.ticket_id}</td>
                  <td class="py-3 px-4 font-semibold text-[#0b1c30] flex items-center gap-1.5">
                    <span class="material-symbols-outlined text-slate-400 text-[16px]">person</span>
                    <span>${a.assigned_staff_email}</span>
                  </td>
                  <td class="py-3 px-4"><span class="px-2 py-0.5 rounded bg-[#dae2ff] text-[#0040a1] font-semibold text-[11px]">${a.department}</span></td>
                  <td class="py-3 px-4 text-slate-600 text-[11px]">${a.assigned_by}</td>
                  <td class="py-3 px-4 font-mono text-[11px] text-slate-500 whitespace-nowrap">${new Date(a.timestamp).toLocaleString()}</td>
                </tr>
              `).join('')}
              ${assignments.length === 0 ? '<tr><td colspan="6" class="text-center py-6 text-slate-400">No staff assignments recorded yet.</td></tr>' : ''}
            </tbody>
          </table>
        </div>
      </div>
      ` : ''}

      <!-- TABLE 5: AUDIT HISTORY -->
      ${activeSubTab === 'all' || activeSubTab === 'history' ? `
      <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 mb-8 overflow-hidden">
        <div class="px-5 py-3.5 bg-[#eff4ff] border-b border-slate-200/80 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-[#6366f1] text-[20px]">history</span>
            <span class="font-headline font-bold text-sm text-[#0b1c30]">5. Audit History Ledger (Ingestion, AI, Status Changes, Notes & Outbound Replies)</span>
          </div>
          <span class="text-xs font-mono text-slate-500 font-semibold">${history.length} events</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th class="py-2.5 px-4">History ID</th>
                <th class="py-2.5 px-4">Ticket ID</th>
                <th class="py-2.5 px-4">Action Type</th>
                <th class="py-2.5 px-4">Actor</th>
                <th class="py-2.5 px-4">Details</th>
                <th class="py-2.5 px-4">Timestamp</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${history.map(h => `
                <tr class="hover:bg-[#eff4ff]/40 transition-colors">
                  <td class="py-3 px-4 font-mono font-bold text-[#6366f1]">#${h.id}</td>
                  <td class="py-3 px-4 font-mono font-semibold text-[#0054cd]">Ticket #${h.ticket_id}</td>
                  <td class="py-3 px-4">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${
                      h.action_type === 'ingestion' ? 'bg-[#e0e7ff] text-[#3730a3]' :
                      h.action_type === 'classification' ? 'bg-[#d1fae5] text-[#065f46]' :
                      h.action_type === 'assignment' ? 'bg-[#fef3c7] text-[#92400e]' :
                      h.action_type === 'reply_sent' ? 'bg-[#dcfce7] text-[#15803d]' :
                      h.action_type === 'reply_failed' ? 'bg-[#fee2e2] text-[#b91c1c]' :
                      'bg-slate-100 text-slate-700'
                    }">
                      ${h.action_type.toUpperCase()}
                    </span>
                  </td>
                  <td class="py-3 px-4 font-semibold text-[#0b1c30]">${h.actor}</td>
                  <td class="py-3 px-4 text-slate-600 max-w-[320px] truncate" title="${h.details}">${h.details}</td>
                  <td class="py-3 px-4 font-mono text-[11px] text-slate-500 whitespace-nowrap">${new Date(h.timestamp).toLocaleString()}</td>
                </tr>
              `).join('')}
              ${history.length === 0 ? '<tr><td colspan="6" class="text-center py-6 text-slate-400">No audit events recorded yet.</td></tr>' : ''}
            </tbody>
          </table>
        </div>
      </div>
      ` : ''}
    </div>
  `;
}

