// MailEd - Admin Portal: Staff Management Component

export function renderAdminStaffManagementView({ users = [] }) {
  const staffCount = users.filter(u => u.role === 'staff').length;
  const adminCount = users.filter(u => u.role === 'admin').length;
  const totalUsers = users.length;

  return `
    <div class="flex flex-col w-full pb-12 animate-fade-in">
      <!-- Header Banner -->
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pt-2">
        <div class="flex flex-col gap-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-semibold uppercase tracking-widest text-purple-700 bg-purple-100 px-2.5 py-0.5 rounded-full">
              Access Control &amp; Operations Directory
            </span>
            <span class="text-slate-400">•</span>
            <span class="text-xs text-[#44474c] flex items-center gap-1.5 font-medium">
              <span class="w-2 h-2 rounded-full bg-[#10b981]"></span>
              Role-Based Access Enforcement Active
            </span>
          </div>
          <div class="flex items-center gap-3 mt-1">
            <h1 class="text-2xl lg:text-3xl font-extrabold text-[#0b1c30] tracking-tight font-headline">
              Staff &amp; Department Management
            </h1>
            <span class="text-xs font-semibold px-2.5 py-1 rounded-xl bg-[#e5eeff] text-[#0054cd]">
              ${totalUsers} Registered Accounts
            </span>
          </div>
        </div>

        <button id="btn-refresh-staff-list" class="flex items-center gap-1.5 bg-white text-[#0b1c30] text-xs font-semibold px-3.5 py-2 rounded-xl shadow-sm border border-slate-200 hover:bg-[#eff4ff] transition-all">
          <span class="material-symbols-outlined text-[18px] text-[#0054cd]">refresh</span>
          <span>Refresh Directory</span>
        </button>
      </div>

      <!-- Quick Metrics Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex items-center justify-between">
          <div class="flex flex-col">
            <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Total Operators</span>
            <span class="text-3xl font-extrabold text-[#0b1c30] mt-1 font-headline">${staffCount}</span>
            <span class="text-[11px] text-[#0054cd] mt-0.5">Assigned to Department Queues</span>
          </div>
          <div class="w-12 h-12 rounded-xl bg-[#eff4ff] flex items-center justify-center text-[#0054cd]">
            <span class="material-symbols-outlined text-[26px]">support_agent</span>
          </div>
        </div>

        <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex items-center justify-between">
          <div class="flex flex-col">
            <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">System Administrators</span>
            <span class="text-3xl font-extrabold text-purple-900 mt-1 font-headline">${adminCount}</span>
            <span class="text-[11px] text-purple-600 mt-0.5">Gmail Sync &amp; DB Access Granted</span>
          </div>
          <div class="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-700">
            <span class="material-symbols-outlined text-[26px]">admin_panel_settings</span>
          </div>
        </div>

        <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex items-center justify-between">
          <div class="flex flex-col">
            <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Institution Node</span>
            <span class="text-lg font-bold text-[#0b1c30] mt-1">TIET Patiala</span>
            <span class="text-[11px] text-[#009668] font-medium mt-0.5">FERPA &amp; Institutional Data Isolation</span>
          </div>
          <div class="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700">
            <span class="material-symbols-outlined text-[26px]">school</span>
          </div>
        </div>
      </div>

      <!-- Staff Roster Table -->
      <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200/80 flex items-center justify-between">
          <div>
            <h3 class="font-headline font-bold text-base text-[#0b1c30]">Registered Staff &amp; Operational Roles</h3>
            <span class="text-xs text-slate-500">Real database records queried from backend user management</span>
          </div>
          <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#dce9ff] text-[#0040a1]">
            Actual SQLite User Records
          </span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-[#eff4ff]/60 border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th class="py-3.5 px-4">Staff Member</th>
                <th class="py-3.5 px-4">Institute ID</th>
                <th class="py-3.5 px-4">Department</th>
                <th class="py-3.5 px-4">Assigned Role</th>
                <th class="py-3.5 px-4 text-center">Active Cases</th>
                <th class="py-3.5 px-4">Account Status</th>
                <th class="py-3.5 px-4">Joined Date</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${users.map(u => {
                const isAdmin = u.role === 'admin';
                return `
                  <tr class="hover:bg-[#f8f9ff] transition-colors">
                    <td class="py-3 px-4">
                      <div class="flex items-center gap-3">
                        <div class="w-8 h-8 rounded-full ${isAdmin ? 'bg-purple-900 text-purple-200' : 'bg-[#0054cd] text-white'} flex items-center justify-center font-bold text-xs">
                          ${u.full_name ? u.full_name[0].toUpperCase() : 'U'}
                        </div>
                        <div class="flex flex-col">
                          <span class="font-bold text-[#0b1c30]">${u.full_name}</span>
                          <span class="text-[11px] text-slate-400 font-mono">${u.email}</span>
                        </div>
                      </div>
                    </td>
                    <td class="py-3 px-4 font-mono font-semibold text-[#0b1c30]">${u.institute_id}</td>
                    <td class="py-3 px-4">
                      <span class="px-2.5 py-1 rounded-lg bg-[#eff4ff] text-[#0054cd] font-semibold text-[11px]">
                        ${u.department}
                      </span>
                    </td>
                    <td class="py-3 px-4">
                      ${isAdmin 
                        ? '<span class="px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-bold">Admin</span>' 
                        : '<span class="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold">Staff</span>'}
                    </td>
                    <td class="py-3 px-4 text-center">
                      <span class="font-extrabold text-[#0b1c30] text-sm">${u.assigned_ticket_count || 0}</span>
                    </td>
                    <td class="py-3 px-4">
                      <span class="flex items-center gap-1.5 text-[#009668] font-semibold text-[11px]">
                        <span class="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span>
                        Active
                      </span>
                    </td>
                    <td class="py-3 px-4 text-slate-400 text-[11px]">
                      ${u.created_at ? new Date(u.created_at).toLocaleDateString() : 'System Seed'}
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

