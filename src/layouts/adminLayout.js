// MailEd - Admin Portal Layout Shell

import { renderHeader } from '../components/header.js';
import { renderSidebar } from '../components/sidebar.js';

export function renderAdminLayout(currentUser, currentView, contentHtml, lastSyncTimeText = "Ready") {
  return `
    <div id="portal-root" class="min-h-screen bg-surface font-body text-on-surface antialiased">
      ${renderHeader(currentUser, lastSyncTimeText)}
      ${renderSidebar(currentUser, currentView)}
      <div class="pl-64 pt-16 min-h-screen">
        <main class="w-full px-8 pt-6" id="app-viewport">
          ${contentHtml}
        </main>
      </div>
    </div>
  `;
}

