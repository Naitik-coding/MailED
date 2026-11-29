// MailEd - Institutional Portal & Product Showcase View Component

export function renderInstitutionalPortalView(simState, onStepSimulate) {
  return `
    <div class="flex flex-col w-full pb-16 animate-fade-in">
      <!-- Hero Section -->
      <section class="relative w-full pb-10 pt-4">
        <!-- Background Ambient Glows -->
        <div class="absolute -top-12 left-1/4 w-96 h-96 bg-[#dae2ff]/50 rounded-full blur-3xl pointer-events-none -z-10"></div>
        <div class="absolute top-20 right-10 w-80 h-80 bg-[#dce9ff]/60 rounded-full blur-2xl pointer-events-none -z-10"></div>

        <div class="max-w-7xl mx-auto flex flex-col gap-8">
          <!-- Institutional Trust Pill -->
          <div class="inline-flex items-center gap-2 self-start bg-white px-4 py-1.5 rounded-full shadow-sm border border-slate-200/80">
            <span class="w-2 h-2 rounded-full bg-[#0054cd] animate-ping"></span>
            <span class="text-xs font-bold text-[#0054cd] uppercase tracking-wider">Higher-Ed Autonomous Ingestion v4.2</span>
            <span class="text-slate-300">/</span>
            <span class="text-xs font-medium text-slate-600">Enterprise Campus Cloud</span>
          </div>

          <!-- Headline + Narrative -->
          <div class="flex flex-col gap-4 max-w-4xl">
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0b1c30] tracking-tight leading-tight font-headline">
              Convert Unstructured Campus Emails into Intelligent, <span class="text-[#0054cd] underline decoration-[#dae2ff] decoration-4 underline-offset-4">SLA-Enforced</span> Support Tickets
            </h1>
            <p class="text-base text-slate-600 max-w-3xl">
              MailEd unifies email streams across admissions, financial aid, registrar, lost &amp; found, hostel, and academic departments into structured workflows with automated AI triage and verified staff dispatch.
            </p>
          </div>

          <!-- Metrics Bento Strip -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div class="bg-white p-4 rounded-xl shadow-sm border border-slate-200/80 flex flex-col gap-1 card-hover-lift">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-semibold uppercase text-slate-400">Triage Volume</span>
                <span class="material-symbols-outlined text-[#0054cd] text-[20px]">mark_email_read</span>
              </div>
              <span class="text-2xl lg:text-3xl font-extrabold text-[#0b1c30] font-headline">4.8M+</span>
              <span class="text-xs text-slate-500">Student Inquiries Processed</span>
            </div>

            <div class="bg-white p-4 rounded-xl shadow-sm border border-slate-200/80 flex flex-col gap-1 card-hover-lift">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-semibold uppercase text-slate-400">Classification</span>
                <span class="material-symbols-outlined text-[#316ee9] text-[20px]">psychology</span>
              </div>
              <span class="text-2xl lg:text-3xl font-extrabold text-[#0b1c30] font-headline">84%</span>
              <span class="text-xs text-slate-500">First-Contact Resolution via AI</span>
            </div>

            <div class="bg-white p-4 rounded-xl shadow-sm border border-slate-200/80 flex flex-col gap-1 card-hover-lift">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-semibold uppercase text-slate-400">Compliance</span>
                <span class="material-symbols-outlined text-[#009668] text-[20px]">verified_user</span>
              </div>
              <span class="text-2xl lg:text-3xl font-extrabold text-[#0b1c30] font-headline">100%</span>
              <span class="text-xs text-slate-500">FERPA & SOC2 Type II Isolation</span>
            </div>

            <div class="bg-white p-4 rounded-xl shadow-sm border border-slate-200/80 flex flex-col gap-1 card-hover-lift">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-semibold uppercase text-slate-400">Scale</span>
                <span class="material-symbols-outlined text-[#0040a1] text-[20px]">account_balance</span>
              </div>
              <span class="text-2xl lg:text-3xl font-extrabold text-[#0b1c30] font-headline">38</span>
              <span class="text-xs text-slate-500">Campus Institutions Online</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Live AI Ingestion Engine Pipeline Simulator Showcase -->
      <section class="w-full py-8 bg-[#eff4ff] rounded-2xl mb-8 border border-slate-200/80">
        <div class="max-w-7xl mx-auto px-6 flex flex-col gap-6">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div class="flex items-center gap-1.5 text-[#0054cd] text-xs uppercase tracking-wider font-bold">
                <span class="material-symbols-outlined text-[16px]">bolt</span>
                <span>Real-Time Ingestion Architecture</span>
              </div>
              <h2 class="text-2xl font-bold text-[#0b1c30] tracking-tight mt-1 font-headline">
                From Chaotic Inbox to Fully Dispatched Case in 120ms
              </h2>
            </div>

            <button id="btn-run-pipeline-sim" class="flex items-center gap-2 bg-[#0054cd] text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-md hover:bg-[#0040a1] transition-all card-hover-lift">
              <span class="material-symbols-outlined text-[18px]">play_arrow</span>
              <span>Run Interactive Simulation (Step ${simState.activeStep + 1}/4)</span>
            </button>
          </div>

          <!-- Pipeline Stage Visualizer -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <!-- Stage 1 -->
            <div class="p-4 rounded-xl border transition-all ${simState.activeStep === 0 ? 'bg-white border-[#0054cd] shadow-md ring-2 ring-[#0054cd]/20' : 'bg-white/60 border-slate-200'}">
              <div class="flex items-center justify-between mb-3">
                <span class="text-[11px] font-bold text-[#0054cd] uppercase">Stage 01 • Ingress</span>
                <span class="material-symbols-outlined text-slate-400 text-[18px]">inbox</span>
              </div>
              <h3 class="font-bold text-sm text-[#0b1c30] font-headline mb-1">Unstructured Student Email</h3>
              <p class="text-xs text-slate-500 mb-3">IMAP socket listens for inbound inquiries to academic alias.</p>
              <div class="bg-[#eff4ff] p-2.5 rounded-lg text-[11px] font-mono text-slate-700">
                <span class="text-[#0054cd]">INBOUND:</span> emily.watson@apex.edu<br>
                <span class="text-slate-400">Subject:</span> Grade Dispute CHEM210
              </div>
            </div>

            <!-- Stage 2 -->
            <div class="p-4 rounded-xl border transition-all ${simState.activeStep === 1 ? 'bg-white border-[#0054cd] shadow-md ring-2 ring-[#0054cd]/20' : 'bg-white/60 border-slate-200'}">
              <div class="flex items-center justify-between mb-3">
                <span class="text-[11px] font-bold text-[#0054cd] uppercase">Stage 02 • NLP & Intent</span>
                <span class="material-symbols-outlined text-slate-400 text-[18px]">psychology</span>
              </div>
              <h3 class="font-bold text-sm text-[#0b1c30] font-headline mb-1">Semantic Intent Classifier</h3>
              <p class="text-xs text-slate-500 mb-3">Extracts course code, professor, question #, and urgency score.</p>
              <div class="bg-[#eff4ff] p-2.5 rounded-lg text-[11px] font-mono text-[#009668]">
                INTENT: Academic Appeal<br>
                ROUTE: Academic Department
              </div>
            </div>

            <!-- Stage 3 -->
            <div class="p-4 rounded-xl border transition-all ${simState.activeStep === 2 ? 'bg-white border-[#0054cd] shadow-md ring-2 ring-[#0054cd]/20' : 'bg-white/60 border-slate-200'}">
              <div class="flex items-center justify-between mb-3">
                <span class="text-[11px] font-bold text-[#0054cd] uppercase">Stage 03 • Privacy</span>
                <span class="material-symbols-outlined text-slate-400 text-[18px]">lock</span>
              </div>
              <h3 class="font-bold text-sm text-[#0b1c30] font-headline mb-1">FERPA & Risk Gatekeeper</h3>
              <p class="text-xs text-slate-500 mb-3">Masks sensitive student IDs and verifies prerequisite impact.</p>
              <div class="bg-[#eff4ff] p-2.5 rounded-lg text-[11px] font-mono text-[#93000a]">
                FERPA CHECK: PASSED<br>
                SIS ID: #8839201 Verified
              </div>
            </div>

            <!-- Stage 4 -->
            <div class="p-4 rounded-xl border transition-all ${simState.activeStep === 3 ? 'bg-white border-[#0054cd] shadow-md ring-2 ring-[#0054cd]/20' : 'bg-white/60 border-slate-200'}">
              <div class="flex items-center justify-between mb-3">
                <span class="text-[11px] font-bold text-[#0054cd] uppercase">Stage 04 • Dispatch</span>
                <span class="material-symbols-outlined text-slate-400 text-[18px]">send</span>
              </div>
              <h3 class="font-bold text-sm text-[#0b1c30] font-headline mb-1">Auto-Dispatch Node</h3>
              <p class="text-xs text-slate-500 mb-2">Queues ticket into Node 04: Chemistry with 2h P2 SLA timer.</p>
              <div class="bg-[#eff4ff] p-2.5 rounded-lg text-[11px] font-mono text-[#0054cd] mb-2">
                NODE: #CHEM-DISPUTES<br>
                SLA TIMER: 02:00:00 Active
              </div>
              <button id="btn-jump-dispatched-ticket" class="w-full text-center py-1.5 px-2 rounded-lg bg-[#0054cd] text-white text-[11px] font-bold hover:bg-[#0040a1] transition-all flex items-center justify-center gap-1 shadow-sm">
                <span>Inspect Ticket #TK-8941</span>
                <span class="material-symbols-outlined text-[13px]">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}
