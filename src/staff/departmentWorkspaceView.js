// MailEd - Staff Portal: Department Workspace Component

export function renderDepartmentWorkspaceView({ currentUser, tickets = [], selectedDepartment = '' }) {
  const activeDept = selectedDepartment || currentUser?.department || 'Lost & Found';
  const deptTickets = tickets.filter(t => 
    t.department?.toLowerCase() === activeDept.toLowerCase()
  );

  const urgentCount = deptTickets.filter(t => t.priority === 'Urgent').length;
  const inReviewCount = deptTickets.filter(t => t.status === 'Under Review' || t.status === 'In Progress').length;
  const resolvedCount = deptTickets.filter(t => t.status === 'Resolved').length;

  return `
    <div class="flex flex-col w-full pb-12 animate-fade-in">
      <!-- Header Banner -->
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pt-2">
        <div class="flex flex-col gap-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-semibold uppercase tracking-widest text-[#0054cd] bg-[#dce9ff] px-2.5 py-0.5 rounded-full">
              Department Operations Node
            </span>
            <span class="text-slate-400">•</span>
            <span class="text-xs text-[#44474c] flex items-center gap-1.5 font-medium">
              <span class="w-2 h-2 rounded-full bg-[#10b981]"></span>
              Queue Node: ${activeDept}
            </span>
          </div>
          <div class="flex items-center gap-3 mt-1">
            <h1 class="text-2xl lg:text-3xl font-extrabold text-[#0b1c30] tracking-tight font-headline">
              ${activeDept} Workspace
            </h1>
            <span class="text-xs font-semibold px-2.5 py-1 rounded-xl bg-[#e5eeff] text-[#0054cd]">
              ${deptTickets.length} Total Department Cases
            </span>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <button class="nav-link flex items-center gap-1.5 bg-white text-[#0b1c30] text-xs font-semibold px-3.5 py-2 rounded-xl shadow-sm border border-slate-200 hover:bg-[#eff4ff] transition-all" data-view="staff-dashboard">
            <span class="material-symbols-outlined text-[18px]">dashboard</span>
            <span>Return to My Dashboard</span>
          </button>
        </div>
      </div>

      <!-- Department Queue Status Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex items-center justify-between">
          <div class="flex flex-col">
            <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">In Triage &amp; Review</span>
            <span class="text-3xl font-extrabold text-[#0054cd] mt-1 font-headline">${inReviewCount}</span>
            <span class="text-[11px] text-slate-400 mt-0.5">Active cases in pipeline</span>
          </div>
          <div class="w-12 h-12 rounded-xl bg-[#eff4ff] flex items-center justify-center text-[#0054cd]">
            <span class="material-symbols-outlined text-[26px]">pending_actions</span>
          </div>
        </div>

        <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex items-center justify-between">
          <div class="flex flex-col">
            <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Urgent Priority (P1)</span>
            <span class="text-3xl font-extrabold text-[#ba1a1a] mt-1 font-headline">${urgentCount}</span>
            <span class="text-[11px] text-[#ba1a1a] font-semibold mt-0.5">SLA response target active</span>
          </div>
          <div class="w-12 h-12 rounded-xl bg-[#ffdad6]/60 flex items-center justify-center text-[#ba1a1a]">
            <span class="material-symbols-outlined text-[26px]">warning</span>
          </div>
        </div>

        <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex items-center justify-between">
          <div class="flex flex-col">
            <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Resolved Cases</span>
            <span class="text-3xl font-extrabold text-[#009668] mt-1 font-headline">${resolvedCount}</span>
            <span class="text-[11px] text-[#009668] font-semibold mt-0.5">Staff-approved resolutions</span>
          </div>
          <div class="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700">
            <span class="material-symbols-outlined text-[26px]">task_alt</span>
          </div>
        </div>
      </div>

      <!-- Department Queue Table -->
      <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200/80 flex items-center justify-between">
          <div>
            <h3 class="font-headline font-bold text-base text-[#0b1c30]">${activeDept} Case Roster</h3>
            <span class="text-xs text-slate-500">All cases currently assigned to the ${activeDept} team</span>
          </div>
          <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#dce9ff] text-[#0040a1]">
            ${deptTickets.length} Assigned Cases
          </span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-[#eff4ff]/60 border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th class="py-3 px-4">Ticket ID &amp; Subject</th>
                <th class="py-3 px-4">Student Dossier</th>
                <th class="py-3 px-4">Category Intent</th>
                <th class="py-3 px-4">Priority</th>
                <th class="py-3 px-4">Status</th>
                <th class="py-3 px-4">Assigned Operator</th>
                <th class="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${deptTickets.length === 0 ? `
                <tr>
                  <td colspan="7" class="py-8 text-center text-slate-400">
                    No tickets currently queued in ${activeDept}.
                  </td>
                </tr>
              ` : deptTickets.map(t => {
                const studentName = t.student?.name || (t.email?.sender ? t.email.sender.split('<')[0].trim() : "Campus Inquirer");
                const studentEmail = t.student?.email || t.email?.sender || "student@thapar.edu";
                return `
                  <tr class="hover:bg-[#f8f9ff] cursor-pointer ticket-row" data-id="${t.id}">
                    <td class="py-3.5 px-4 font-bold text-[#0b1c30]">
                      ${t.id}
                      <span class="block text-slate-600 font-medium font-body truncate max-w-xs" title="${t.title || t.subject}">
                        ${t.title || t.subject}
                      </span>
                    </td>
                    <td class="py-3.5 px-4 font-semibold text-[#0b1c30]">
                      ${studentName}
                      <span class="block text-slate-400 font-mono text-[11px] truncate max-w-[150px]">${studentEmail}</span>
                    </td>
                    <td class="py-3.5 px-4 font-medium text-slate-700">
                      ${t.category || 'General Ingestion'}
                    </td>
                    <td class="py-3.5 px-4">
                      <span class="px-2 py-0.5 rounded-full font-bold text-[10px] ${t.priority === 'Urgent' ? 'bg-rose-100 text-[#ba1a1a]' : 'bg-slate-100 text-slate-700'}">
                        ${t.priority}
                      </span>
                    </td>
                    <td class="py-3.5 px-4">
                      <span class="px-2 py-0.5 rounded-full font-bold text-[10px] ${t.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                        ${t.status}
                      </span>
                    </td>
                    <td class="py-3.5 px-4 font-sans text-[11px] text-slate-600">
                      ${t.assigned_staff_email || 'Unassigned'}
                    </td>
                    <td class="py-3.5 px-4 text-right">
                      <button class="btn-open-ticket px-3 py-1 bg-[#0054cd] text-white font-semibold rounded-lg hover:bg-[#0040a1] transition-all shadow-sm" data-id="${t.id}">
                        Manage &rarr;
                      </button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

