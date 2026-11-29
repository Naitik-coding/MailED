// MailEd - Staff Portal: My Dashboard Component

export function renderStaffDashboardView({ currentUser, tickets = [], activeFilter = 'assigned_to_me' }) {
  const userDept = currentUser?.department || 'Lost & Found';
  const userEmail = currentUser?.email || 'ajha_be24@thapar.edu';

  // Calculate staff-specific metrics
  const myAssignedTickets = tickets.filter(t => 
    t.assigned_staff_email === userEmail || 
    (t.assigned_staff && t.assigned_staff.email === userEmail)
  );

  const myDeptTickets = tickets.filter(t => 
    t.department?.toLowerCase() === userDept.toLowerCase()
  );

  const resolvedByMe = myAssignedTickets.filter(t => t.status === 'Resolved');
  const openInDept = myDeptTickets.filter(t => t.status !== 'Resolved');
  const urgentDeptTickets = myDeptTickets.filter(t => t.priority === 'Urgent');

  // Filter tickets according to active filter
  let displayedTickets = myDeptTickets;
  if (activeFilter === 'assigned_to_me') {
    displayedTickets = myAssignedTickets.length > 0 ? myAssignedTickets : myDeptTickets;
  } else if (activeFilter === 'in_review') {
    displayedTickets = myDeptTickets.filter(t => t.status === 'Under Review' || t.status === 'In Progress');
  } else if (activeFilter === 'resolved') {
    displayedTickets = myDeptTickets.filter(t => t.status === 'Resolved');
  }

  return `
    <div class="flex flex-col w-full pb-12 animate-fade-in">
      <!-- Staff Welcome & Header -->
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pt-2">
        <div class="flex flex-col gap-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-semibold uppercase tracking-widest text-[#0054cd] bg-[#dce9ff] px-2.5 py-0.5 rounded-full">
              Staff Operational Workspace
            </span>
            <span class="text-slate-400">•</span>
            <span class="text-xs text-[#44474c] flex items-center gap-1.5 font-medium">
              <span class="w-2 h-2 rounded-full bg-[#10b981]"></span>
              Department: ${userDept} • TIET Campus Node
            </span>
          </div>
          <div class="flex items-center gap-3 mt-1">
            <h1 class="text-2xl lg:text-3xl font-extrabold text-[#0b1c30] tracking-tight font-headline">
              My Operator Dashboard
            </h1>
            <span class="text-xs font-semibold px-2.5 py-1 rounded-xl bg-[#e5eeff] text-[#0054cd]">
              ${currentUser?.full_name || 'Staff Operator'}
            </span>
          </div>
        </div>

        <button class="nav-link flex items-center gap-1.5 bg-[#0054cd] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md hover:bg-[#0040a1] transition-all card-hover-lift" data-view="staff-workspace">
          <span class="material-symbols-outlined text-[18px]">inbox</span>
          <span>Open Department Queue</span>
        </button>
      </div>

      <!-- Staff-Specific KPI Cards Grid (4 Cards) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <!-- Card 1: Assigned to Me -->
        <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col justify-between card-hover-lift">
          <div class="flex items-start justify-between">
            <div class="flex flex-col">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Assigned Directly to Me</span>
              <span class="text-3xl font-extrabold text-[#0054cd] mt-1 font-headline">${myAssignedTickets.length}</span>
            </div>
            <div class="w-10 h-10 rounded-xl bg-[#eff4ff] flex items-center justify-center text-[#0054cd]">
              <span class="material-symbols-outlined text-[22px]">assignment_ind</span>
            </div>
          </div>
          <div class="mt-4 flex items-center justify-between text-xs">
            <span class="text-[#009668] font-semibold flex items-center gap-1">
              <span class="material-symbols-outlined text-[16px]">check_circle</span>
              ${resolvedByMe.length} Resolved
            </span>
            <span class="text-slate-400 text-[11px] font-mono">${userEmail}</span>
          </div>
        </div>

        <!-- Card 2: Department Total Queue -->
        <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col justify-between card-hover-lift">
          <div class="flex items-start justify-between">
            <div class="flex flex-col">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">${userDept} Queue</span>
              <span class="text-3xl font-extrabold text-[#0b1c30] mt-1 font-headline">${myDeptTickets.length}</span>
            </div>
            <div class="w-10 h-10 rounded-xl bg-[#eff4ff] flex items-center justify-center text-[#0054cd]">
              <span class="material-symbols-outlined text-[22px]">domain</span>
            </div>
          </div>
          <div class="mt-4 flex items-center justify-between text-xs">
            <span class="text-[#0054cd] font-semibold">${openInDept.length} Active / Pending</span>
            <span class="text-slate-400 text-[11px]">Department cases</span>
          </div>
        </div>

        <!-- Card 3: Urgent Priority in Dept -->
        <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col justify-between card-hover-lift">
          <div class="flex items-start justify-between">
            <div class="flex flex-col">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Urgent Cases (P1)</span>
              <span class="text-3xl font-extrabold text-[#ba1a1a] mt-1 font-headline">${urgentDeptTickets.length}</span>
            </div>
            <div class="w-10 h-10 rounded-xl bg-[#ffdad6]/60 flex items-center justify-center text-[#ba1a1a]">
              <span class="material-symbols-outlined text-[22px]">priority_high</span>
            </div>
          </div>
          <div class="mt-4 flex items-center justify-between text-xs">
            <span class="text-[#ba1a1a] font-semibold flex items-center gap-1">
              <span class="material-symbols-outlined text-[16px]">warning</span>
              Requires Fast Triage
            </span>
            <span class="text-slate-400 text-[11px]">SLA 2-hour target</span>
          </div>
        </div>

        <!-- Card 4: Operational Role -->
        <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col justify-between card-hover-lift">
          <div class="flex items-start justify-between">
            <div class="flex flex-col">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Operator Identity</span>
              <span class="text-base font-extrabold text-[#0b1c30] mt-1 truncate">${currentUser?.full_name || 'Aayush Jha'}</span>
              <span class="text-[11px] text-[#0054cd] font-mono mt-0.5">ID: ${currentUser?.institute_id || '0001'}</span>
            </div>
            <div class="w-10 h-10 rounded-xl bg-[#eff4ff] flex items-center justify-center text-[#0054cd]">
              <span class="material-symbols-outlined text-[22px]">badge</span>
            </div>
          </div>
          <div class="mt-4 flex items-center justify-between text-xs">
            <span class="text-[#009668] font-semibold">Verified Staff Member</span>
            <span class="text-slate-400 text-[11px]">TIET Campus</span>
          </div>
        </div>
      </div>

      <!-- Quick Filter Chips -->
      <div class="bg-white rounded-xl p-3 shadow-sm border border-slate-200/80 mb-6 flex items-center justify-between gap-3 overflow-x-auto">
        <span class="text-xs font-bold text-slate-500 uppercase tracking-wider pl-2 flex items-center gap-1.5 flex-shrink-0">
          <span class="material-symbols-outlined text-[16px] text-[#0054cd]">tune</span>
          <span>View Filter:</span>
        </span>
        <div class="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 flex-1">
          <button 
            class="staff-filter-btn px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${activeFilter === 'assigned_to_me' ? 'bg-[#0e1c2f] text-white shadow-sm' : 'bg-[#eff4ff] text-[#44474c] hover:bg-[#e5eeff]'}"
            data-filter="assigned_to_me"
          >
            Assigned to Me (${myAssignedTickets.length})
          </button>
          <button 
            class="staff-filter-btn px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${activeFilter === 'all_dept' ? 'bg-[#0e1c2f] text-white shadow-sm' : 'bg-[#eff4ff] text-[#44474c] hover:bg-[#e5eeff]'}"
            data-filter="all_dept"
          >
            All ${userDept} Cases (${myDeptTickets.length})
          </button>
          <button 
            class="staff-filter-btn px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${activeFilter === 'in_review' ? 'bg-[#0e1c2f] text-white shadow-sm' : 'bg-[#eff4ff] text-[#44474c] hover:bg-[#e5eeff]'}"
            data-filter="in_review"
          >
            In Review / Open (${openInDept.length})
          </button>
          <button 
            class="staff-filter-btn px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${activeFilter === 'resolved' ? 'bg-[#0e1c2f] text-white shadow-sm' : 'bg-[#eff4ff] text-[#44474c] hover:bg-[#e5eeff]'}"
            data-filter="resolved"
          >
            Resolved (${resolvedByMe.length})
          </button>
        </div>
      </div>

      <!-- Staff Active Tickets Queue Table -->
      <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200/80 flex items-center justify-between">
          <div>
            <h3 class="font-headline font-bold text-base text-[#0b1c30]">Active Case Stream</h3>
            <span class="text-xs text-slate-500">Showing tickets allocated to your department queue</span>
          </div>
          <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#dce9ff] text-[#0040a1]">
            ${displayedTickets.length} Tickets
          </span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-[#eff4ff]/60 border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th class="py-3 px-4">Ticket ID &amp; Subject</th>
                <th class="py-3 px-4">Student Dossier</th>
                <th class="py-3 px-4">Department</th>
                <th class="py-3 px-4">Priority</th>
                <th class="py-3 px-4">Status</th>
                <th class="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${displayedTickets.length === 0 ? `
                <tr>
                  <td colspan="6" class="py-8 text-center text-slate-400">
                    No tickets found matching the selected filter.
                  </td>
                </tr>
              ` : displayedTickets.map(t => {
                const studentName = t.student?.name || (t.email?.sender ? t.email.sender.split('<')[0].trim() : "Campus Inquirer");
                const studentEmail = t.student?.email || t.email?.sender || "student@thapar.edu";
                const isUrgent = t.priority === 'Urgent';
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
                    <td class="py-3.5 px-4">
                      <span class="px-2 py-0.5 rounded-md bg-blue-50 text-[#0054cd] font-semibold text-[11px]">
                        ${t.department}
                      </span>
                    </td>
                    <td class="py-3.5 px-4">
                      <span class="px-2 py-0.5 rounded-full font-bold text-[10px] ${isUrgent ? 'bg-rose-100 text-[#ba1a1a]' : 'bg-slate-100 text-slate-700'}">
                        ${t.priority}
                      </span>
                    </td>
                    <td class="py-3.5 px-4">
                      <span class="px-2 py-0.5 rounded-full font-bold text-[10px] ${t.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                        ${t.status}
                      </span>
                    </td>
                    <td class="py-3.5 px-4 text-right">
                      <button class="btn-open-ticket px-3 py-1 bg-[#0054cd] text-white font-semibold rounded-lg hover:bg-[#0040a1] transition-all shadow-sm" data-id="${t.id}">
                        Inspect &rarr;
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

