// MailEd - Admin Portal: Email Sync Gateway Component

export function renderAdminSyncSection({ syncStatus = null, lastSyncTimeText = "Ready" }) {
  const statusType = syncStatus?.last_sync_status || "idle";
  const statusColor = statusType === 'success' ? 'text-[#009668]' : statusType === 'idle' ? 'text-[#0054cd]' : 'text-[#ba1a1a]';
  const statusBg = statusType === 'success' ? 'bg-[#e6fcf5]' : statusType === 'idle' ? 'bg-[#eff4ff]' : 'bg-[#ffdad6]';

  return `
    <div class="flex flex-col w-full pb-12 animate-fade-in">
      <!-- Header Banner -->
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pt-2">
        <div class="flex flex-col gap-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-semibold uppercase tracking-widest text-purple-700 bg-purple-100 px-2.5 py-0.5 rounded-full">
              Gmail API Gateway Control
            </span>
            <span class="text-slate-400">•</span>
            <span class="text-xs text-[#44474c] flex items-center gap-1.5 font-medium">
              <span class="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
              Manual-Only Ingestion Mode Active
            </span>
          </div>
          <div class="flex items-center gap-3 mt-1">
            <h1 class="text-2xl lg:text-3xl font-extrabold text-[#0b1c30] tracking-tight font-headline">
              Email Sync &amp; Ingestion Hub
            </h1>
            <span class="text-xs font-semibold px-2.5 py-1 rounded-xl bg-[#e5eeff] text-[#0054cd]">
              Admin Restricted Access
            </span>
          </div>
        </div>

        <!-- Sync Button Card (Prominent Call to Action) -->
        <button id="btn-sync-gateway-trigger" class="flex items-center gap-2 bg-[#0054cd] hover:bg-[#0040a1] text-white px-5 py-3 rounded-xl text-sm font-bold shadow-lg transition-all card-hover-lift cursor-pointer">
          <span id="gateway-sync-icon" class="material-symbols-outlined text-[20px]">sync</span>
          <span id="gateway-sync-text">Sync Last Email</span>
        </button>
      </div>

      <!-- Live Connection & Sync Status Banner -->
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl ${statusBg} flex items-center justify-center ${statusColor} flex-shrink-0">
            <span class="material-symbols-outlined text-[32px]">mark_email_read</span>
          </div>
          <div class="flex flex-col">
            <div class="flex items-center gap-2">
              <h2 class="text-lg font-bold text-[#0b1c30]">Monitored Gmail Inbox: ajha_be24@thapar.edu</h2>
              <span class="text-[10px] bg-[#6ffbbe] text-[#002113] px-2 py-0.5 rounded-full font-bold">ONLINE</span>
            </div>
            <p class="text-xs text-slate-500 mt-0.5">
              Backend OAuth 2.0 integration ready. Queries newest unread academic correspondence on-demand.
            </p>
          </div>
        </div>

        <div class="flex flex-col text-left md:text-right border-t md:border-t-0 md:border-l border-slate-200/80 pt-3 md:pt-0 md:pl-6">
          <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Last Sync Status</span>
          <span class="text-base font-extrabold text-[#0054cd] mt-0.5">${lastSyncTimeText}</span>
          <span class="text-[11px] text-slate-500">${syncStatus?.last_sync_message || 'Ready for ingestion.'}</span>
        </div>
      </div>

      <!-- Sync Metrics & Architectural Guarantees Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div class="bg-white rounded-xl p-5 shadow-sm border border-slate-200/80 flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Synced Emails</span>
            <span class="material-symbols-outlined text-[#0054cd] text-[20px]">mail</span>
          </div>
          <span class="text-3xl font-extrabold text-[#0b1c30] mt-3 font-headline">${syncStatus?.total_emails_synced ?? 0}</span>
          <span class="text-[11px] text-slate-400 mt-2">Unique Gmail message IDs persisted</span>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-slate-200/80 flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Tickets Generated</span>
            <span class="material-symbols-outlined text-[#10b981] text-[20px]">confirmation_number</span>
          </div>
          <span class="text-3xl font-extrabold text-[#0b1c30] mt-3 font-headline">${syncStatus?.total_tickets_created ?? 0}</span>
          <span class="text-[11px] text-[#009668] mt-2 font-semibold">100% Idempotent Ticket Dispatch</span>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-slate-200/80 flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Ingestion Policy</span>
            <span class="material-symbols-outlined text-purple-600 text-[20px]">security</span>
          </div>
          <span class="text-lg font-bold text-[#0b1c30] mt-3">Manual Admin Only</span>
          <span class="text-[11px] text-slate-400 mt-2">Zero background polling (No cron / workers)</span>
        </div>
      </div>

      <!-- Execution Protocol Cards -->
      <div class="bg-white rounded-xl p-6 shadow-sm border border-slate-200/80">
        <h3 class="font-headline font-bold text-base text-[#0b1c30] mb-4">Manual Synchronization Lifecycle Protocol</h3>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
          <div class="p-4 bg-[#eff4ff] rounded-xl border border-slate-200 flex flex-col gap-2">
            <span class="font-bold text-[#0054cd]">01. Admin Button Click</span>
            <p class="text-slate-600 text-[11px] leading-relaxed">
              FastAPI endpoint <code>/api/v1/sync/last-email</code> is called strictly on button press with admin credentials.
            </p>
          </div>
          <div class="p-4 bg-[#eff4ff] rounded-xl border border-slate-200 flex flex-col gap-2">
            <span class="font-bold text-[#0054cd]">02. Gmail Fetch &amp; De-dupe</span>
            <p class="text-slate-600 text-[11px] leading-relaxed">
              Fetches newest unread email. Checks Gmail <code>message_id</code> against database to guarantee zero duplicates.
            </p>
          </div>
          <div class="p-4 bg-[#eff4ff] rounded-xl border border-slate-200 flex flex-col gap-2">
            <span class="font-bold text-[#0054cd]">03. Gemini AI Triage</span>
            <p class="text-slate-600 text-[11px] leading-relaxed">
              Generates department classification (7 depts), priority, and an executive case summary.
            </p>
          </div>
          <div class="p-4 bg-[#eff4ff] rounded-xl border border-slate-200 flex flex-col gap-2">
            <span class="font-bold text-[#0054cd]">04. DB Commit &amp; Assign</span>
            <p class="text-slate-600 text-[11px] leading-relaxed">
              Persists Email, Ticket, Classification, Assignment, and Audit History within an atomic SQLite transaction.
            </p>
          </div>
        </div>
      </div>
    </div>
  `;
}

