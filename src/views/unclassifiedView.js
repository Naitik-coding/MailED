// MailEd - Unclassified Correspondence & Spam Triage View Component

export function renderUnclassifiedView(unclassifiedEmails = []) {
  return `
    <div class="flex flex-col w-full pb-16 animate-fade-in">
      <!-- Header Banner -->
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pt-2">
        <div class="flex flex-col gap-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-semibold uppercase tracking-widest text-[#ba1a1a] bg-[#ffdad6] px-2.5 py-0.5 rounded-full">
              Non-Ticket Repository
            </span>
            <span class="text-slate-400">•</span>
            <span class="text-xs text-[#44474c] flex items-center gap-1.5 font-medium">
              <span class="w-2 h-2 rounded-full bg-[#f59e0b]"></span>
              Spam, Marketing &amp; Irrelevant Inquiries
            </span>
          </div>
          <div class="flex items-center gap-3 mt-1">
            <h1 class="text-2xl lg:text-3xl font-extrabold text-[#0b1c30] tracking-tight font-headline">
              Unclassified &amp; Filtered Correspondence
            </h1>
            <span class="text-xs font-semibold px-2.5 py-1 rounded-xl bg-[#e5eeff] text-[#44474c]">
              ${unclassifiedEmails.length} Items Isolated
            </span>
          </div>
        </div>

        <button id="btn-refresh-unclassified" class="flex items-center gap-1.5 bg-white text-[#0b1c30] text-xs font-semibold px-3 py-2 rounded-xl shadow-sm border border-slate-200 hover:bg-[#eff4ff] transition-all">
          <span class="material-symbols-outlined text-[18px] text-[#0054cd]">refresh</span>
          <span>Refresh List</span>
        </button>
      </div>

      <!-- Ineligible Email Policy -->
      <div class="bg-[#fffbeb] border border-[#fef3c7] rounded-xl p-4 mb-6 flex items-start gap-3 text-xs text-[#92400e]">
        <span class="material-symbols-outlined text-[#f59e0b] text-[20px] flex-shrink-0">shield</span>
        <div>
          <span class="font-bold">Autonomous Ticket Protection Active:</span>
          Emails identified as marketing solicitations, spam, automated newsletters, or otherwise unrelated to campus support are isolated here. They do not trigger staff assignment or enter active support queues.
        </div>
      </div>

      <!-- Unclassified Emails Table -->
      <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200/80 flex items-center justify-between">
          <span class="font-headline font-bold text-sm text-[#0b1c30]">Isolated Inbound Items</span>
          <span class="text-xs font-mono text-slate-500">${unclassifiedEmails.length} messages</span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-[#eff4ff]/60 border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th class="py-3 px-4">Email ID</th>
                <th class="py-3 px-4">Sender</th>
                <th class="py-3 px-4">Subject</th>
                <th class="py-3 px-4">Detected Category</th>
                <th class="py-3 px-4">Triage Outcome</th>
                <th class="py-3 px-4">AI Reasoning</th>
                <th class="py-3 px-4">Timestamp</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${unclassifiedEmails.map(item => `
                <tr class="hover:bg-[#eff4ff]/40 transition-colors">
                  <td class="py-3 px-4 font-mono font-bold text-[#ba1a1a]">#${item.email_id}</td>
                  <td class="py-3 px-4 font-medium text-[#0b1c30] max-w-[160px] truncate" title="${item.sender}">${item.sender}</td>
                  <td class="py-3 px-4 font-semibold text-[#0b1c30] max-w-[220px] truncate" title="${item.subject}">${item.subject}</td>
                  <td class="py-3 px-4"><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-semibold">${item.category}</span></td>
                  <td class="py-3 px-4">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-[#ffdad6] text-[#ba1a1a]">
                      ${item.classification_outcome}
                    </span>
                  </td>
                  <td class="py-3 px-4 text-slate-600 max-w-[260px] truncate" title="${item.reasoning}">${item.reasoning}</td>
                  <td class="py-3 px-4 font-mono text-[11px] text-slate-500 whitespace-nowrap">${new Date(item.timestamp).toLocaleString()}</td>
                </tr>
              `).join('')}
              ${unclassifiedEmails.length === 0 ? '<tr><td colspan="7" class="text-center py-8 text-slate-400">No unclassified or spam emails isolated yet. All ingested emails have met ticketing criteria.</td></tr>' : ''}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

