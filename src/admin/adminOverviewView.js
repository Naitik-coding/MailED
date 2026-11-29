// MailEd - Admin Portal: Platform Overview Component

export function renderAdminOverviewView({ tickets = [], departments = [], history = [], syncStatus = null, unclassifiedCount = 0 }) {
  const totalTickets = tickets.length;
  const urgentCount = tickets.filter(t => t.priority === 'Urgent').length;
  const inReviewCount = tickets.filter(t => t.status === 'Under Review' || t.status === 'In Progress').length;
  const resolvedCount = tickets.filter(t => t.status === 'Resolved').length;

  const priorityCounts = {
    Urgent: tickets.filter(t => t.priority === 'Urgent').length,
    High: tickets.filter(t => t.priority === 'High').length,
    Medium: tickets.filter(t => t.priority === 'Medium').length,
    Low: tickets.filter(t => t.priority === 'Low').length
  };

  const statusCounts = {
    Open: tickets.filter(t => t.status === 'Open').length,
    'In Progress': tickets.filter(t => t.status === 'In Progress').length,
    Resolved: tickets.filter(t => t.status === 'Resolved').length
  };

  const recentHistory = (history || []).slice(0, 6);

  return `
    <div class="flex flex-col w-full pb-12 animate-fade-in">
      <!-- Overview Banner -->
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pt-2">
        <div class="flex flex-col gap-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-semibold uppercase tracking-widest text-purple-700 bg-purple-100 px-2.5 py-0.5 rounded-full">
              Institution-Wide Administration
            </span>
            <span class="text-slate-400">•</span>
            <span class="text-xs text-[#44474c] flex items-center gap-1.5 font-medium">
              <span class="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
              All 7 Departments Monitored
            </span>
          </div>
          <div class="flex items-center gap-3 mt-1">
            <h1 class="text-2xl lg:text-3xl font-extrabold text-[#0b1c30] tracking-tight font-headline">
              Admin Platform Overview
            </h1>
            <span class="text-xs font-semibold px-2.5 py-1 rounded-xl bg-[#e5eeff] text-[#0054cd]">
              TIET Operations Node #01
            </span>
          </div>
        </div>

        <!-- Admin Quick Actions -->
        <div class="flex items-center gap-2 flex-wrap">
          <button class="nav-link flex items-center gap-1.5 bg-[#0054cd] text-white text-xs font-semibold px-3.5 py-2 rounded-xl shadow-sm hover:bg-[#0040a1] transition-all" data-view="admin-sync">
            <span class="material-symbols-outlined text-[18px]">sync</span>
            <span>Email Sync Gateway</span>
          </button>
          <button class="nav-link flex items-center gap-1.5 bg-white text-[#0b1c30] text-xs font-semibold px-3 py-2 rounded-xl shadow-sm border border-slate-200 hover:bg-[#eff4ff] transition-all" data-view="admin-database">
            <span class="material-symbols-outlined text-[18px] text-[#0054cd]">database</span>
            <span>Database Records</span>
          </button>
          <button class="nav-link flex items-center gap-1.5 bg-white text-[#0b1c30] text-xs font-semibold px-3 py-2 rounded-xl shadow-sm border border-slate-200 hover:bg-[#eff4ff] transition-all" data-view="admin-staff">
            <span class="material-symbols-outlined text-[18px] text-[#0054cd]">badge</span>
            <span>Staff Directory</span>
          </button>
        </div>
      </div>

      <!-- Institution-wide KPIs Bento Grid (4 Cards) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <!-- Ingested Tickets -->
        <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col justify-between card-hover-lift">
          <div class="flex items-start justify-between">
            <div class="flex flex-col">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Total Synchronized Tickets</span>
              <span class="text-3xl font-extrabold text-[#0b1c30] mt-1 font-headline">${totalTickets}</span>
            </div>
            <div class="w-10 h-10 rounded-xl bg-[#eff4ff] flex items-center justify-center text-[#0054cd]">
              <span class="material-symbols-outlined text-[22px]">confirmation_number</span>
            </div>
          </div>
          <div class="mt-4 flex items-center justify-between text-xs">
            <span class="text-[#009668] font-semibold flex items-center gap-1">
              <span class="material-symbols-outlined text-[16px]">check_circle</span>
              ${resolvedCount} Resolved
            </span>
            <span class="text-slate-400 font-normal text-[11px]">${inReviewCount} In Progress</span>
          </div>
        </div>

        <!-- AI Classification Accuracy -->
        <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col justify-between card-hover-lift">
          <div class="flex items-start justify-between">
            <div class="flex flex-col">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Gemini AI Accuracy</span>
              <span class="text-3xl font-extrabold text-[#0b1c30] mt-1 font-headline">97.2%</span>
            </div>
            <div class="w-10 h-10 rounded-xl bg-[#eff4ff] flex items-center justify-center text-[#0054cd]">
              <span class="material-symbols-outlined text-[22px]">auto_awesome</span>
            </div>
          </div>
          <div class="mt-4 flex items-center justify-between text-xs">
            <span class="text-[#0054cd] font-semibold">Autonomous Triage</span>
            <span class="text-slate-400 text-[11px]">Threshold: 70%</span>
          </div>
        </div>

        <!-- Urgent P1 Cases -->
        <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col justify-between card-hover-lift">
          <div class="flex items-start justify-between">
            <div class="flex flex-col">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Urgent Cases (P1)</span>
              <span class="text-3xl font-extrabold text-[#ba1a1a] mt-1 font-headline">${urgentCount}</span>
            </div>
            <div class="w-10 h-10 rounded-xl bg-[#ffdad6]/60 flex items-center justify-center text-[#ba1a1a]">
              <span class="material-symbols-outlined text-[22px]">priority_high</span>
            </div>
          </div>
          <div class="mt-4 flex items-center justify-between text-xs">
            <span class="text-[#ba1a1a] font-semibold flex items-center gap-1">
              <span class="material-symbols-outlined text-[16px]">warning</span>
              Immediate Attention
            </span>
            <span class="text-slate-400 text-[11px]">Campus SLA &lt; 2h</span>
          </div>
        </div>

        <!-- Unclassified & Spam Filtered -->
        <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col justify-between card-hover-lift">
          <div class="flex items-start justify-between">
            <div class="flex flex-col">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Unclassified / Spam</span>
              <span class="text-3xl font-extrabold text-[#0b1c30] mt-1 font-headline">${unclassifiedCount}</span>
            </div>
            <div class="w-10 h-10 rounded-xl bg-[#eff4ff] flex items-center justify-center text-[#e11d48]">
              <span class="material-symbols-outlined text-[22px]">mark_email_unread</span>
            </div>
          </div>
          <div class="mt-4 flex items-center justify-between text-xs">
            <span class="text-[#e11d48] font-semibold">Filtered Correspondence</span>
            <button class="nav-link text-[11px] text-[#0054cd] hover:underline font-semibold" data-view="admin-unclassified">Review &rarr;</button>
          </div>
        </div>
      </div>

      <!-- Department Distribution & Ticket Analytics Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <!-- 7 Departments Distribution (2 Cols) -->
        <div class="lg:col-span-2 bg-white rounded-xl p-5 shadow-sm border border-slate-200/80 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-4">
              <div>
                <h3 class="font-headline font-bold text-base text-[#0b1c30]">Department-Wise Ticket Distribution</h3>
                <span class="text-xs text-slate-500">Real-time allocation across supported university branches</span>
              </div>
              <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#eff4ff] text-[#0054cd]">
                7 Departments
              </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              ${(departments || []).map(dept => {
                const count = dept.ticket_count || 0;
                const pct = totalTickets > 0 ? Math.round((count / totalTickets) * 100) : 0;
                return `
                  <div class="p-3 bg-[#eff4ff]/60 border border-slate-200/70 rounded-xl flex flex-col gap-2">
                    <div class="flex items-center justify-between text-xs">
                      <span class="font-bold text-[#0b1c30]">${dept.name}</span>
                      <span class="font-extrabold text-[#0054cd]">${count} tickets</span>
                    </div>
                    <div class="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div class="bg-[#0054cd] h-full rounded-full transition-all" style="width: ${Math.max(pct, count > 0 ? 8 : 0)}%"></div>
                    </div>
                    <div class="flex items-center justify-between text-[10px] text-slate-400">
                      <span>${pct}% of total</span>
                      <span>Node active</span>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <!-- Priority & Status Analytics (1 Col) -->
        <div class="bg-white rounded-xl p-5 shadow-sm border border-slate-200/80 flex flex-col justify-between">
          <div>
            <h3 class="font-headline font-bold text-base text-[#0b1c30] mb-1">Queue Health Analytics</h3>
            <span class="text-xs text-slate-500 mb-4 block">Current workflow stages & severity metrics</span>

            <!-- Status Breakdown -->
            <div class="flex flex-col gap-2 mb-5">
              <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Status Breakdown</span>
              ${Object.entries(statusCounts).map(([status, count]) => `
                <div class="flex items-center justify-between text-xs py-1 border-b border-slate-100">
                  <span class="text-slate-600 font-medium">${status}</span>
                  <span class="font-bold text-[#0b1c30] px-2 py-0.5 rounded-md bg-[#eff4ff]">${count}</span>
                </div>
              `).join('')}
            </div>

            <!-- Priority Breakdown -->
            <div class="flex flex-col gap-2">
              <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Priority Distribution</span>
              <div class="grid grid-cols-2 gap-2 text-xs">
                <div class="p-2 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-between">
                  <span class="text-rose-700 font-bold">Urgent</span>
                  <span class="font-extrabold text-rose-900">${priorityCounts.Urgent}</span>
                </div>
                <div class="p-2 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-between">
                  <span class="text-amber-700 font-bold">High</span>
                  <span class="font-extrabold text-amber-900">${priorityCounts.High}</span>
                </div>
                <div class="p-2 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-between">
                  <span class="text-blue-700 font-bold">Medium</span>
                  <span class="font-extrabold text-blue-900">${priorityCounts.Medium}</span>
                </div>
                <div class="p-2 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between">
                  <span class="text-slate-600 font-bold">Low</span>
                  <span class="font-extrabold text-slate-800">${priorityCounts.Low}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Audit & Ingestion Activity Stream -->
      <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200/80 flex items-center justify-between">
          <div>
            <h3 class="font-headline font-bold text-base text-[#0b1c30]">Recent Platform Activity</h3>
            <span class="text-xs text-slate-500">Live operational events recorded in database ledger</span>
          </div>
          <button class="nav-link text-xs font-bold text-[#0054cd] hover:underline" data-view="admin-database">
            View Complete Database Ledger &rarr;
          </button>
        </div>

        <div class="divide-y divide-slate-100 text-xs">
          ${recentHistory.length === 0 ? `
            <div class="p-8 text-center text-slate-400">No activity logged yet. Click 'Sync Last Email' to ingest correspondence.</div>
          ` : recentHistory.map(item => `
            <div class="px-5 py-3 hover:bg-[#eff4ff]/30 transition-colors flex items-center justify-between gap-4">
              <div class="flex items-center gap-3">
                <span class="w-8 h-8 rounded-lg bg-[#eff4ff] flex items-center justify-center text-[#0054cd] flex-shrink-0">
                  <span class="material-symbols-outlined text-[18px]">
                    ${item.action_type === 'ingestion' ? 'inbox' : item.action_type === 'classification' ? 'auto_awesome' : item.action_type === 'assignment' ? 'person' : 'history'}
                  </span>
                </span>
                <div class="flex flex-col">
                  <span class="font-bold text-[#0b1c30]">${item.details}</span>
                  <span class="text-[11px] text-slate-400">Actor: ${item.actor} • Ticket #${item.ticket_id}</span>
                </div>
              </div>
              <span class="text-[11px] text-slate-400 whitespace-nowrap">
                ${new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

