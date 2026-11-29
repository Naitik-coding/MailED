// MailEd - Dynamic Top Navigation Header

export function renderHeader(currentUser, lastSyncTimeText = "Ready") {
  const isAdmin = currentUser?.role === "admin";
  const roleBadge = isAdmin
    ? `<span class="px-2.5 py-1 rounded-xl bg-[#0b1c30] text-purple-200 border border-purple-400/40 text-[11px] font-bold flex items-center gap-1 shadow-sm">
        <span class="material-symbols-outlined text-[15px] text-purple-300">shield_person</span>
        <span>Admin Portal</span>
       </span>`
    : `<span class="px-2.5 py-1 rounded-xl bg-[#eff4ff] text-[#0054cd] border border-blue-200 text-[11px] font-bold flex items-center gap-1 shadow-sm">
        <span class="material-symbols-outlined text-[15px]">badge</span>
        <span>Staff Portal • ${currentUser?.department || 'Operations'}</span>
       </span>`;

  return `
    <header class="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200/80 shadow-sm h-16 px-3 sm:px-6 flex items-center justify-between gap-2 lg:gap-4">
      <!-- Left: Logo, Tenant & Portal Badge -->
      <div class="flex min-w-0 items-center gap-3">
        <!-- Logo -->
        <a href="#" id="brand-logo" class="flex shrink-0 items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="34" height="34" fill="none">
            <rect width="48" height="48" rx="12" fill="#0B192C"/>
            <path d="M12 16C12 14.8954 12.8954 14 14 14H34C35.1046 14 36 14.8954 36 16V32C36 33.1046 35.1046 34 34 34H14C12.8954 34 12 33.1046 12 32V16Z" stroke="#3B82F6" stroke-width="2.5" stroke-linejoin="round"/>
            <path d="M12 17L24 25.5L36 17" stroke="#60A5FA" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="34" cy="14" r="5" fill="#10B981" stroke="#0B192C" stroke-width="2"/>
            <path d="M32.5 14L33.5 15L35.5 13" stroke="white" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span class="font-headline font-extrabold text-xl text-[#0b1c30] tracking-tight">Mail<span class="text-[#0054cd]">Ed</span></span>
        </a>

        <div class="h-6 w-px bg-slate-200 hidden md:block"></div>

        <!-- Tenant Node Pill -->
        <div id="tenant-node-pill" class="hidden md:flex min-w-0 items-center gap-2 bg-[#eff4ff] px-3 py-1.5 rounded-xl border border-slate-200/60 cursor-pointer hover:bg-[#e5eeff] transition-colors">
          <span class="material-symbols-outlined text-[#0054cd] text-[18px]">school</span>
          <div class="flex min-w-0 flex-col text-left" title="Thapar Institute of Engineering &amp; Technology (TIET)">
            <span class="truncate text-xs font-bold text-[#0b1c30] leading-none">Thapar Institute of Engineering &amp; Technology (TIET)</span>
            <span class="truncate text-[10px] text-slate-500 leading-tight">Patiala Campus • Node #TIET-PUNJAB-01</span>
          </div>
          <span class="text-[10px] bg-[#6ffbbe] text-[#002113] px-2 py-0.5 rounded-full font-bold ml-1 hidden 2xl:inline whitespace-nowrap">Active Tenant</span>
        </div>

        <!-- Portal Role Badge -->
        <div class="hidden lg:block shrink-0 max-w-48 [&_span]:truncate">
          ${roleBadge}
        </div>
      </div>

      <!-- Right: Sync Action (Admin Only) & User Profile -->
      <div class="flex items-center gap-2 lg:gap-3 shrink-0">
        ${isAdmin ? `
          <!-- Last Sync Status Indicator (Admin) -->
          <div id="last-sync-status-pill" class="hidden lg:flex items-center gap-1.5 bg-[#eff4ff] border border-slate-200/80 px-2.5 py-1.5 rounded-xl text-xs">
            <span class="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
            <span class="text-slate-500 text-[11px]">Sync:</span>
            <span id="last-sync-time-text" class="font-bold text-[#0054cd] text-[11px]">${lastSyncTimeText}</span>
          </div>

          <!-- Sync Last Email Button (Admin Only Requirement) -->
          <button id="btn-sync-last-email" class="flex items-center gap-1.5 bg-[#0054cd] hover:bg-[#0040a1] text-white px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-md transition-all card-hover-lift cursor-pointer" title="Trigger manual Gmail API synchronization">
            <span id="btn-sync-icon" class="material-symbols-outlined text-[18px]">sync</span>
            <span id="btn-sync-text" class="hidden sm:inline">Sync Last Email</span>
          </button>
        ` : `
          <!-- Staff Status Indicator -->
          <div class="hidden xl:flex items-center gap-1.5 bg-[#eff4ff] border border-slate-200/80 px-3 py-1.5 rounded-xl text-xs text-slate-600">
            <span class="w-2 h-2 rounded-full bg-[#10b981]"></span>
            <span class="text-[11px] font-semibold text-[#0b1c30]">Department Queue Active</span>
          </div>
        `}

        <!-- Authenticated User Account Pill -->
        <div class="flex items-center gap-2 bg-[#eff4ff] px-2.5 py-1.5 rounded-xl border border-slate-200/80">
          <div class="w-7 h-7 rounded-full bg-[#0b1c30] text-white flex items-center justify-center font-bold text-xs">
            ${currentUser?.full_name ? currentUser.full_name[0].toUpperCase() : 'U'}
          </div>
          <div class="hidden max-w-32 flex-col text-left md:flex">
            <span id="header-user-name" class="truncate text-xs font-bold text-[#0b1c30] leading-none">${currentUser?.full_name || 'Staff User'}</span>
            <span id="header-user-dept" class="truncate text-[10px] text-slate-500 leading-tight">
              ${currentUser?.role === 'admin' ? 'Administrator' : `${currentUser?.department || 'Staff'} (TIET)`}
            </span>
          </div>
        </div>
        <button id="btn-signout" class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 transition-colors" type="button" aria-label="Sign Out">
          <span class="material-symbols-outlined text-[17px]">logout</span>
          <span class="hidden sm:inline">Sign Out</span>
        </button>
      </div>
    </header>
  `;
}

