// MailEd - Triage Hub View Component

export function renderTriageHubView(tickets, activeDepartment, searchQuery, onSelectTicket, onFilterDepartment, onSearch) {
  const normalizedTickets = tickets.map(ticket => {
    const student = ticket.student || {
      name: ticket.email?.sender ? ticket.email.sender.split('<')[0].trim() : "Campus Inquirer",
      email: ticket.email?.sender || "student@thapar.edu",
      major: ticket.department || "General",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCFPMslDy7nxw_RAv3KxbEnDMHg9ObSLG_lq9DVuCyfA7qzJkRkpOtw1oSCP8vOfIyrgI-Qe6vWrEvRNqk_CVNUQeEA0xHBix6VD7DQ9Tlsu9sKolv-_SFj-i3BO4PeUbHToGVnxvqNhbqkxIOYeCByNugfxISTZQd8ed5m26xfdomOshCAX0VUB_veMP07TPRhxag5p0Tm0KotDW2wRHYCvQhnZJydsbrEKC_P1kxIMwAmlSLRCxU5g"
    };

    return {
      id: ticket.ticket_number || ticket.id || `TK-${ticket.backend_id || '0000'}`,
      rawId: ticket.backend_id || ticket.id,
      subject: ticket.title || ticket.subject || "No Subject",
      department: ticket.department || "Others",
      departmentCode: ticket.departmentCode || ticket.department?.toUpperCase() || "DEPT",
      nodeId: ticket.nodeId || `Node: ${ticket.department}`,
      priority: ticket.priority || "Medium",
      status: ticket.status || "Open",
      slaRemainingSeconds: ticket.slaRemainingSeconds ?? 7200,
      aiCategory: ticket.category || ticket.aiCategory || "General Inquiry",
      student,
      unread: ticket.unread ?? true
    };
  });

  const filteredTickets = normalizedTickets.filter(ticket => {
    const matchesDept = activeDepartment === "All Departments" || 
      ticket.department.toLowerCase() === activeDepartment.toLowerCase() ||
      ticket.departmentCode.toLowerCase().includes(activeDepartment.toLowerCase());
    
    const matchesQuery = !searchQuery || 
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.student.email.toLowerCase().includes(searchQuery.toLowerCase());
      
    return matchesDept && matchesQuery;
  });

  const activeCount = normalizedTickets.length;
  const urgentCount = normalizedTickets.filter(t => t.priority === 'Urgent').length;
  const inProgressCount = normalizedTickets.filter(t => t.status === 'In Progress' || t.status.includes('Review')).length;

  const departmentsList = [
    'All Departments',
    'Academic',
    'Hostel',
    'Maintenance',
    'Financial',
    'Lost & Found',
    'Portal',
    'Others'
  ];

  return `
    <div class="flex flex-col w-full pb-12 animate-fade-in">
      <!-- Header Banner & Operational Indicators -->
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pt-2">
        <div class="flex flex-col gap-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-semibold uppercase tracking-widest text-[#0054cd] bg-[#dce9ff] px-2.5 py-0.5 rounded-full">
              Autonomous Dispatch Node 04
            </span>
            <span class="text-slate-400">•</span>
            <span class="text-xs text-[#44474c] flex items-center gap-1.5 font-medium">
              <span class="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
              Manual Sync Active (Gmail API Ingestion Stream)
            </span>
          </div>
          <div class="flex items-center gap-3 mt-1">
            <h1 class="text-2xl lg:text-3xl font-extrabold text-[#0b1c30] tracking-tight font-headline">
              Operations Triage Hub
            </h1>
            <span class="text-xs font-semibold px-2.5 py-1 rounded-xl bg-[#e5eeff] text-[#44474c] hidden sm:inline-block">
              7 Departments Supported
            </span>
          </div>
        </div>

        <!-- Quick Operator Actions -->
        <div class="flex items-center gap-2 flex-wrap">
          <button id="btn-jump-to-database-from-triage" class="flex items-center gap-1.5 bg-[#eff4ff] text-[#0054cd] text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 hover:bg-[#0054cd] hover:text-white transition-all">
            <span class="material-symbols-outlined text-[18px]">database</span>
            <span>Database &amp; Assignments</span>
          </button>
          <button id="btn-jump-to-unclassified-from-triage" class="flex items-center gap-1.5 bg-[#fff1f2] text-[#e11d48] text-xs font-semibold px-3 py-2 rounded-xl border border-rose-200 hover:bg-[#e11d48] hover:text-white transition-all">
            <span class="material-symbols-outlined text-[18px]">mark_email_unread</span>
            <span>Unclassified / Spam</span>
          </button>
          <button id="btn-configure-rules" class="flex items-center gap-1.5 bg-white text-[#0b1c30] text-xs font-semibold px-3 py-2 rounded-xl shadow-sm border border-slate-200 hover:bg-[#eff4ff] transition-all">
            <span class="material-symbols-outlined text-[18px] text-[#0054cd]">tune</span>
            <span>Rules</span>
          </button>
        </div>
      </div>

      <!-- KPI Bento Grid (4 Cards) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <!-- Card 1: Ingested Tickets -->
        <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col justify-between card-hover-lift">
          <div class="flex items-start justify-between">
            <div class="flex flex-col">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Live Active Tickets</span>
              <span class="text-3xl font-extrabold text-[#0b1c30] mt-1 font-headline">${activeCount}</span>
            </div>
            <div class="w-10 h-10 rounded-xl bg-[#eff4ff] flex items-center justify-center text-[#0054cd]">
              <span class="material-symbols-outlined text-[22px]">inbox</span>
            </div>
          </div>
          <div class="mt-4 flex items-end justify-between gap-2">
            <div class="flex items-center gap-1 text-[#009668] text-xs font-semibold">
              <span class="material-symbols-outlined text-[18px]">check_circle</span>
              <span>${inProgressCount} in review / active</span>
            </div>
          </div>
        </div>

        <!-- Card 2: Auto-Classification Rate -->
        <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col justify-between card-hover-lift">
          <div class="flex items-start justify-between">
            <div class="flex flex-col">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Auto-Classified</span>
              <span class="text-3xl font-extrabold text-[#0b1c30] mt-1 font-headline">${tickets.length}</span>
            </div>
            <div class="w-10 h-10 rounded-xl bg-[#eff4ff] flex items-center justify-center text-[#0054cd]">
              <span class="material-symbols-outlined text-[22px]">auto_awesome</span>
            </div>
          </div>
          <div class="mt-4">
            <div class="flex items-center justify-between text-xs mb-1.5 font-medium">
              <span class="text-[#44474c]">Tickets in current queue</span>
              <span class="text-[#0054cd] font-semibold">${tickets.length} total</span>
            </div>
            <div class="w-full h-2 rounded-full bg-[#e5eeff] overflow-hidden">
              <div class="h-full bg-[#316ee9] rounded-full" style="width: 100%"></div>
            </div>
          </div>
        </div>

        <!-- Card 3: Urgent Priority -->
        <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col justify-between card-hover-lift">
          <div class="flex items-start justify-between">
            <div class="flex flex-col">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Urgent Cases</span>
              <span class="text-3xl font-extrabold text-[#ba1a1a] mt-1 font-headline">${urgentCount}</span>
            </div>
            <div class="w-10 h-10 rounded-xl bg-[#ffdad6]/60 flex items-center justify-center text-[#ba1a1a]">
              <span class="material-symbols-outlined text-[22px]">priority_high</span>
            </div>
          </div>
          <div class="mt-4 flex items-center justify-between">
            <span class="text-xs text-[#ba1a1a] font-semibold flex items-center gap-1">
              <span class="material-symbols-outlined text-[16px]">warning</span>
              Requires Fast Triage
            </span>
            <span class="text-xs font-semibold text-slate-500">P1/P2 Priority</span>
          </div>
        </div>

        <!-- Card 4: Demo Assignee -->
        <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col justify-between card-hover-lift">
          <div class="flex items-start justify-between">
            <div class="flex flex-col">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Demo Lost &amp; Found Lead</span>
              <span class="text-base font-extrabold text-[#0b1c30] mt-1 font-headline truncate">Aayush Jha</span>
              <span class="text-[11px] text-[#0054cd] font-mono">ajha_be24@thapar.edu</span>
            </div>
            <div class="w-10 h-10 rounded-xl bg-[#eff4ff] flex items-center justify-center text-[#0054cd]">
              <span class="material-symbols-outlined text-[22px]">verified_user</span>
            </div>
          </div>
          <div class="mt-4 flex items-center justify-between text-xs">
            <span class="text-[#009668] font-semibold">Institute ID: 0001 (TIET)</span>
          </div>
        </div>
      </div>

      <!-- Department Filter Tabs -->
      <div class="bg-white rounded-xl p-3 shadow-sm border border-slate-200/80 mb-6 flex items-center justify-between gap-3 overflow-x-auto">
        <span class="text-xs font-bold text-slate-500 uppercase tracking-wider pl-2 flex items-center gap-1.5 flex-shrink-0">
          <span class="material-symbols-outlined text-[16px] text-[#0054cd]">filter_alt</span>
          <span>Department:</span>
        </span>
        <div class="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 flex-1">
          ${departmentsList.map(dept => `
            <button 
              class="dept-filter-tab px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${activeDepartment === dept ? 'bg-[#0e1c2f] text-white shadow-sm' : 'bg-[#eff4ff] text-[#44474c] hover:bg-[#e5eeff]'}"
              data-dept="${dept}"
            >
              ${dept}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Live Triage Queue Table -->
      <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200/80 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <span class="font-headline font-bold text-base text-[#0b1c30]">Active Queue Stream</span>
            <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#dce9ff] text-[#0040a1]">
              ${filteredTickets.length} Tickets
            </span>
          </div>
          <div class="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <span>Showing live synchronized tickets from backend</span>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-[#eff4ff]/60 border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th class="py-3 px-4 w-10 text-center"><input type="checkbox" class="rounded text-[#0054cd]"></th>
                <th class="py-3 px-4">Ticket ID &amp; Subject</th>
                <th class="py-3 px-4">Student Dossier</th>
                <th class="py-3 px-4">Dept Node</th>
                <th class="py-3 px-4">AI Intent Class</th>
                <th class="py-3 px-4">Priority</th>
                <th class="py-3 px-4">SLA / Status</th>
                <th class="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-xs">
              ${filteredTickets.length === 0 ? `
                <tr>
                  <td colspan="8" class="py-12 text-center text-slate-400">
                    <span class="material-symbols-outlined text-4xl mb-2 text-slate-300">inbox</span>
                    <p class="font-semibold text-sm">No tickets found in ${activeDepartment}</p>
                    <p class="text-xs text-slate-400">Click "Sync Last Email" in the top header to fetch new correspondence.</p>
                  </td>
                </tr>
              ` : filteredTickets.map(t => {
                const priorityBadgeClass = t.priority === 'Urgent' ? 'bg-[#fef2f2] text-[#991b1b] border-[#fecaca]' : 
                                            t.priority === 'High' ? 'bg-[#fffbeb] text-[#92400e] border-[#fde68a]' : 
                                            'bg-[#eff4ff] text-[#0040a1] border-[#dce9ff]';

                const hours = Math.floor(t.slaRemainingSeconds / 3600);
                const mins = Math.floor((t.slaRemainingSeconds % 3600) / 60);
                const secs = t.slaRemainingSeconds % 60;
                const timeStr = `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

                return `
                  <tr class="hover:bg-[#f8f9ff] transition-colors cursor-pointer ticket-row" data-id="${t.id}">
                    <td class="py-3 px-4 text-center" onclick="event.stopPropagation()">
                      <input type="checkbox" class="rounded text-[#0054cd]">
                    </td>
                    <td class="py-3 px-4">
                      <div class="flex flex-col">
                        <div class="flex items-center gap-2">
                          <span class="font-bold text-[#0b1c30]">${t.id}</span>
                          ${t.unread ? `<span class="w-2 h-2 rounded-full bg-[#0054cd]"></span>` : ''}
                        </div>
                        <span class="text-slate-600 font-medium line-clamp-1 max-w-xs">${t.subject}</span>
                      </div>
                    </td>
                    <td class="py-3 px-4">
                      <div class="flex items-center gap-2.5">
                        <img src="${t.student.avatar}" class="w-7 h-7 rounded-full object-cover shadow-sm">
                        <div class="flex flex-col">
                          <span class="font-semibold text-[#0b1c30]">${t.student.name}</span>
                          <span class="text-[11px] text-slate-400 truncate max-w-[140px]">${t.student.email}</span>
                        </div>
                      </div>
                    </td>
                    <td class="py-3 px-4">
                      <span class="px-2 py-0.5 rounded-md bg-[#e5eeff] text-[#0b1c30] font-semibold text-[11px]">
                        ${t.department}
                      </span>
                    </td>
                    <td class="py-3 px-4">
                      <div class="flex items-center gap-1.5">
                        <span class="material-symbols-outlined text-[15px] text-[#0054cd]">auto_awesome</span>
                        <span class="font-medium text-slate-700">${t.aiCategory}</span>
                      </div>
                    </td>
                    <td class="py-3 px-4">
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${priorityBadgeClass}">
                        ${t.priority}
                      </span>
                    </td>
                    <td class="py-3 px-4">
                      <div class="flex items-center gap-1.5 text-xs font-mono font-semibold ${t.slaRemainingSeconds < 3600 ? 'text-[#ba1a1a]' : 'text-[#0b1c30]'}">
                        <span class="material-symbols-outlined text-[15px] ${t.slaRemainingSeconds < 3600 ? 'animate-pulse text-[#ba1a1a]' : 'text-slate-400'}">timer</span>
                        <span>${t.status === 'Resolved' ? 'Resolved' : timeStr}</span>
                      </div>
                    </td>
                    <td class="py-3 px-4 text-right" onclick="event.stopPropagation()">
                      <button class="btn-open-ticket px-3 py-1.5 rounded-lg bg-[#eff4ff] text-[#0054cd] font-semibold hover:bg-[#0054cd] hover:text-white transition-colors" data-id="${t.id}">
                        Open Case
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
