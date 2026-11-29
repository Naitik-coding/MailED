// MailEd - Reusable KPI Card Component

export function renderKpiCard({ title, value, subtext, icon, badgeText = '', badgeColor = 'text-[#009668]', iconBg = 'bg-[#eff4ff]', iconColor = 'text-[#0054cd]' }) {
  return `
    <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-200/80 flex flex-col justify-between card-hover-lift">
      <div class="flex items-start justify-between">
        <div class="flex flex-col">
          <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">${title}</span>
          <span class="text-3xl font-extrabold text-[#0b1c30] mt-1 font-headline">${value}</span>
        </div>
        <div class="w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center ${iconColor}">
          <span class="material-symbols-outlined text-[22px]">${icon}</span>
        </div>
      </div>
      <div class="mt-4 flex items-center justify-between text-xs">
        <span class="${badgeColor} font-semibold flex items-center gap-1">
          ${badgeText}
        </span>
        <span class="text-slate-400 font-normal text-[11px]">${subtext}</span>
      </div>
    </div>
  `;
}

