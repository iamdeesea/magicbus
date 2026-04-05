/* ============================================================
   Magic Bus OpenClaw — Enhanced Features Engine
   ============================================================ */

// ── Preferences (persist to localStorage) ────────────────────
function loadPrefs() {
  try { return JSON.parse(localStorage.getItem('mb-prefs')) || defaultPrefs(); }
  catch { return defaultPrefs(); }
}
function defaultPrefs() {
  return { darkMode: false, sidebarCollapsed: false };
}
function savePrefs() {
  try { localStorage.setItem('mb-prefs', JSON.stringify(prefs)); } catch {}
}
const prefs = loadPrefs();

// ── Capture original renderers ───────────────────────────────
const _renderDashboard = renderDashboard;
const _renderPeople = renderPeople;
const _renderMailDetail = renderMailDetail;
const _renderWorkspace = renderWorkspace;

// ── Override: Dashboard ──────────────────────────────────────
renderDashboard = function () {
  _renderDashboard();
  injectWelcomeBanner();
  injectAIInsights();
  animateCounters();
};

// ── Override: People ─────────────────────────────────────────
renderPeople = function () {
  _renderPeople();
  document.querySelectorAll('.person-card').forEach(card => {
    card.addEventListener('click', function (e) {
      if (e.target.closest('button')) return;
      openPersonDetail(this.querySelector('h4').textContent);
    });
  });
};

// ── Override: Mail Detail ────────────────────────────────────
renderMailDetail = function (mail) {
  _renderMailDetail(mail);
  if (mail) injectQuickReply(mail);
};

// ── Override: Workspace ──────────────────────────────────────
renderWorkspace = function () {
  _renderWorkspace();
  enhanceWorkspaceCards();
};

// ╔════════════════════════════════════════════════════════════╗
// ║  WELCOME BANNER                                           ║
// ╚════════════════════════════════════════════════════════════╝
function injectWelcomeBanner() {
  const dash = document.getElementById('page-dashboard');
  if (!dash || dash.querySelector('.welcome-banner')) return;
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';
  const dateStr = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
  const el = document.createElement('div');
  el.className = 'welcome-banner';
  el.innerHTML = `
    <div>
      <h2>${greeting}, Matthew &#x1F44B;</h2>
      <p>You have ${state.mails.filter(m => !m.read).length} unread emails and ${state.tasks.filter(t => t.status === 'todo').length} pending tasks today.</p>
    </div>
    <div class="welcome-date"><i class="fas fa-calendar-day" style="margin-right:6px"></i>${dateStr}</div>`;
  dash.insertBefore(el, dash.firstChild);
}

// ╔════════════════════════════════════════════════════════════╗
// ║  AI INSIGHTS PANEL                                        ║
// ╚════════════════════════════════════════════════════════════╝
function injectAIInsights() {
  const dash = document.getElementById('page-dashboard');
  if (!dash || dash.querySelector('.ai-insight-card')) return;
  const urgentMails = state.mails.filter(m => m.tags.includes('urgent')).length;
  const boardMails = state.mails.filter(m => m.tags.includes('board')).length;
  const pendingTasks = state.tasks.filter(t => t.status === 'todo' || t.status === 'in-progress').length;
  const highPri = state.tasks.filter(t => t.priority === 'high' && t.status !== 'done').length;
  const card = document.createElement('div');
  card.className = 'ai-insight-card';
  card.innerHTML = `
    <div class="ai-insight-header">
      <i class="fas fa-brain"></i>
      <h3>OpenClaw AI Insights</h3>
      <div class="pulse-dot"></div>
      <span style="margin-left:auto;font-size:10px;color:var(--gray-400)">Updated just now</span>
    </div>
    <div class="ai-insight-grid">
      <div class="ai-insight-item"><i class="fas fa-exclamation-circle"></i> <strong>${urgentMails} urgent emails</strong> require immediate attention. ${boardMails} board-related emails are pending review.</div>
      <div class="ai-insight-item"><i class="fas fa-tasks"></i> <strong>${highPri} high-priority tasks</strong> are active. ${pendingTasks} total tasks need attention across all boards.</div>
      <div class="ai-insight-item"><i class="fas fa-chart-line"></i> Communication volume is <strong>up 14%</strong> this month. Most active department: <strong>Field Operations</strong>.</div>
      <div class="ai-insight-item"><i class="fas fa-lightbulb"></i> <strong>Suggestion:</strong> 3 emails from donors haven&rsquo;t received a reply in 48 h. Consider prioritizing donor communication.</div>
    </div>`;
  const statsGrid = dash.querySelector('.stats-grid');
  if (statsGrid) statsGrid.after(card);
}

// ╔════════════════════════════════════════════════════════════╗
// ║  ANIMATED COUNTERS                                        ║
// ╚════════════════════════════════════════════════════════════╝
function animateCounters() {
  document.querySelectorAll('#page-dashboard .stat-card h3').forEach(el => {
    const target = parseInt(el.textContent, 10);
    if (isNaN(target) || target === 0) return;
    el.textContent = '0';
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 30));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = current;
    }, 28);
  });
}

// ╔════════════════════════════════════════════════════════════╗
// ║  COMMAND PALETTE                                          ║
// ╚════════════════════════════════════════════════════════════╝
const COMMANDS = [
  { icon: 'fa-th-large',      label: 'Go to Dashboard',     hint: '1',      action: () => navigateTo('dashboard') },
  { icon: 'fa-envelope',      label: 'Go to Mail Centre',   hint: '2',      action: () => navigateTo('mails') },
  { icon: 'fa-comments',      label: 'Go to Messages',      hint: '3',      action: () => navigateTo('messages') },
  { icon: 'fa-chart-area',    label: 'Go to Analytics',     hint: '4',      action: () => navigateTo('analytics') },
  { icon: 'fa-users',         label: 'Go to People',        hint: '5',      action: () => navigateTo('people') },
  { icon: 'fa-columns',       label: 'Go to Task Board',    hint: '6',      action: () => navigateTo('workspace') },
  { icon: 'fa-cog',           label: 'Go to Settings',      hint: '',       action: () => navigateTo('settings') },
  { icon: 'fa-pen-to-square', label: 'Compose New Email',   hint: 'C',      action: () => openCompose() },
  { icon: 'fa-moon',          label: 'Toggle Dark Mode',    hint: 'D',      action: () => toggleDarkMode() },
  { icon: 'fa-compress',      label: 'Toggle Sidebar',      hint: '[',      action: () => toggleSidebar() },
  { icon: 'fa-download',      label: 'Export All Data (JSON)', hint: '',    action: () => exportData() },
  { icon: 'fa-file-csv',      label: 'Export People (CSV)', hint: '',       action: () => exportPeopleCSV() },
  { icon: 'fa-keyboard',      label: 'Keyboard Shortcuts',  hint: '?',      action: () => showShortcutsModal() },
  { icon: 'fa-bell',          label: 'Open Notifications',  hint: 'N',      action: () => openNotifications() },
  { icon: 'fa-robot',         label: 'AI Re-analyze All',   hint: '',       action: () => { showToast('AI re-analyzing all communications...'); setTimeout(() => showToast('Analysis complete! 3 new insights found.', 'success'), 2000); } },
];

function openCommandPalette() {
  const o = document.getElementById('cmd-overlay');
  if (!o) return;
  o.classList.add('show');
  const inp = document.getElementById('cmd-input');
  if (inp) { inp.value = ''; inp.focus(); }
  renderCommandResults('');
}
function closeCommandPalette() {
  const o = document.getElementById('cmd-overlay');
  if (o) o.classList.remove('show');
}

function renderCommandResults(query) {
  const container = document.getElementById('cmd-results');
  if (!container) return;
  const q = query.toLowerCase();
  const matched = COMMANDS.filter(c => !q || c.label.toLowerCase().includes(q));
  const matchedPeople = q.length >= 2
    ? ALL_PEOPLE.filter(p => p.name.toLowerCase().includes(q) || p.role.toLowerCase().includes(q)).slice(0, 5) : [];
  const matchedMails = q.length >= 3
    ? state.mails.filter(m => m.subject.toLowerCase().includes(q) || m.sender.name.toLowerCase().includes(q)).slice(0, 5) : [];

  let html = '';
  if (matched.length) {
    html += '<div class="cmd-section-label">Commands</div>';
    html += matched.slice(0, 8).map((c, i) => `
      <div class="cmd-item${i === 0 ? ' active' : ''}" onclick="executeCommand(${COMMANDS.indexOf(c)})">
        <i class="fas ${c.icon}"></i>
        <span class="cmd-label">${hlMatch(c.label, q)}</span>
        ${c.hint ? '<span class="kbd">' + c.hint + '</span>' : ''}
      </div>`).join('');
  }
  if (matchedPeople.length) {
    html += '<div class="cmd-section-label">People</div>';
    html += matchedPeople.map(p => `
      <div class="cmd-item" onclick="closeCommandPalette();navigateTo('people');setTimeout(()=>{const i=document.querySelector('#page-people input');if(i){i.value='${p.name.split("'").join("")}';filterPeople(i.value)}},100)">
        <div style="width:24px;height:24px;border-radius:50%;background:${getAvatarColor(p.name)};display:flex;align-items:center;justify-content:center;color:#fff;font-size:9px;font-weight:700">${getInitials(p.name)}</div>
        <span class="cmd-label">${hlMatch(p.name, q)}</span>
        <span class="cmd-hint">${p.role}</span>
      </div>`).join('');
  }
  if (matchedMails.length) {
    html += '<div class="cmd-section-label">Emails</div>';
    html += matchedMails.map(m => `
      <div class="cmd-item" onclick="closeCommandPalette();navigateTo('mails');selectMail(${m.id})">
        <i class="fas fa-envelope" style="color:var(--orange-500)"></i>
        <span class="cmd-label">${hlMatch(m.subject, q)}</span>
        <span class="cmd-hint">${m.sender.name.split(' ')[0]}</span>
      </div>`).join('');
  }
  if (!html) {
    html = '<div style="padding:24px;text-align:center;color:var(--gray-400);font-size:13px"><i class="fas fa-search" style="font-size:24px;margin-bottom:8px;display:block"></i>No results found</div>';
  }
  container.innerHTML = html;
}

function hlMatch(text, q) {
  if (!q) return text;
  const i = text.toLowerCase().indexOf(q);
  if (i === -1) return text;
  return text.slice(0, i) + '<strong style="color:var(--orange-500)">' + text.slice(i, i + q.length) + '</strong>' + text.slice(i + q.length);
}

function executeCommand(idx) {
  closeCommandPalette();
  COMMANDS[idx].action();
}

// ╔════════════════════════════════════════════════════════════╗
// ║  NOTIFICATION DRAWER                                      ║
// ╚════════════════════════════════════════════════════════════╝
const notifications = [
  { icon: 'fa-envelope',            iconBg: '#DBEAFE', iconColor: '#3B82F6', text: '<strong>Priya Menon</strong> sent you the Q4 Impact Report',                  time: '5 min ago',  unread: true,  type: 'mail' },
  { icon: 'fa-comment',             iconBg: '#D1FAE5', iconColor: '#059669', text: '<strong>Deepak Joshi</strong> mentioned you in <strong>#programmes</strong>', time: '12 min ago', unread: true,  type: 'message' },
  { icon: 'fa-tasks',               iconBg: '#EDE9FE', iconColor: '#7C3AED', text: '<strong>Board Meeting Deck</strong> task moved to Review',                   time: '25 min ago', unread: true,  type: 'task' },
  { icon: 'fa-exclamation-triangle', iconBg: '#FEE2E2', iconColor: '#DC2626', text: '<strong>Urgent:</strong> Field visit report overdue by 2 days',              time: '1 hour ago', unread: true,  type: 'alert' },
  { icon: 'fa-user-plus',           iconBg: '#D1FAE5', iconColor: '#059669', text: '<strong>Kavita Reddy</strong> added 3 new team members',                     time: '2 hours ago', unread: false, type: 'system' },
  { icon: 'fa-robot',               iconBg: '#FEF3C7', iconColor: '#d7ae09', text: 'AI detected <strong>3 action items</strong> in recent board email',          time: '3 hours ago', unread: false, type: 'ai' },
  { icon: 'fa-chart-line',          iconBg: '#DBEAFE', iconColor: '#3B82F6', text: 'Weekly analytics report is ready for review',                                time: '5 hours ago', unread: false, type: 'system' },
  { icon: 'fa-file-alt',            iconBg: '#FEF3C7', iconColor: '#d7ae09', text: '<strong>Meghna Rao</strong> shared Annual Report Draft',                     time: '6 hours ago', unread: false, type: 'mail' },
  { icon: 'fa-check-circle',        iconBg: '#D1FAE5', iconColor: '#059669', text: '<strong>Child Protection Training</strong> task completed',                  time: 'Yesterday',  unread: false, type: 'task' },
  { icon: 'fa-star',                iconBg: '#FEF3C7', iconColor: '#d7ae09', text: '<strong>Vikram Singh</strong> starred your Finance Report email',             time: 'Yesterday',  unread: false, type: 'mail' },
];

let notifFilter = 'all';

function openNotifications() {
  document.getElementById('notif-overlay').classList.add('show');
  document.getElementById('notif-drawer').classList.add('show');
  renderNotifications();
}
function closeNotifications() {
  document.getElementById('notif-overlay').classList.remove('show');
  document.getElementById('notif-drawer').classList.remove('show');
}

function renderNotifications() {
  const list = document.getElementById('notif-list');
  if (!list) return;
  let items = notifications;
  if (notifFilter === 'unread') items = items.filter(n => n.unread);
  else if (notifFilter !== 'all') items = items.filter(n => n.type === notifFilter);
  list.innerHTML = items.map(n => `
    <div class="notif-item ${n.unread ? 'unread' : ''}">
      <div class="notif-icon" style="background:${n.iconBg};color:${n.iconColor}"><i class="fas ${n.icon}"></i></div>
      <div>
        <div class="notif-text">${n.text}</div>
        <div class="notif-time">${n.time}</div>
      </div>
    </div>`).join('');
  const badge = document.querySelector('.notif-drawer-header .notif-count');
  if (badge) badge.textContent = notifications.filter(n => n.unread).length;
}

function setNotifFilter(f) {
  notifFilter = f;
  document.querySelectorAll('.notif-drawer-tab').forEach(t => t.classList.toggle('active', t.dataset.filter === f));
  renderNotifications();
}

function markAllNotifRead() {
  notifications.forEach(n => n.unread = false);
  renderNotifications();
  showToast('All notifications marked as read', 'success');
}

// ╔════════════════════════════════════════════════════════════╗
// ║  DARK MODE                                                ║
// ╚════════════════════════════════════════════════════════════╝
function toggleDarkMode() {
  document.body.classList.toggle('dark');
  prefs.darkMode = document.body.classList.contains('dark');
  savePrefs();
  showToast(prefs.darkMode ? 'Dark mode enabled' : 'Light mode enabled', 'success');
}

// ╔════════════════════════════════════════════════════════════╗
// ║  SIDEBAR COLLAPSE                                         ║
// ╚════════════════════════════════════════════════════════════╝
function toggleSidebar() {
  document.querySelector('.sidebar').classList.toggle('collapsed');
  prefs.sidebarCollapsed = document.querySelector('.sidebar').classList.contains('collapsed');
  savePrefs();
}

// ╔════════════════════════════════════════════════════════════╗
// ║  PERSON DETAIL MODAL                                      ║
// ╚════════════════════════════════════════════════════════════╝
const DEPT_COLORS = {
  'Leadership':          { bg: '#FEF3C7', text: '#d7ae09' },
  'Board of Directors':  { bg: '#EDE9FE', text: '#7C3AED' },
  'Programmes':          { bg: '#D1FAE5', text: '#059669' },
  'Human Resources':     { bg: '#FEE2E2', text: '#DC2626' },
  'Finance':             { bg: '#DBEAFE', text: '#2563EB' },
  'Partnerships & CSR':  { bg: '#FCE7F3', text: '#DB2777' },
  'Technology':          { bg: '#CFFAFE', text: '#0891B2' },
  'Monitoring & Evaluation': { bg: '#FEF9C3', text: '#CA8A04' },
  'Communications':      { bg: '#E0E7FF', text: '#4338CA' },
  'Field Operations':    { bg: '#D1FAE5', text: '#047857' },
  'Training & Capacity': { bg: '#FECACA', text: '#B91C1C' },
  'Fundraising':         { bg: '#FBCFE8', text: '#BE185D' },
  'Legal':               { bg: '#E5E7EB', text: '#374151' },
  'Administration':      { bg: '#FED7AA', text: '#C2410C' },
};

function openPersonDetail(name) {
  const person = ALL_PEOPLE.find(p => p.name === name);
  if (!person) return;
  const overlay = document.getElementById('person-modal-overlay');
  if (!overlay) return;

  const dc = DEPT_COLORS[person.dept] || { bg: '#FEF3C7', text: '#d7ae09' };
  const mailCount = state.mails.filter(m => m.sender.name === person.name).length;
  const msgCount  = state.messages.filter(m => m.sender.name === person.name).length;
  const taskCount = state.tasks.filter(t => t.assignee === person.name).length;
  const posCount  = state.mails.filter(m => m.sender.name === person.name && m.sentiment === 'positive').length;
  const recentAct = state.activities.filter(a => a.person === person.name).slice(0, 3);

  overlay.querySelector('.person-modal-avatar').style.background = getAvatarColor(person.name);
  overlay.querySelector('.person-modal-avatar').textContent = getInitials(person.name);
  overlay.querySelector('.person-modal-body').innerHTML = `
    <h3>${person.name}</h3>
    <div class="person-modal-role">${person.role}</div>
    <div class="person-modal-dept" style="background:${dc.bg};color:${dc.text}">${person.dept}</div>
    <div class="person-modal-email"><i class="fas fa-envelope"></i> ${person.email}</div>
    <div class="person-modal-stats-grid">
      <div class="person-modal-stat"><div class="val">${mailCount}</div><div class="lbl">Emails</div></div>
      <div class="person-modal-stat"><div class="val">${msgCount}</div><div class="lbl">Messages</div></div>
      <div class="person-modal-stat"><div class="val">${taskCount}</div><div class="lbl">Tasks</div></div>
      <div class="person-modal-stat"><div class="val">${posCount}</div><div class="lbl">Positive</div></div>
    </div>
    ${recentAct.length ? `
    <div class="person-modal-activity">
      <h4><i class="fas fa-stream" style="margin-right:4px;color:var(--orange-500)"></i> Recent Activity</h4>
      ${recentAct.map(a => `
        <div class="activity-item" style="padding:8px 0;border-bottom:1px solid var(--yellow-50)">
          <div class="activity-dot" style="background:${a.color}"></div>
          <div><div class="activity-text" style="font-size:12px">${a.action}</div><div class="activity-time" style="font-size:10px">${ago(a.date)}</div></div>
        </div>`).join('')}
    </div>` : '<div style="font-size:12px;color:var(--gray-400);margin-top:8px">No recent activity recorded</div>'}`;

  overlay.classList.add('show');
}

function closePersonDetail() {
  const o = document.getElementById('person-modal-overlay');
  if (o) o.classList.remove('show');
}

// ╔════════════════════════════════════════════════════════════╗
// ║  QUICK REPLY                                              ║
// ╚════════════════════════════════════════════════════════════╝
function injectQuickReply(mail) {
  const pane = document.getElementById('mail-detail-pane');
  if (!pane) return;
  const detail = pane.querySelector('.mail-detail');
  if (!detail || detail.querySelector('.quick-reply')) return;
  const qr = document.createElement('div');
  qr.className = 'quick-reply';
  qr.innerHTML = `
    <textarea placeholder="Write a quick reply to ${mail.sender.name}..." id="quick-reply-text"></textarea>
    <div class="quick-reply-actions">
      <button class="btn btn-ghost btn-sm"><i class="fas fa-paperclip"></i></button>
      <button class="btn btn-ghost btn-sm" onclick="aiDraftReply(${mail.id})"><i class="fas fa-robot"></i> AI Draft</button>
      <button class="btn btn-primary btn-sm" onclick="sendQuickReply(${mail.id})"><i class="fas fa-paper-plane"></i> Send</button>
    </div>`;
  detail.appendChild(qr);
}

function aiDraftReply(mailId) {
  const mail = state.mails.find(m => m.id === mailId);
  if (!mail) return;
  showToast('AI drafting reply...');
  setTimeout(() => {
    const ta = document.getElementById('quick-reply-text');
    if (ta) {
      ta.value = 'Thank you for sharing this update, ' + mail.sender.name.split(' ')[0] +
        '. I\'ve reviewed the key points and will provide detailed feedback by end of day.' +
        ' Let\'s schedule a brief call to discuss next steps if needed.';
    }
    showToast('AI draft ready', 'success');
  }, 1200);
}

function sendQuickReply(mailId) {
  const mail = state.mails.find(m => m.id === mailId);
  const ta = document.getElementById('quick-reply-text');
  if (ta && ta.value.trim()) {
    ta.value = '';
    showToast('Reply sent to ' + (mail ? mail.sender.name : 'recipient') + '!', 'success');
  } else {
    showToast('Please type a message first', '');
  }
}

// ╔════════════════════════════════════════════════════════════╗
// ║  ENHANCED WORKSPACE CARDS                                 ║
// ╚════════════════════════════════════════════════════════════╝
const WS_LABEL_COLORS = ['#dc2126', '#3B82F6', '#10B981', '#fdcd0a', '#8B5CF6', '#EC4899'];

function enhanceWorkspaceCards() {
  document.querySelectorAll('.ws-card').forEach((card, i) => {
    if (card.querySelector('.ws-card-labels')) return;
    const labels = document.createElement('div');
    labels.className = 'ws-card-labels';
    for (let j = 0, n = 1 + (i % 3); j < n; j++) {
      const dot = document.createElement('div');
      dot.className = 'ws-label';
      dot.style.background = WS_LABEL_COLORS[(i + j) % WS_LABEL_COLORS.length];
      labels.appendChild(dot);
    }
    card.insertBefore(labels, card.firstChild);

    const footer = document.createElement('div');
    footer.className = 'ws-card-footer';
    const due = new Date();
    due.setDate(due.getDate() + 1 + (i % 14));
    footer.innerHTML = `
      <span><i class="fas fa-calendar"></i> ${due.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
      <span><i class="fas fa-comment"></i> ${i % 7}</span>
      <span><i class="fas fa-paperclip"></i> ${i % 4}</span>`;
    card.appendChild(footer);
  });
}

// ╔════════════════════════════════════════════════════════════╗
// ║  DATA EXPORT                                              ║
// ╚════════════════════════════════════════════════════════════╝
function exportData() {
  const data = {
    exportDate: new Date().toISOString(),
    organization: 'Magic Bus India Foundation',
    mails: state.mails.map(m => ({
      subject: m.subject, sender: m.sender.name, dept: m.sender.dept,
      date: m.date.toISOString(), read: m.read, starred: m.starred,
      tags: m.tags, sentiment: m.sentiment, priority: m.priority
    })),
    messages: state.messages.map(m => ({
      sender: m.sender.name, text: m.text, channel: m.channel,
      date: m.date.toISOString()
    })),
    tasks: state.tasks,
    people: ALL_PEOPLE,
  };
  downloadBlob(JSON.stringify(data, null, 2), 'magicbus-workspace-export.json', 'application/json');
  showToast('Data exported as JSON!', 'success');
}

function exportPeopleCSV() {
  const rows = ['Name,Role,Department,Email'];
  ALL_PEOPLE.forEach(p => rows.push(`"${p.name}","${p.role}","${p.dept}","${p.email}"`));
  downloadBlob(rows.join('\n'), 'magicbus-team-directory.csv', 'text/csv');
  showToast('People directory exported as CSV!', 'success');
}

function downloadBlob(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

// ╔════════════════════════════════════════════════════════════╗
// ║  KEYBOARD SHORTCUTS MODAL                                 ║
// ╚════════════════════════════════════════════════════════════╝
function showShortcutsModal() {
  const o = document.getElementById('shortcuts-overlay');
  if (o) o.classList.add('show');
}
function closeShortcutsModal() {
  const o = document.getElementById('shortcuts-overlay');
  if (o) o.classList.remove('show');
}

// ╔════════════════════════════════════════════════════════════╗
// ║  FAB MENU                                                 ║
// ╚════════════════════════════════════════════════════════════╝
let fabOpen = false;
function toggleFab() {
  fabOpen = !fabOpen;
  const menu = document.getElementById('fab-menu');
  if (menu) menu.classList.toggle('show', fabOpen);
  const icon = document.querySelector('.fab > i');
  if (icon) icon.className = fabOpen ? 'fas fa-times' : 'fas fa-plus';
}

// ╔════════════════════════════════════════════════════════════╗
// ║  BREADCRUMB                                               ║
// ╚════════════════════════════════════════════════════════════╝
const _navigateTo = navigateTo;
navigateTo = function (page) {
  _navigateTo(page);
  updateBreadcrumb(page);
};

function updateBreadcrumb(page) {
  const bc = document.getElementById('breadcrumb');
  if (!bc) return;
  const labels = {
    dashboard: 'Dashboard', mails: 'Mail Centre', messages: 'Message Hub',
    analytics: 'Analytics Engine', people: 'People Directory',
    workspace: 'Task Board', settings: 'Settings',
  };
  bc.innerHTML = `<a onclick="navigateTo('dashboard')">Home</a> <i class="fas fa-chevron-right"></i> <span class="current">${labels[page] || page}</span>`;
}

// ╔════════════════════════════════════════════════════════════╗
// ║  INITIALIZATION                                           ║
// ╚════════════════════════════════════════════════════════════╝
function initEnhancements() {
  // Apply saved prefs
  if (prefs.darkMode) document.body.classList.add('dark');
  if (prefs.sidebarCollapsed) document.querySelector('.sidebar').classList.add('collapsed');

  // ── Keyboard shortcuts ──
  document.addEventListener('keydown', e => {
    const tag = document.activeElement.tagName;
    const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); openCommandPalette(); return; }
    if (e.key === 'Escape') {
      closeCommandPalette(); closeNotifications(); closePersonDetail();
      closeShortcutsModal(); closeCompose();
      if (fabOpen) toggleFab();
      return;
    }
    if (inInput) return;
    if (e.key === '1') navigateTo('dashboard');
    if (e.key === '2') navigateTo('mails');
    if (e.key === '3') navigateTo('messages');
    if (e.key === '4') navigateTo('analytics');
    if (e.key === '5') navigateTo('people');
    if (e.key === '6') navigateTo('workspace');
    if (e.key === 'c' && !e.ctrlKey) openCompose();
    if (e.key === 'n') openNotifications();
    if (e.key === 'd') toggleDarkMode();
    if (e.key === '/') { e.preventDefault(); document.getElementById('global-search').focus(); }
    if (e.key === '?') showShortcutsModal();
    if (e.key === '[') toggleSidebar();
  });

  // ── Command palette input handling ──
  const cmdInp = document.getElementById('cmd-input');
  if (cmdInp) {
    cmdInp.addEventListener('input', e => renderCommandResults(e.target.value));
    cmdInp.addEventListener('keydown', e => {
      if (e.key === 'Enter') { const a = document.querySelector('.cmd-item.active'); if (a) a.click(); }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const items = [...document.querySelectorAll('.cmd-item')];
        const ci = items.findIndex(i => i.classList.contains('active'));
        items.forEach(i => i.classList.remove('active'));
        const ni = e.key === 'ArrowDown' ? Math.min(ci + 1, items.length - 1) : Math.max(ci - 1, 0);
        if (items[ni]) { items[ni].classList.add('active'); items[ni].scrollIntoView({ block: 'nearest' }); }
      }
    });
  }

  // ── Overlay click-to-close ──
  const notifO = document.getElementById('notif-overlay');
  if (notifO) notifO.addEventListener('click', closeNotifications);
  const personO = document.getElementById('person-modal-overlay');
  if (personO) personO.addEventListener('click', e => { if (e.target === personO) closePersonDetail(); });
  const shortO = document.getElementById('shortcuts-overlay');
  if (shortO) shortO.addEventListener('click', e => { if (e.target === shortO) closeShortcutsModal(); });
  const cmdO = document.getElementById('cmd-overlay');
  if (cmdO) cmdO.addEventListener('click', e => { if (e.target === cmdO) closeCommandPalette(); });

  // ── Update notification bell badge ──
  const bellBadge = document.querySelector('.header-btn[title="Notifications"] .notif-dot');
  if (bellBadge) bellBadge.title = notifications.filter(n => n.unread).length + ' unread';
}

// ── Boot ─────────────────────────────────────────────────────
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initEnhancements();
    setTimeout(() => navigateTo(state.currentPage), 50);
  });
} else {
  initEnhancements();
  setTimeout(() => navigateTo(state.currentPage), 50);
}
