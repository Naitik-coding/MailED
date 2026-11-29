// MailEd - Ticket Workspace View Component (3-Column Layout)

export function renderTicketWorkspaceView(ticket, onBackToQueue, onSendResponse) {
  if (!ticket) {
    return `
      <div class="flex flex-col items-center justify-center py-20 text-center">
        <span class="material-symbols-outlined text-5xl text-slate-300 mb-2">find_in_page</span>
        <h2 class="text-xl font-bold text-[#0b1c30]">No Ticket Selected</h2>
        <p class="text-xs text-slate-500 mb-4">Select a ticket from the Triage Hub or Database View to inspect case details.</p>
        <button id="btn-back-to-hub-empty" class="px-4 py-2 bg-[#0054cd] text-white text-xs font-semibold rounded-lg">Return to Triage Hub</button>
      </div>
    `;
  }

  // Normalize ticket properties
  const ticketId = ticket.ticket_number || ticket.id || "TK-0000";
  const rawId = ticket.backend_id || ticket.id;
  const title = ticket.title || ticket.subject || "No Subject";
  const department = ticket.department || "Academic";
  const category = ticket.category || ticket.aiCategory || "General Inquiry";
  const priority = ticket.priority || "Medium";
  const status = ticket.status || "Open";
  const summary = ticket.summary || "No AI summary available.";
  const assignedEmail = ticket.assigned_staff_email || "Unassigned";

  const slaSeconds = ticket.slaRemainingSeconds ?? 7200;
  const hours = Math.floor(slaSeconds / 3600);
  const mins = Math.floor((slaSeconds % 3600) / 60);
  const secs = slaSeconds % 60;
  const slaFormatted = `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const student = ticket.student || {
    name: ticket.email?.sender ? ticket.email.sender.split('<')[0].trim() : "Emily Watson",
    email: ticket.email?.sender ? (ticket.email.sender.match(/<([^>]+)>/)?.[1] || ticket.email.sender) : "emily.watson@thapar.edu",
    id: "8839201",
    major: department,
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCFPMslDy7nxw_RAv3KxbEnDMHg9ObSLG_lq9DVuCyfA7qzJkRkpOtw1oSCP8vOfIyrgI-Qe6vWrEvRNqk_CVNUQeEA0xHBix6VD7DQ9Tlsu9sKolv-_SFj-i3BO4PeUbHToGVnxvqNhbqkxIOYeCByNugfxISTZQd8ed5m26xfdomOshCAX0VUB_veMP07TPRhxag5p0Tm0KotDW2wRHYCvQhnZJydsbrEKC_P1kxIMwAmlSLRCxU5g"
  };

  // Build thread messages
  const thread = ticket.thread || [
    {
      id: "msg-orig",
      sender: student.name,
      senderEmail: student.email,
      recipient: "campusdesk@thapar.edu",
      timestamp: "Ingested via Gmail API",
      isInternal: false,
      avatar: student.avatar,
      subject: `Subject: ${title}`,
      body: ticket.email?.body_html || ticket.email?.body_text || `<p>${summary}</p>`
    }
  ];

  // Notes and Replies
  if (ticket.notes && ticket.notes.length > 0) {
    ticket.notes.forEach(n => {
      thread.push({
        id: `note-${n.id}`,
        sender: n.staff_name || "Operations Staff",
        timestamp: new Date(n.created_at).toLocaleTimeString(),
        isInternal: true,
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCEVn4CL-1JVqhCXDk5zQfJyDMKfrSkwt_78if7SyAb5IswPxylSo0V2jqx_Na4NhtSrnebloTmUDPh5Vi6jV5dDGHy4gQYL-ahkHsz4hgB_-KXi8g_kLpODq3VDnvJIejK-kWu4UhQvv2k4_2w707nDL-1LKG8UuZERvvVXekC2Ssnjm4AZoWkcrUE5WQ0aiw8JATC6l-pbRtZdlbA8wKQMM_AtfgPv0NLlRy-BFOeKT3RJ_yflnCKMQ",
        body: `<p class="italic text-slate-700">${n.note}</p>`,
        refLedger: `#NOTE-${n.id}`
      });
    });
  }

  if (ticket.replies && ticket.replies.length > 0) {
    ticket.replies.forEach(r => {
      thread.push({
        id: `reply-${r.id}`,
        sender: r.staff_name || "Aayush Jha",
        senderTitle: "Staff Dispatched Reply",
        timestamp: new Date(r.created_at).toLocaleTimeString(),
        isInternal: false,
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8A4SHkX54hXvVi6iDPRSLrlYzoBEBQTqVDypJofR9lSB6EkGZhbgeBxNW9G4jPGxO9BbrmG6CgFfraNx2QgibcebT5Qf727QNFDdhup6OiVrc6OTTXbasqVJv61eAz4chZzwlag8LeMb-MElYZVtmOlRIqc1ow-RpsTLHmj_44oav-YEmx8pKGvoUAZf9dstvA1aoRqvdp-KNk93CW3W0kZpk8V2Pa9oiAZMzajma58mNyw3RZizj0g",
        subject: r.subject,
        body: `<p>${r.body}</p>`,
        statusBadge: r.status === 'sent' ? 'Sent via Gmail' : 'Failed to deliver'
      });
    });
  }

  // Audit history
  const historyList = ticket.history || [
    { action_type: 'ingestion', actor: 'Gmail API', details: 'Email ingested into persistent database', timestamp: new Date() },
    { action_type: 'classification', actor: 'Gemini AI', details: `Classified as ${department}`, timestamp: new Date() },
    { action_type: 'assignment', actor: 'AI Auto-Dispatcher', details: ticket.assigned_staff_email ? `Assigned to ${assignedEmail}` : 'No staff assignment is recorded', timestamp: new Date() }
  ];

  return `
    <div class="flex flex-col w-full pb-12 animate-fade-in" data-active-ticket-id="${rawId}">
      <!-- Operational Breadcrumb & Workflow Control Strip -->
      <div class="flex flex-wrap items-center justify-between gap-4 py-3 border-b border-slate-200/80 mb-5">
        <div class="flex items-center gap-2 flex-wrap">
          <button id="btn-back-to-queue" class="flex items-center gap-1 text-xs font-semibold text-[#44474c] hover:text-[#0054cd] transition-colors bg-[#eff4ff] px-2.5 py-1 rounded-lg">
            <span class="material-symbols-outlined text-[16px]">arrow_back</span>
            <span>Triage Queue</span>
          </button>
          <span class="text-slate-300 text-xs">/</span>
          <span class="text-xs font-semibold bg-[#e5eeff] text-[#0040a1] px-2.5 py-0.5 rounded-full">
            ${department}
          </span>
          <span class="text-slate-300 text-xs">/</span>
          <span class="text-xs font-bold text-[#0b1c30] tracking-tight font-mono">${ticketId}</span>
        </div>

        <div class="flex items-center gap-2 flex-wrap">
          <div class="flex items-center gap-1.5 px-3 py-1 rounded-full ${status === 'Resolved' ? 'bg-[#d1fae5] text-[#065f46]' : 'bg-[#ffdad6] text-[#93000a]'} text-xs font-semibold">
            <span class="material-symbols-outlined text-[15px] ${status === 'Resolved' ? '' : 'animate-pulse'}">${status === 'Resolved' ? 'check_circle' : 'timer'}</span>
            <span class="font-mono tracking-tight" id="workspace-sla-timer">${status === 'Resolved' ? 'RESOLVED' : slaFormatted}</span>
            <span class="font-normal text-[11px]">(${priority} Priority)</span>
          </div>

          <!-- Status Dropdown Selector -->
          <div class="flex items-center gap-1.5 bg-white border border-slate-200 shadow-sm rounded-lg px-2.5 py-1">
            <span class="text-xs text-slate-500 font-medium">Status:</span>
            <select id="select-ticket-status" class="text-xs font-bold text-[#0054cd] bg-transparent focus:outline-none cursor-pointer">
              <option value="Open" ${status === 'Open' ? 'selected' : ''}>Open</option>
              <option value="In Progress" ${status === 'In Progress' ? 'selected' : ''}>In Progress</option>
              <option value="Under Review" ${status.includes('Review') ? 'selected' : ''}>Under Review</option>
              <option value="Resolved" ${status === 'Resolved' ? 'selected' : ''}>Resolved</option>
              <option value="Closed" ${status === 'Closed' ? 'selected' : ''}>Closed</option>
            </select>
          </div>
        </div>
      </div>

      <!-- 3-Column Institutional Workspace Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        <!-- LEFT COLUMN: Context & Student Dossier (3 Cols) -->
        <div class="lg:col-span-3 flex flex-col gap-4">
          <!-- Primary Ticket Header Card -->
          <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col gap-2">
            <div class="flex items-center justify-between">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Case Identifier</span>
              <span class="px-2.5 py-0.5 rounded-full ${status === 'Resolved' ? 'bg-[#d1fae5] text-[#065f46]' : 'bg-[#dae2ff] text-[#0040a1]'} text-[11px] font-semibold">
                ${status}
              </span>
            </div>
            <h2 class="text-xl font-bold text-[#0b1c30] tracking-tight font-headline">${ticketId}</h2>
            <p class="text-xs text-slate-600 font-medium">${title}</p>
            <div class="mt-1 pt-2 flex items-center justify-between text-xs bg-[#eff4ff] px-3 py-1.5 rounded-lg border border-slate-200/60">
              <span class="flex items-center gap-1 text-slate-600 text-[11px]">
                <span class="material-symbols-outlined text-[15px] text-[#0054cd]">inbox</span> Source
              </span>
              <span class="font-semibold text-[#0b1c30] text-[11px]">${ticket.email?.source || 'Gmail API'}</span>
            </div>
          </div>

          <!-- AI Executive Summary Card -->
          <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col gap-2.5">
            <div class="flex items-center justify-between pb-2 border-b border-slate-200/80">
              <div class="flex items-center gap-1.5">
                <span class="material-symbols-outlined text-[#0054cd] text-[18px]">auto_awesome</span>
                <span class="text-xs font-bold text-[#0b1c30]">Gemini AI Summary</span>
              </div>
            </div>
            <p class="text-xs text-slate-700 leading-relaxed bg-[#eff4ff]/60 p-3 rounded-lg border border-slate-200/50">
              ${summary}
            </p>
            <div class="flex items-center justify-between text-[11px] text-slate-500 pt-1">
              <span>Category: <strong class="text-slate-800">${category}</strong></span>
              <span>Priority: <strong class="text-[#ba1a1a]">${priority}</strong></span>
            </div>
          </div>

          <!-- Student Dossier Card -->
          <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col gap-4">
            <div class="flex items-center justify-between pb-2 border-b border-slate-200/80">
              <div class="flex items-center gap-1.5">
                <span class="material-symbols-outlined text-[#0054cd] text-[18px]">person</span>
                <span class="text-xs font-bold text-[#0b1c30]">Inquirer Dossier</span>
              </div>
              <span class="text-[11px] bg-[#6ffbbe] text-[#002113] px-2 py-0.5 rounded-full font-semibold">Verified</span>
            </div>

            <div class="flex items-center gap-3">
              <img src="${student.avatar}" class="w-11 h-11 rounded-full object-cover shadow-sm flex-shrink-0">
              <div class="flex flex-col min-w-0">
                <span class="font-bold text-xs text-[#0b1c30] truncate font-headline">${student.name}</span>
                <span class="text-[11px] text-slate-500 truncate">${student.email}</span>
                <span class="text-[11px] text-slate-400 font-mono">Dept: ${department}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- CENTER COLUMN: Email Thread & Response Composer (6 Cols) -->
        <div class="lg:col-span-6 flex flex-col gap-6">
          ${thread.map(msg => {
            if (msg.isInternal) {
              return `
                <div class="bg-[#fffbeb] border-l-4 border-[#f59e0b] rounded-r-xl p-4 shadow-sm flex flex-col gap-2">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <img src="${msg.avatar}" class="w-6 h-6 rounded-full object-cover">
                      <span class="font-bold text-xs text-[#92400e]">${msg.sender}</span>
                      <span class="text-[10px] bg-[#fde68a] text-[#78350f] px-2 py-0.5 rounded font-semibold uppercase">Internal Staff Note</span>
                    </div>
                    <span class="text-[11px] text-[#b45309] font-mono">${msg.timestamp}</span>
                  </div>
                  <div class="text-xs text-[#78350f] leading-relaxed pl-8">
                    ${msg.body}
                  </div>
                </div>
              `;
            }

            return `
              <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 overflow-hidden">
                <div class="p-4 bg-[#eff4ff]/60 border-b border-slate-200/80 flex items-center justify-between">
                  <div class="flex items-center gap-3">
                    <img src="${msg.avatar}" class="w-9 h-9 rounded-full object-cover shadow-sm">
                    <div class="flex flex-col">
                      <div class="flex items-center gap-2">
                        <span class="font-bold text-xs text-[#0b1c30]">${msg.sender}</span>
                        ${msg.senderEmail ? `<span class="font-mono text-[11px] text-slate-400">&lt;${msg.senderEmail}&gt;</span>` : ''}
                      </div>
                      ${msg.recipient ? `<span class="text-[11px] text-slate-500">To: <span class="font-mono">${msg.recipient}</span></span>` : ''}
                    </div>
                  </div>
                  <div class="flex items-center gap-1.5 text-slate-400 text-xs">
                    <span class="material-symbols-outlined text-[16px]">mail</span>
                    <span>${msg.timestamp}</span>
                  </div>
                </div>

                <div class="p-4 flex flex-col gap-3">
                  ${msg.subject ? `<h3 class="text-sm font-bold text-[#0b1c30] font-headline">${msg.subject}</h3>` : ''}
                  <div class="text-xs text-slate-700 space-y-2 leading-relaxed">
                    ${msg.body}
                  </div>
                  ${msg.statusBadge ? `
                    <div class="mt-2 pt-2 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold ${msg.statusBadge.includes('Sent') ? 'text-[#009668]' : 'text-[#ba1a1a]'}">
                      <span class="material-symbols-outlined text-[16px]">${msg.statusBadge.includes('Sent') ? 'done_all' : 'error'}</span>
                      <span>${msg.statusBadge}</span>
                    </div>
                  ` : ''}
                </div>
              </div>
            `;
          }).join('')}

          <!-- Active Response & Resolution Composer -->
          <div class="bg-white rounded-xl shadow-sm border border-slate-200/80 overflow-hidden flex flex-col">
            <!-- Composer Mode Switcher -->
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

            <!-- Textarea Area -->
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
                  <button id="btn-send-response" class="bg-[#0054cd] text-white px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-[#0040a1] transition-all flex items-center gap-2 shadow-md card-hover-lift">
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
            
            <div class="flex flex-col gap-2.5 text-xs">
              <div class="bg-[#eff4ff] p-3 rounded-xl flex flex-col gap-1">
                <span class="text-[11px] text-slate-500">Target Department</span>
                <span class="font-bold text-[#0054cd] text-sm">${department}</span>
              </div>

              <div class="bg-[#eff4ff] p-3 rounded-xl flex flex-col gap-1">
                <span class="text-[11px] text-slate-500">Assigned Staff Lead</span>
                <span class="font-bold text-[#0b1c30] text-xs">${assignedEmail}</span>
                <span class="text-[10px] text-[#009668] font-semibold flex items-center gap-1 mt-0.5">
                  <span class="material-symbols-outlined text-[14px]">check_circle</span> Department Validated
                </span>
              </div>
            </div>
          </div>

          <!-- Complete Audit Trail Ledger -->
          <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col gap-3">
            <div class="flex items-center justify-between pb-2 border-b border-slate-200/80">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Audit History Ledger</span>
              <span class="material-symbols-outlined text-slate-400 text-[18px]">history</span>
            </div>

            <div class="flex flex-col gap-3">
              ${historyList.map(h => `
                <div class="flex items-start gap-2.5 text-xs">
                  <div class="w-5 h-5 rounded-full bg-[#eff4ff] text-[#0054cd] flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                    <span class="material-symbols-outlined text-[13px]">
                      ${h.action_type === 'ingestion' ? 'inbox' : h.action_type === 'classification' ? 'auto_awesome' : h.action_type === 'assignment' ? 'badge' : h.action_type === 'reply_sent' ? 'send' : 'history'}
                    </span>
                  </div>
                  <div class="flex flex-col min-w-0">
                    <div class="flex items-center gap-1.5">
                      <span class="font-bold text-[#0b1c30] text-[11px]">${h.actor}</span>
                      <span class="text-[10px] text-slate-400 uppercase">${h.action_type}</span>
                    </div>
                    <p class="text-[11px] text-slate-600 leading-snug mt-0.5">${h.details}</p>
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
