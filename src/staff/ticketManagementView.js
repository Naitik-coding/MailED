// MailEd - Staff Portal: Ticket Details & Management Component (3-Column Layout)

export function renderTicketManagementView(ticket) {
  if (!ticket) {
    return `
      <div class="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
        <div class="w-16 h-16 rounded-2xl bg-[#eff4ff] flex items-center justify-center text-[#0054cd] mb-4">
          <span class="material-symbols-outlined text-4xl">inbox</span>
        </div>
        <h2 class="text-xl font-bold text-[#0b1c30]">No Ticket Selected</h2>
        <p class="text-xs text-slate-500 mb-6 max-w-sm">
          Please select a ticket from your dashboard or department queue to view original email correspondence, AI summaries, and dispatch staff-approved replies.
        </p>
        <button class="nav-link px-4 py-2.5 bg-[#0054cd] text-white text-xs font-bold rounded-xl shadow-md hover:bg-[#0040a1] transition-all" data-view="staff-dashboard">
          Go to My Dashboard
        </button>
      </div>
    `;
  }

  // Normalize ticket properties
  const ticketId = ticket.ticket_number || ticket.id || "TK-0000";
  const title = ticket.title || ticket.subject || "No Subject";
  const department = ticket.department || "Lost & Found";
  const category = ticket.category || ticket.aiCategory || "General Inquiry";
  const priority = ticket.priority || "Medium";
  const status = ticket.status || "Open";
  const summary = ticket.summary || "No AI summary available.";
  const assignedEmail = ticket.assigned_staff_email || "Unassigned";

  const senderAddress = (ticket.email?.sender || "").match(/<([^>]+)>/)?.[1] || ticket.email?.sender || ticket.student?.email || "";
  const student = ticket.student || {
    name: ticket.email?.sender ? ticket.email.sender.split('<')[0].trim() : "Campus Inquirer",
    email: senderAddress || "Sender address unavailable",
    id: "TIET-UG"
  };

  const email = ticket.email || {
    sender: student.email,
    recipient: "",
    message_id: "Unavailable",
    timestamp: new Date().toISOString(),
    source: "Gmail API",
    body_text: ticket.summary || "No original email was loaded for this ticket."
  };

  const notes = ticket.notes || [];
  const replies = ticket.replies || [];
  const history = ticket.history || [];

  return `
    <div class="flex flex-col w-full pb-16 animate-fade-in">
      <!-- Breadcrumb Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pt-2">
        <div class="flex items-center gap-3">
          <button id="btn-back-to-staff-queue" class="p-2 rounded-xl border border-slate-200/80 bg-white hover:bg-[#eff4ff] text-slate-600 transition-colors">
            <span class="material-symbols-outlined text-[20px]">arrow_back</span>
          </button>
          <div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-mono font-bold text-[#0054cd] bg-[#dce9ff] px-2 py-0.5 rounded-md">${ticketId}</span>
              <span class="text-xs text-slate-400">•</span>
              <span class="text-xs font-semibold text-slate-600">${department}</span>
            </div>
            <h1 class="text-xl sm:text-2xl font-extrabold text-[#0b1c30] tracking-tight font-headline truncate max-w-xl mt-0.5" title="${title}">
              ${title}
            </h1>
          </div>
        </div>

        <!-- Status Controller -->
        <div class="flex items-center gap-2">
          <span class="text-xs font-bold text-slate-500 uppercase tracking-wider hidden sm:inline">Status:</span>
          <select id="select-ticket-status" class="bg-white border border-slate-200/90 text-xs font-bold text-[#0b1c30] rounded-xl px-3 py-2 shadow-sm focus:ring-2 focus:ring-[#0054cd] focus:outline-none cursor-pointer">
            <option value="Open" ${status === 'Open' ? 'selected' : ''}>Open</option>
            <option value="Under Review" ${status === 'Under Review' ? 'selected' : ''}>Under Review</option>
            <option value="In Progress" ${status === 'In Progress' ? 'selected' : ''}>In Progress</option>
            <option value="Resolved" ${status === 'Resolved' ? 'selected' : ''}>Resolved</option>
          </select>
        </div>
      </div>

      <!-- 3-Column Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <!-- LEFT COLUMN: Student Dossier & AI Triage (3 Cols) -->
        <div class="lg:col-span-3 flex flex-col gap-4">
          <!-- Student Dossier Card -->
          <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col gap-3">
            <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Student Dossier</span>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-[#0054cd] text-white flex items-center justify-center font-bold text-sm">
                ${student.name ? student.name[0] : 'S'}
              </div>
              <div class="flex flex-col min-w-0">
                <span class="font-bold text-sm text-[#0b1c30] truncate">${student.name}</span>
                <span class="text-[11px] text-slate-400 truncate font-mono">${student.email}</span>
              </div>
            </div>
            <div class="border-t border-slate-100 pt-2 flex flex-col gap-1 text-[11px]">
              <div class="flex justify-between"><span class="text-slate-400">Institution:</span><span class="font-semibold text-[#0b1c30]">TIET Patiala</span></div>
              <div class="flex justify-between"><span class="text-slate-400">Department:</span><span class="font-semibold text-[#0054cd]">${department}</span></div>
            </div>
          </div>

          <!-- Gemini AI Classification Intent Card -->
          <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col gap-3">
            <div class="flex items-center justify-between">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <span class="material-symbols-outlined text-[16px] text-[#0054cd]">auto_awesome</span>
                <span>AI Ingestion Triage</span>
              </span>
            </div>

            <div class="flex flex-col gap-2 text-xs">
              <div class="bg-[#eff4ff] p-3 rounded-xl flex flex-col gap-1">
                <span class="text-[10px] text-slate-400 uppercase font-semibold">Classification Intent</span>
                <span class="font-bold text-[#0b1c30]">${category}</span>
                <span class="text-[11px] text-slate-600 mt-1">${summary}</span>
              </div>

              <div class="grid grid-cols-2 gap-2 mt-1">
                <div class="p-2.5 rounded-lg border border-slate-200/70 bg-white">
                  <span class="text-[10px] text-slate-400 uppercase block">Priority</span>
                  <span class="font-bold ${priority === 'Urgent' ? 'text-[#ba1a1a]' : 'text-[#0b1c30]'}">${priority}</span>
                </div>
                <div class="p-2.5 rounded-lg border border-slate-200/70 bg-white">
                  <span class="text-[10px] text-slate-400 uppercase block">Routing Rule</span>
                  <span class="font-bold text-[#0054cd] truncate">${department}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- CENTER COLUMN: Original Email Thread & Reply Composer (6 Cols) -->
        <div class="lg:col-span-6 flex flex-col gap-4">
          <!-- Original Student Inbound Message -->
          <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 overflow-hidden">
            <div class="p-4 bg-[#eff4ff]/60 border-b border-slate-200/80 flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="material-symbols-outlined text-[#0054cd] text-[18px]">mail</span>
                <span class="font-bold text-xs text-[#0b1c30]">Original Email Correspondence</span>
              </div>
              <span class="text-[10px] font-mono text-slate-400">${new Date(email.timestamp).toLocaleString()}</span>
            </div>

            <div class="p-5 flex flex-col gap-3">
              <div class="flex flex-col gap-1 text-xs border-b border-slate-100 pb-3">
                <div class="flex"><span class="w-16 text-slate-400 font-semibold">From:</span><span class="font-medium text-[#0b1c30]">Admin</span></div>
                <div class="flex"><span class="w-16 text-slate-400 font-semibold">To:</span><span class="text-slate-600">${email.recipient}</span></div>
                <div class="flex"><span class="w-16 text-slate-400 font-semibold">Subject:</span><span class="font-bold text-[#0b1c30]">${title}</span></div>
                <div class="flex"><span class="w-16 text-slate-400 font-semibold">Msg ID:</span><span class="font-mono text-[10px] text-slate-400 truncate">${email.message_id}</span></div>
              </div>

              <div class="text-xs text-slate-800 leading-relaxed font-body whitespace-pre-line py-2 bg-slate-50/50 p-3.5 rounded-xl border border-slate-100">
                ${email.body_text || summary}
              </div>
            </div>
          </div>

          <!-- Existing Thread Notes & Sent Replies -->
          ${notes.map(n => `
            <div class="bg-amber-50/80 rounded-xl p-4 border border-amber-200 shadow-sm flex flex-col gap-1.5 text-xs">
              <div class="flex items-center justify-between text-amber-900 font-bold">
                <span class="flex items-center gap-1.5"><span class="material-symbols-outlined text-[16px]">lock</span>Internal Staff Note • ${n.staff_name || 'Staff Member'}</span>
                <span class="text-[10px] font-normal text-amber-700">${new Date(n.created_at).toLocaleString()}</span>
              </div>
              <p class="text-amber-950 font-body">${n.note}</p>
            </div>
          `).join('')}

          ${replies.map(r => `
            <div class="bg-emerald-50/80 rounded-xl p-4 border border-emerald-200 shadow-sm flex flex-col gap-1.5 text-xs">
              <div class="flex items-center justify-between text-emerald-900 font-bold">
                <span class="flex items-center gap-1.5"><span class="material-symbols-outlined text-[16px]">verified</span>Approved Reply Sent via Gmail</span>
                <span class="text-[10px] font-normal text-emerald-700">${new Date(r.sent_at).toLocaleString()}</span>
              </div>
              <p class="text-emerald-950 font-body whitespace-pre-line">${r.body}</p>
            </div>
          `).join('')}

          <!-- Active Staff Response & Note Composer -->
          <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 overflow-hidden flex flex-col">
            <!-- Composer Switcher -->
            <div class="flex items-center bg-[#eff4ff] px-4 pt-2 gap-1 border-b border-slate-200/80">
              <button id="tab-mode-email" class="composer-tab-btn px-4 py-2 rounded-t-lg text-xs font-bold bg-white text-[#0054cd] shadow-sm flex items-center gap-1.5" data-mode="email">
                <span class="material-symbols-outlined text-[18px]">reply</span>
                <span>Official Reply (Requires Staff Approval)</span>
              </button>
              <button id="tab-mode-note" class="composer-tab-btn px-4 py-2 rounded-t-lg text-xs font-semibold text-slate-600 hover:text-[#0b1c30] flex items-center gap-1.5" data-mode="note">
                <span class="material-symbols-outlined text-[18px]">edit_note</span>
                <span>Internal Staff Note</span>
              </button>
            </div>

            <!-- Empty-at-first Textarea Area -->
            <div class="p-4 flex flex-col gap-3 bg-white">
              <textarea 
                id="composer-textarea" 
                rows="6"
                class="w-full bg-[#eff4ff]/40 rounded-xl p-3.5 text-xs text-[#0b1c30] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0054cd] transition-all resize-y leading-relaxed"
                placeholder="Type your official response to ${student.name}..."
              ></textarea>

              <!-- Action Bar with Explicit Staff Approval Button -->
              <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div class="flex items-center gap-2 text-xs text-slate-500">
                  <span class="material-symbols-outlined text-[16px] text-[#009668]">lock_person</span>
                  <span>Human-in-the-loop verification required</span>
                </div>

                <div class="flex items-center gap-2">
                  <button id="btn-send-response" class="bg-[#0054cd] text-white px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-[#0040a1] transition-all flex items-center gap-2 shadow-md card-hover-lift cursor-pointer">
                    <span class="material-symbols-outlined text-[18px]">verified</span>
                    <span id="btn-send-response-text">Approve &amp; Send via Gmail</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- RIGHT COLUMN: Assignee & Audit History (3 Cols) -->
        <div class="lg:col-span-3 flex flex-col gap-4">
          <!-- Department & Staff Assignment Card -->
          <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col gap-3">
            <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Department &amp; Assignee</span>
            <div class="bg-[#eff4ff] p-3 rounded-xl flex flex-col gap-1 text-xs">
              <span class="text-[10px] text-slate-400 uppercase font-semibold">Assigned Staff</span>
              <span class="font-bold text-[#0b1c30]">${student.name || 'Campus Inquirer'} Handler</span>
              <span class="font-mono text-[11px] text-[#0054cd] truncate">${assignedEmail}</span>
            </div>
            <div class="text-[11px] text-slate-500 flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-[#10b981]"></span>
              <span>Validated Department Membership</span>
            </div>
          </div>

          <!-- Full Audit History -->
          <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 overflow-hidden flex flex-col">
            <div class="px-4 py-3 bg-[#eff4ff]/60 border-b border-slate-200/80">
              <span class="font-bold text-xs uppercase tracking-wider text-[#0b1c30] flex items-center gap-1.5">
                <span class="material-symbols-outlined text-[16px] text-[#0054cd]">history</span>
                Audit History Trail
              </span>
            </div>

            <div class="p-4 flex flex-col gap-3 text-xs max-h-96 overflow-y-auto">
              ${history.length === 0 ? `
                <span class="text-slate-400 text-[11px]">No audit entries yet.</span>
              ` : history.map(h => `
                <div class="flex items-start gap-2.5 pb-2 border-b border-slate-100 last:border-0 last:pb-0">
                  <span class="w-2 h-2 rounded-full bg-[#0054cd] mt-1.5 flex-shrink-0"></span>
                  <div class="flex flex-col">
                    <span class="font-bold text-[#0b1c30]">${h.details}</span>
                    <span class="text-[10px] text-slate-400">By ${h.actor} • ${new Date(h.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

