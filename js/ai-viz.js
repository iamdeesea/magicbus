/* ============================================================
   Magic Bus OpenClaw — AI-Powered Data Visualization Engine
   Advanced charts, ML-style insights, predictive analytics
   ============================================================ */

// ── Chart Registry ────────────────────────────────────────────
const aiCharts = {};
function destroyAICharts(prefix) {
  Object.keys(aiCharts).forEach(k => {
    if (!prefix || k.startsWith(prefix)) { aiCharts[k]?.destroy?.(); delete aiCharts[k]; }
  });
}

// ── Color Palette ─────────────────────────────────────────────
const AI_PALETTE = {
  red: '#dc2126', gold: '#fdcd0a', darkGold: '#d7ae09',
  blue: '#3B82F6', green: '#10B981', purple: '#8B5CF6',
  pink: '#EC4899', cyan: '#06B6D4', indigo: '#6366F1', teal: '#14B8A6',
  orange: '#F97316', lime: '#84CC16',
};
const AI_COLORS = Object.values(AI_PALETTE);

// ╔════════════════════════════════════════════════════════════╗
// ║  1. DASHBOARD SPARKLINES IN STAT CARDS                    ║
// ╚════════════════════════════════════════════════════════════╝
function injectStatSparklines() {
  const cards = document.querySelectorAll('#page-dashboard .stat-card');
  cards.forEach((card, i) => {
    if (card.querySelector('.sparkline-wrap')) return;
    const wrap = document.createElement('div');
    wrap.className = 'sparkline-wrap';
    const canvas = document.createElement('canvas');
    canvas.width = 80; canvas.height = 32;
    canvas.className = 'sparkline-canvas';
    wrap.appendChild(canvas);
    card.appendChild(wrap);

    const data = Array.from({length: 7}, () => randInt(10, 90));
    const ctx = canvas.getContext('2d');
    drawSparkline(ctx, data, 80, 32, i < 2 ? AI_PALETTE.red : i < 4 ? AI_PALETTE.gold : AI_PALETTE.green);
  });
}

function drawSparkline(ctx, data, w, h, color) {
  const max = Math.max(...data), min = Math.min(...data);
  const range = max - min || 1;
  const step = w / (data.length - 1);
  const pad = 4;

  ctx.clearRect(0, 0, w, h);

  // Fill area
  ctx.beginPath();
  data.forEach((v, i) => {
    const x = i * step;
    const y = pad + (1 - (v - min) / range) * (h - pad * 2);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath();
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, color + '30'); grad.addColorStop(1, color + '05');
  ctx.fillStyle = grad; ctx.fill();

  // Line
  ctx.beginPath();
  data.forEach((v, i) => {
    const x = i * step;
    const y = pad + (1 - (v - min) / range) * (h - pad * 2);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.stroke();

  // End dot
  const lastX = (data.length - 1) * step;
  const lastY = pad + (1 - (data[data.length - 1] - min) / range) * (h - pad * 2);
  ctx.beginPath(); ctx.arc(lastX, lastY, 2.5, 0, Math.PI * 2);
  ctx.fillStyle = color; ctx.fill();
}

// ╔════════════════════════════════════════════════════════════╗
// ║  2. AI PREDICTIVE FORECAST PANEL (Dashboard)              ║
// ╚════════════════════════════════════════════════════════════╝
function injectAIPredictions() {
  const dash = document.getElementById('page-dashboard');
  if (!dash || dash.querySelector('.ai-predictions-panel')) return;

  const panel = document.createElement('div');
  panel.className = 'ai-predictions-panel';
  panel.innerHTML = `
    <div class="panel" style="margin-bottom:20px">
      <div class="panel-header">
        <h2><i class="fas fa-brain"></i> AI Predictive Analytics</h2>
        <span class="ai-badge"><i class="fas fa-microchip"></i> ML-Powered</span>
      </div>
      <div class="panel-body">
        <div class="ai-pred-grid">
          <div class="ai-pred-card">
            <div class="ai-pred-icon" style="background:rgba(220,33,38,.1);color:${AI_PALETTE.red}"><i class="fas fa-envelope-open-text"></i></div>
            <div class="ai-pred-content">
              <div class="ai-pred-label">Predicted Inbox Volume</div>
              <div class="ai-pred-value">~58 <small>emails tomorrow</small></div>
              <div class="ai-pred-conf">Confidence: <span class="conf-bar"><span style="width:87%"></span></span> 87%</div>
            </div>
            <canvas class="ai-pred-spark" id="pred-spark-inbox" width="90" height="36"></canvas>
          </div>
          <div class="ai-pred-card">
            <div class="ai-pred-icon" style="background:rgba(253,205,10,.15);color:${AI_PALETTE.darkGold}"><i class="fas fa-reply"></i></div>
            <div class="ai-pred-content">
              <div class="ai-pred-label">Response Backlog Risk</div>
              <div class="ai-pred-value risk">4 <small>overdue replies</small></div>
              <div class="ai-pred-conf">Risk Level: <span class="conf-bar risk"><span style="width:72%"></span></span> 72%</div>
            </div>
            <canvas class="ai-pred-spark" id="pred-spark-risk" width="90" height="36"></canvas>
          </div>
          <div class="ai-pred-card">
            <div class="ai-pred-icon" style="background:rgba(16,185,129,.1);color:${AI_PALETTE.green}"><i class="fas fa-chart-line"></i></div>
            <div class="ai-pred-content">
              <div class="ai-pred-label">Engagement Trend</div>
              <div class="ai-pred-value positive">↑ 18% <small>vs last week</small></div>
              <div class="ai-pred-conf">Confidence: <span class="conf-bar positive"><span style="width:93%"></span></span> 93%</div>
            </div>
            <canvas class="ai-pred-spark" id="pred-spark-engage" width="90" height="36"></canvas>
          </div>
          <div class="ai-pred-card">
            <div class="ai-pred-icon" style="background:rgba(139,92,246,.1);color:${AI_PALETTE.purple}"><i class="fas fa-user-clock"></i></div>
            <div class="ai-pred-content">
              <div class="ai-pred-label">Busiest Hour (Today)</div>
              <div class="ai-pred-value">2:00 PM <small>to 3:30 PM</small></div>
              <div class="ai-pred-conf">Accuracy: <span class="conf-bar"><span style="width:81%"></span></span> 81%</div>
            </div>
            <canvas class="ai-pred-spark" id="pred-spark-busy" width="90" height="36"></canvas>
          </div>
        </div>
      </div>
    </div>`;

  // Insert after the AI insight card or stats grid
  const insightCard = dash.querySelector('.ai-insight-card');
  const target = insightCard || dash.querySelector('.stats-grid');
  if (target) target.after(panel);

  // Draw sparklines
  setTimeout(() => {
    drawSparkline(document.getElementById('pred-spark-inbox')?.getContext('2d'),
      [32, 38, 41, 35, 48, 52, 58], 90, 36, AI_PALETTE.red);
    drawSparkline(document.getElementById('pred-spark-risk')?.getContext('2d'),
      [2, 1, 3, 2, 5, 4, 4], 90, 36, AI_PALETTE.gold);
    drawSparkline(document.getElementById('pred-spark-engage')?.getContext('2d'),
      [62, 65, 68, 71, 74, 78, 82], 90, 36, AI_PALETTE.green);
    drawSparkline(document.getElementById('pred-spark-busy')?.getContext('2d'),
      [12, 20, 35, 58, 72, 45, 28], 90, 36, AI_PALETTE.purple);
  }, 100);
}

// ╔════════════════════════════════════════════════════════════╗
// ║  3. MAIL SENDER ANALYTICS (inline in mail detail)         ║
// ╚════════════════════════════════════════════════════════════╝
const _renderMailDetailAI = renderMailDetail;
renderMailDetail = function (mail) {
  _renderMailDetailAI(mail);
  if (!mail) return;
  injectMailAIViz(mail);
};

function injectMailAIViz(mail) {
  const pane = document.getElementById('mail-detail-pane');
  if (!pane) return;
  const detail = pane.querySelector('.mail-detail');
  if (!detail || detail.querySelector('.mail-ai-viz')) return;

  const senderMails = state.mails.filter(m => m.sender.name === mail.sender.name);
  const sentByHour = new Array(24).fill(0);
  senderMails.forEach(m => sentByHour[m.date.getHours()]++);
  const sentiments = { positive: 0, neutral: 0, 'action-required': 0 };
  senderMails.forEach(m => sentiments[m.sentiment]++);
  const total = senderMails.length || 1;
  const avgThread = (senderMails.reduce((s, m) => s + m.thread, 0) / total).toFixed(1);
  const responseScore = randInt(65, 98);

  const viz = document.createElement('div');
  viz.className = 'mail-ai-viz';
  viz.innerHTML = `
    <div class="mail-viz-header">
      <i class="fas fa-chart-area"></i> Sender Intelligence — <strong>${mail.sender.name}</strong>
      <span class="ai-badge"><i class="fas fa-microchip"></i> AI</span>
    </div>
    <div class="mail-viz-grid">
      <div class="mail-viz-metric">
        <canvas id="mail-viz-hours" width="200" height="60"></canvas>
        <div class="mail-viz-label">Send Pattern (24h)</div>
      </div>
      <div class="mail-viz-metric">
        <div class="sentiment-bars">
          <div class="sbar"><span class="sbar-label">Positive</span><div class="sbar-track"><div class="sbar-fill positive" style="width:${(sentiments.positive/total*100).toFixed(0)}%"></div></div><span class="sbar-val">${sentiments.positive}</span></div>
          <div class="sbar"><span class="sbar-label">Neutral</span><div class="sbar-track"><div class="sbar-fill neutral" style="width:${(sentiments.neutral/total*100).toFixed(0)}%"></div></div><span class="sbar-val">${sentiments.neutral}</span></div>
          <div class="sbar"><span class="sbar-label">Action</span><div class="sbar-track"><div class="sbar-fill action" style="width:${(sentiments['action-required']/total*100).toFixed(0)}%"></div></div><span class="sbar-val">${sentiments['action-required']}</span></div>
        </div>
        <div class="mail-viz-label">Sentiment Breakdown</div>
      </div>
      <div class="mail-viz-metric">
        <div class="gauge-wrap">
          <canvas id="mail-viz-gauge" width="90" height="55"></canvas>
          <div class="gauge-value">${responseScore}%</div>
        </div>
        <div class="mail-viz-label">Response Priority Score</div>
      </div>
      <div class="mail-viz-metric">
        <div class="mail-viz-kpis">
          <div class="mini-kpi"><div class="mini-kpi-val">${senderMails.length}</div><div class="mini-kpi-lbl">Total Sent</div></div>
          <div class="mini-kpi"><div class="mini-kpi-val">${avgThread}</div><div class="mini-kpi-lbl">Avg Thread</div></div>
          <div class="mini-kpi"><div class="mini-kpi-val">${senderMails.filter(m=>m.hasAttachment).length}</div><div class="mini-kpi-lbl">Attachments</div></div>
          <div class="mini-kpi"><div class="mini-kpi-val">${senderMails.filter(m=>m.starred).length}</div><div class="mini-kpi-lbl">Starred</div></div>
        </div>
        <div class="mail-viz-label">Quick Stats</div>
      </div>
    </div>`;

  // Insert after the AI summary
  const aiSummary = detail.querySelector('.ai-summary');
  if (aiSummary) aiSummary.after(viz);
  else detail.insertBefore(viz, detail.firstChild);

  // Draw 24h send pattern bar chart
  setTimeout(() => {
    const c = document.getElementById('mail-viz-hours');
    if (!c) return;
    const ctx = c.getContext('2d');
    const barW = 200 / 24 - 1;
    const maxH = Math.max(...sentByHour) || 1;
    sentByHour.forEach((v, i) => {
      const h = (v / maxH) * 48;
      const x = i * (barW + 1);
      ctx.fillStyle = i >= 9 && i <= 17 ? AI_PALETTE.red + 'CC' : AI_PALETTE.gold + '80';
      ctx.fillRect(x, 56 - h, barW, h);
    });

    // Draw gauge
    drawGauge(document.getElementById('mail-viz-gauge'), responseScore);
  }, 50);
}

function drawGauge(canvas, value) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const cx = 45, cy = 48, r = 36;
  const startAngle = Math.PI, endAngle = 2 * Math.PI;
  const valAngle = startAngle + (value / 100) * Math.PI;

  // Background arc
  ctx.beginPath(); ctx.arc(cx, cy, r, startAngle, endAngle);
  ctx.lineWidth = 8; ctx.strokeStyle = '#f0f0f0'; ctx.lineCap = 'round'; ctx.stroke();

  // Value arc
  const grad = ctx.createLinearGradient(0, cy, 90, cy);
  if (value >= 80) { grad.addColorStop(0, AI_PALETTE.green); grad.addColorStop(1, '#34D399'); }
  else if (value >= 50) { grad.addColorStop(0, AI_PALETTE.gold); grad.addColorStop(1, '#FBBF24'); }
  else { grad.addColorStop(0, AI_PALETTE.red); grad.addColorStop(1, '#F87171'); }
  ctx.beginPath(); ctx.arc(cx, cy, r, startAngle, valAngle);
  ctx.lineWidth = 8; ctx.strokeStyle = grad; ctx.lineCap = 'round'; ctx.stroke();
}

// ╔════════════════════════════════════════════════════════════╗
// ║  4. ENHANCED ANALYTICS — AI FORECAST LINE                 ║
// ╚════════════════════════════════════════════════════════════╝
const _renderAnalyticsAI = renderAnalytics;
renderAnalytics = function () {
  _renderAnalyticsAI();
  renderAdvancedAnalytics();
};

function renderAdvancedAnalytics() {
  destroyAICharts('adv_');

  // ── 4a. AI Forecast with Confidence Bands ──
  const forecastCtx = document.getElementById('chart-ai-forecast');
  if (forecastCtx) {
    const months = ['Oct','Nov','Dec','Jan','Feb','Mar','Apr','May','Jun','Jul'];
    const actual = [142, 168, 195, 210, 188, 225, 247, null, null, null];
    const forecast = [null, null, null, null, null, null, 247, 262, 278, 290];
    const upper = [null, null, null, null, null, null, 247, 280, 305, 325];
    const lower = [null, null, null, null, null, null, 247, 244, 251, 255];

    aiCharts.adv_forecast = new Chart(forecastCtx, {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          { label: 'Actual', data: actual, borderColor: AI_PALETTE.red, backgroundColor: 'rgba(220,33,38,.08)', fill: true, tension: .4, pointRadius: 5, pointBackgroundColor: AI_PALETTE.red, borderWidth: 2.5 },
          { label: 'AI Forecast', data: forecast, borderColor: AI_PALETTE.gold, borderDash: [6, 4], backgroundColor: 'rgba(253,205,10,.1)', fill: true, tension: .4, pointRadius: 5, pointStyle: 'triangle', pointBackgroundColor: AI_PALETTE.gold, borderWidth: 2.5 },
          { label: 'Upper Bound', data: upper, borderColor: 'rgba(253,205,10,.3)', borderDash: [2, 3], fill: false, tension: .4, pointRadius: 0, borderWidth: 1 },
          { label: 'Lower Bound', data: lower, borderColor: 'rgba(253,205,10,.3)', borderDash: [2, 3], fill: '-1', backgroundColor: 'rgba(253,205,10,.08)', tension: .4, pointRadius: 0, borderWidth: 1 },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { font: { size: 10 }, usePointStyle: true } },
          tooltip: { callbacks: { label: c => `${c.dataset.label}: ${c.parsed.y ?? '—'} emails` } }
        },
        scales: {
          y: { beginAtZero: false, grid: { color: '#FFF3B0' }, title: { display: true, text: 'Email Volume', font: { size: 10 } } },
          x: { grid: { display: false } }
        }
      }
    });
  }

  // ── 4b. Topic Clustering (Stacked Area) ──
  const topicCtx = document.getElementById('chart-topic-trends');
  if (topicCtx) {
    const weeks = ['W1','W2','W3','W4','W5','W6','W7','W8'];
    aiCharts.adv_topics = new Chart(topicCtx, {
      type: 'line',
      data: {
        labels: weeks,
        datasets: [
          { label: 'Programme Impact', data: [18,22,20,25,28,32,30,35], backgroundColor: 'rgba(220,33,38,.4)', borderColor: AI_PALETTE.red, fill: true, tension: .4, pointRadius: 0, borderWidth: 1.5 },
          { label: 'Finance & Budget', data: [12,14,18,15,12,16,20,18], backgroundColor: 'rgba(59,130,246,.4)', borderColor: AI_PALETTE.blue, fill: true, tension: .4, pointRadius: 0, borderWidth: 1.5 },
          { label: 'Board & Governance', data: [8,6,10,12,15,10,8,14], backgroundColor: 'rgba(139,92,246,.4)', borderColor: AI_PALETTE.purple, fill: true, tension: .4, pointRadius: 0, borderWidth: 1.5 },
          { label: 'Field Operations', data: [15,18,14,20,22,25,28,24], backgroundColor: 'rgba(16,185,129,.4)', borderColor: AI_PALETTE.green, fill: true, tension: .4, pointRadius: 0, borderWidth: 1.5 },
          { label: 'HR & Training', data: [6,8,10,8,6,9,12,10], backgroundColor: 'rgba(253,205,10,.4)', borderColor: AI_PALETTE.gold, fill: true, tension: .4, pointRadius: 0, borderWidth: 1.5 },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'top', labels: { font: { size: 9 }, usePointStyle: true, pointStyle: 'rect', padding: 8 } } },
        scales: {
          y: { stacked: true, beginAtZero: true, grid: { color: '#FFF3B0' }, title: { display: true, text: 'Emails', font: { size: 10 } } },
          x: { grid: { display: false } }
        }
      }
    });
  }

  // ── 4c. Communication Flow (Nested Doughnut) ──
  const flowCtx = document.getElementById('chart-comm-flow');
  if (flowCtx) {
    aiCharts.adv_flow = new Chart(flowCtx, {
      type: 'doughnut',
      data: {
        labels: ['Programmes','Field Ops','Finance','HR','Partnerships','Tech','Board','M&E','Comms','Legal'],
        datasets: [
          // Outer ring: Outbound
          { label: 'Outbound', data: [85,72,42,38,55,28,35,48,35,12],
            backgroundColor: [AI_PALETTE.red+'CC', AI_PALETTE.green+'CC', AI_PALETTE.blue+'CC', AI_PALETTE.pink+'CC', AI_PALETTE.purple+'CC', AI_PALETTE.cyan+'CC', AI_PALETTE.gold+'CC', AI_PALETTE.indigo+'CC', AI_PALETTE.teal+'CC', '#9CA3AF'],
            borderWidth: 2, borderColor: '#fff' },
          // Inner ring: Inbound
          { label: 'Inbound', data: [92,68,55,45,40,35,48,38,28,15],
            backgroundColor: [AI_PALETTE.red+'66', AI_PALETTE.green+'66', AI_PALETTE.blue+'66', AI_PALETTE.pink+'66', AI_PALETTE.purple+'66', AI_PALETTE.cyan+'66', AI_PALETTE.gold+'66', AI_PALETTE.indigo+'66', AI_PALETTE.teal+'66', '#9CA3AF66'],
            borderWidth: 2, borderColor: '#fff' },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '30%',
        plugins: {
          legend: { position: 'right', labels: { font: { size: 9 }, padding: 5 } },
          tooltip: { callbacks: { label: c => `${c.dataset.label}: ${c.label} — ${c.parsed} emails` } }
        }
      }
    });
  }

  // ── 4d. AI Priority Matrix (Scatter/Bubble) ──
  const matrixCtx = document.getElementById('chart-priority-matrix');
  if (matrixCtx) {
    const depts = ['Programmes','Field Ops','Finance','HR','Partnerships','Tech','Board','M&E'];
    const priorities = depts.map((d, i) => ({
      x: randInt(20, 95),    // Urgency
      y: randInt(20, 95),    // Importance
      r: randInt(6, 18),     // Volume
    }));
    aiCharts.adv_matrix = new Chart(matrixCtx, {
      type: 'bubble',
      data: {
        datasets: depts.map((d, i) => ({
          label: d,
          data: [priorities[i]],
          backgroundColor: AI_COLORS[i] + '80',
          borderColor: AI_COLORS[i],
          borderWidth: 2,
        }))
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { position: 'right', labels: { font: { size: 9 }, usePointStyle: true, padding: 5 } },
          tooltip: { callbacks: { label: c => `${c.dataset.label}: Urgency ${c.parsed.x}, Importance ${c.parsed.y}` } }
        },
        scales: {
          x: { min: 0, max: 100, grid: { color: '#FFF3B0' }, title: { display: true, text: 'Urgency →', font: { size: 10 } } },
          y: { min: 0, max: 100, grid: { color: '#FFF3B0' }, title: { display: true, text: 'Importance →', font: { size: 10 } } }
        }
      }
    });
  }

  // ── 4e. Response Time Trend (Mixed Bar + Line) ──
  const respTrendCtx = document.getElementById('chart-response-trend');
  if (respTrendCtx) {
    const weeks = ['W1','W2','W3','W4','W5','W6','W7','W8'];
    aiCharts.adv_respTrend = new Chart(respTrendCtx, {
      type: 'bar',
      data: {
        labels: weeks,
        datasets: [
          { type: 'bar', label: 'Avg Response (hrs)', data: [4.2,3.8,3.5,3.1,2.8,3.0,2.4,2.1], backgroundColor: AI_PALETTE.gold + 'AA', borderRadius: 6, barPercentage: .5, order: 2 },
          { type: 'line', label: 'Target (hrs)', data: [3,3,3,3,3,3,3,3], borderColor: AI_PALETTE.red, borderDash: [6,4], borderWidth: 2, pointRadius: 0, fill: false, order: 1 },
          { type: 'line', label: 'SLA Compliance %', data: [72,78,82,88,91,87,94,97], borderColor: AI_PALETTE.green, backgroundColor: 'rgba(16,185,129,.1)', borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: AI_PALETTE.green, fill: true, yAxisID: 'y1', order: 1 },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'top', labels: { font: { size: 10 }, usePointStyle: true } } },
        scales: {
          y: { beginAtZero: true, grid: { color: '#FFF3B0' }, title: { display: true, text: 'Hours', font: { size: 10 } } },
          y1: { position: 'right', min: 0, max: 100, grid: { display: false }, title: { display: true, text: 'SLA %', font: { size: 10 } }, ticks: { callback: v => v + '%' } },
          x: { grid: { display: false } }
        }
      }
    });
  }

  // ── 4f. Engagement Score by Person (Horizontal Bar with Gradient) ──
  const engageCtx = document.getElementById('chart-engagement-scores');
  if (engageCtx) {
    const people = ALL_PEOPLE.slice(0, 12).map(p => ({
      name: p.name.split(' ')[0] + ' ' + p.name.split(' ')[1][0] + '.',
      score: randInt(55, 99),
    })).sort((a, b) => b.score - a.score);

    aiCharts.adv_engage = new Chart(engageCtx, {
      type: 'bar',
      data: {
        labels: people.map(p => p.name),
        datasets: [{
          label: 'Engagement Score',
          data: people.map(p => p.score),
          backgroundColor: people.map(p =>
            p.score >= 85 ? AI_PALETTE.green + 'CC' :
            p.score >= 70 ? AI_PALETTE.gold + 'CC' :
            AI_PALETTE.red + 'CC'
          ),
          borderRadius: 4,
          barPercentage: .6
        }]
      },
      options: {
        indexAxis: 'y', responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: c => `Score: ${c.parsed.x}/100` } }
        },
        scales: {
          x: { min: 0, max: 100, grid: { color: '#FFF3B0' }, title: { display: true, text: 'Score', font: { size: 10 } } },
          y: { grid: { display: false }, ticks: { font: { size: 10 } } }
        }
      }
    });
  }

  // ── 4g. Department Cross-talk Heatmap (custom HTML) ──
  renderDeptHeatmap();

  // ── 4h. Email Funnel ──
  renderEmailFunnel();

  // ── 4i. AI Anomaly Detection ──
  renderAnomalyChart();

  // ── 4j. Geographic Distribution ──
  renderGeoDistribution();
}

// ╔════════════════════════════════════════════════════════════╗
// ║  5. DEPARTMENT CROSS-TALK HEATMAP                         ║
// ╚════════════════════════════════════════════════════════════╝
function renderDeptHeatmap() {
  const container = document.getElementById('dept-heatmap');
  if (!container) return;

  const depts = ['Prog.','Field','Finance','HR','P&CSR','Tech','Board','M&E'];
  const matrix = depts.map(() => depts.map(() => randInt(0, 45)));
  // Make diagonal highest
  matrix.forEach((row, i) => row[i] = randInt(60, 95));

  const maxVal = 95;
  let html = '<div class="heatmap-grid" style="grid-template-columns: 52px repeat(' + depts.length + ',1fr)">';
  html += '<div class="heatmap-corner"></div>';
  depts.forEach(d => html += `<div class="heatmap-col-label">${d}</div>`);

  depts.forEach((d, ri) => {
    html += `<div class="heatmap-row-label">${d}</div>`;
    matrix[ri].forEach((v, ci) => {
      const intensity = v / maxVal;
      const bg = ri === ci
        ? `rgba(220,33,38,${.15 + intensity * .7})`
        : `rgba(253,205,10,${.05 + intensity * .6})`;
      const textColor = intensity > .6 ? '#fff' : '#333';
      html += `<div class="heatmap-cell" style="background:${bg};color:${textColor}" title="${depts[ri]} → ${depts[ci]}: ${v} interactions">${v}</div>`;
    });
  });
  html += '</div>';
  container.innerHTML = html;
}

// ╔════════════════════════════════════════════════════════════╗
// ║  6. EMAIL PROCESSING FUNNEL                               ║
// ╚════════════════════════════════════════════════════════════╝
function renderEmailFunnel() {
  const container = document.getElementById('email-funnel');
  if (!container) return;

  const stages = [
    { label: 'Received', value: 247, color: AI_PALETTE.red, icon: 'fa-inbox' },
    { label: 'AI Processed', value: 235, color: AI_PALETTE.gold, icon: 'fa-robot' },
    { label: 'Categorized', value: 228, color: AI_PALETTE.blue, icon: 'fa-tags' },
    { label: 'Read', value: 198, color: AI_PALETTE.purple, icon: 'fa-eye' },
    { label: 'Responded', value: 156, color: AI_PALETTE.green, icon: 'fa-reply' },
    { label: 'Archived', value: 142, color: AI_PALETTE.teal, icon: 'fa-archive' },
  ];
  const maxVal = stages[0].value;

  container.innerHTML = stages.map((s, i) => {
    const pct = (s.value / maxVal * 100).toFixed(0);
    const dropoff = i > 0 ? ((stages[i-1].value - s.value) / stages[i-1].value * 100).toFixed(1) : null;
    return `
      <div class="funnel-stage">
        <div class="funnel-bar-wrap">
          <div class="funnel-bar" style="width:${pct}%;background:${s.color}">
            <i class="fas ${s.icon}"></i>
          </div>
        </div>
        <div class="funnel-info">
          <span class="funnel-label">${s.label}</span>
          <span class="funnel-value">${s.value}</span>
          ${dropoff ? `<span class="funnel-dropoff">-${dropoff}%</span>` : ''}
        </div>
      </div>`;
  }).join('');
}

// ╔════════════════════════════════════════════════════════════╗
// ║  7. AI ANOMALY DETECTION CHART                            ║
// ╚════════════════════════════════════════════════════════════╝
function renderAnomalyChart() {
  const ctx = document.getElementById('chart-anomaly');
  if (!ctx) return;

  const days = Array.from({length: 30}, (_, i) => `Day ${i + 1}`);
  const baseline = [22,25,28,24,30,27,26,32,29,25,28,31,27,24,26,30,28,25,23,27,29,26,31,28,24,26,29,25,27,30];
  const actual = baseline.map((v, i) => {
    // Inject anomalies at specific days
    if (i === 8) return v + 25;  // Spike
    if (i === 15) return v + 18; // Spike
    if (i === 22) return v - 15; // Drop
    return v + randInt(-4, 4);
  });
  const anomalyPoints = actual.map((v, i) => Math.abs(v - baseline[i]) > 12 ? v : null);

  aiCharts.adv_anomaly = new Chart(ctx, {
    type: 'line',
    data: {
      labels: days,
      datasets: [
        { label: 'Actual Volume', data: actual, borderColor: AI_PALETTE.blue, backgroundColor: 'rgba(59,130,246,.06)', fill: true, tension: .3, pointRadius: 2, borderWidth: 2 },
        { label: 'Expected Baseline', data: baseline, borderColor: '#9CA3AF', borderDash: [5, 3], fill: false, tension: .3, pointRadius: 0, borderWidth: 1.5 },
        { label: 'Anomalies', data: anomalyPoints, borderColor: AI_PALETTE.red, backgroundColor: AI_PALETTE.red, pointRadius: 8, pointStyle: 'crossRot', pointBorderWidth: 3, showLine: false },
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top', labels: { font: { size: 10 }, usePointStyle: true } },
        tooltip: { callbacks: { label: c => {
          if (c.datasetIndex === 2 && c.parsed.y != null) return `⚠️ Anomaly detected: ${c.parsed.y} emails`;
          return `${c.dataset.label}: ${c.parsed.y}`;
        }}}
      },
      scales: {
        y: { beginAtZero: true, grid: { color: '#FFF3B0' } },
        x: { grid: { display: false }, ticks: { maxTicksLimit: 10, font: { size: 9 } } }
      }
    }
  });
}

// ╔════════════════════════════════════════════════════════════╗
// ║  8. GEOGRAPHIC DISTRIBUTION                               ║
// ╚════════════════════════════════════════════════════════════╝
function renderGeoDistribution() {
  const container = document.getElementById('geo-distribution');
  if (!container) return;

  const regions = [
    { name: 'Maharashtra', value: 142, pct: 100 },
    { name: 'Delhi NCR', value: 98, pct: 69 },
    { name: 'Karnataka', value: 72, pct: 51 },
    { name: 'Andhra Pradesh', value: 58, pct: 41 },
    { name: 'Rajasthan', value: 45, pct: 32 },
    { name: 'Bihar', value: 38, pct: 27 },
    { name: 'Tamil Nadu', value: 32, pct: 23 },
    { name: 'Madhya Pradesh', value: 28, pct: 20 },
  ];

  container.innerHTML = `
    <div class="geo-list">
      ${regions.map((r, i) => `
        <div class="geo-item">
          <div class="geo-rank">#${i + 1}</div>
          <div class="geo-name">${r.name}</div>
          <div class="geo-bar-wrap"><div class="geo-bar" style="width:${r.pct}%;background:${i === 0 ? AI_PALETTE.red : i < 3 ? AI_PALETTE.gold : AI_PALETTE.blue + '88'}"></div></div>
          <div class="geo-value">${r.value} <small>comms</small></div>
        </div>
      `).join('')}
    </div>`;
}

// ╔════════════════════════════════════════════════════════════╗
// ║  9. MAIL LIST SPARKLINES (inline mini charts)             ║
// ╚════════════════════════════════════════════════════════════╝
function injectMailSparklines() {
  const items = document.querySelectorAll('#mail-list-container .mail-item');
  items.forEach(item => {
    if (item.querySelector('.mail-spark')) return;
    const spark = document.createElement('canvas');
    spark.className = 'mail-spark';
    spark.width = 48; spark.height = 20;
    const data = Array.from({length: 5}, () => randInt(5, 40));
    const ctx = spark.getContext('2d');
    drawSparkline(ctx, data, 48, 20, AI_PALETTE.gold);
    const content = item.querySelector('.mail-content');
    if (content) content.appendChild(spark);
  });
}

// Override mail render to inject sparklines
const _renderMailsAI = renderMails;
renderMails = function () {
  _renderMailsAI();
  setTimeout(injectMailSparklines, 50);
};

// ╔════════════════════════════════════════════════════════════╗
// ║  10. AI TOPIC WORD CLOUD (HTML-based)                     ║
// ╚════════════════════════════════════════════════════════════╝
function renderWordCloud() {
  const container = document.getElementById('ai-wordcloud');
  if (!container) return;

  const words = [
    { text: 'Impact Assessment', weight: 95 },
    { text: 'Board Meeting', weight: 88 },
    { text: 'Field Operations', weight: 82 },
    { text: 'CSR Partnership', weight: 78 },
    { text: 'Budget Review', weight: 75 },
    { text: 'Training Module', weight: 72 },
    { text: 'Adolescent Programme', weight: 85 },
    { text: 'Livelihood', weight: 80 },
    { text: 'Donor Engagement', weight: 70 },
    { text: 'Annual Report', weight: 68 },
    { text: 'Digital Literacy', weight: 58 },
    { text: 'Staff Wellbeing', weight: 54 },
    { text: 'Sports for Good', weight: 62 },
    { text: 'Government MoU', weight: 66 },
    { text: 'Child Protection', weight: 60 },
    { text: 'Community Learning', weight: 56 },
    { text: 'Skill India', weight: 52 },
    { text: 'M&E Framework', weight: 64 },
    { text: 'Volunteer Engagement', weight: 48 },
    { text: 'CRM Migration', weight: 44 },
    { text: 'Cricket Tournament', weight: 42 },
    { text: 'Emergency Response', weight: 50 },
    { text: 'School Onboarding', weight: 55 },
    { text: 'Media Coverage', weight: 46 },
  ];

  // Shuffle for visual randomness
  const shuffled = words.sort(() => Math.random() - .5);
  const colors = [AI_PALETTE.red, AI_PALETTE.gold, AI_PALETTE.blue, AI_PALETTE.green, AI_PALETTE.purple, AI_PALETTE.cyan, AI_PALETTE.pink, AI_PALETTE.indigo];

  container.innerHTML = '<div class="wordcloud-wrap">' +
    shuffled.map((w, i) => {
      const size = 10 + (w.weight / 100) * 18;
      const color = colors[i % colors.length];
      const opacity = .5 + (w.weight / 100) * .5;
      return `<span class="wc-word" style="font-size:${size}px;color:${color};opacity:${opacity};font-weight:${w.weight > 70 ? 700 : 400}">${w.text}</span>`;
    }).join('') +
    '</div>';
}

// ╔════════════════════════════════════════════════════════════╗
// ║  11. AI INSIGHTS SUMMARY BAR (Analytics page)             ║
// ╚════════════════════════════════════════════════════════════╝
function injectAnalyticsInsights() {
  const page = document.getElementById('page-analytics');
  if (!page || page.querySelector('.analytics-ai-bar')) return;

  const bar = document.createElement('div');
  bar.className = 'analytics-ai-bar';
  bar.innerHTML = `
    <div class="analytics-ai-insight">
      <i class="fas fa-lightbulb" style="color:${AI_PALETTE.gold}"></i>
      <span>Email volume is <strong>12% above</strong> expected baseline — driven by Board Meeting preparations</span>
    </div>
    <div class="analytics-ai-insight">
      <i class="fas fa-exclamation-triangle" style="color:${AI_PALETTE.red}"></i>
      <span><strong>3 anomalies</strong> detected in the past 30 days — 2 volume spikes, 1 unusual quiet period</span>
    </div>
    <div class="analytics-ai-insight">
      <i class="fas fa-chart-line" style="color:${AI_PALETTE.green}"></i>
      <span>Response times improved by <strong>18%</strong> this month — SLA compliance now at <strong>97%</strong></span>
    </div>
    <div class="analytics-ai-insight">
      <i class="fas fa-users" style="color:${AI_PALETTE.purple}"></i>
      <span>Top cross-department collaboration: <strong>Programmes ↔ Field Ops</strong> (45 interactions this week)</span>
    </div>`;

  const kpis = page.querySelector('#analytics-kpis');
  if (kpis) kpis.after(bar);
}

// ╔════════════════════════════════════════════════════════════╗
// ║  INITIALIZATION                                           ║
// ╚════════════════════════════════════════════════════════════╝
const _renderDashboardForAIViz = renderDashboard;
renderDashboard = function () {
  _renderDashboardForAIViz();
  injectStatSparklines();
  injectAIPredictions();
};

const _renderAnalyticsForInsights = renderAnalytics;
renderAnalytics = function () {
  _renderAnalyticsForInsights();
  injectAnalyticsInsights();
  renderWordCloud();
};
