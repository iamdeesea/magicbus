/* ============================================================
   Magic Bus India Foundation â€“ OpenClaw Workspace Engine
   Data Layer, AI Summaries, Charts, Interactivity
   ============================================================ */

// â”€â”€ Utility â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const randInt = (a,b) => Math.floor(Math.random()*(b-a+1))+a;
const pick = arr => arr[randInt(0, arr.length-1)];
const fmtDate = d => d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const fmtTime = d => d.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
const ago = d => { const s=Math.floor((Date.now()-d)/1e3); if(s<60) return s+'s ago'; if(s<3600) return Math.floor(s/60)+'m ago'; if(s<86400) return Math.floor(s/3600)+'h ago'; return Math.floor(s/86400)+'d ago'; };

// â”€â”€ Color Palette â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const AVATAR_COLORS = ['#fdcd0a','#dc2126','#3B82F6','#10B981','#8B5CF6','#EC4899','#06B6D4','#F97316','#6366F1','#14B8A6'];
const getAvatarColor = name => AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];
const getInitials = name => name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);

// â”€â”€ Board Members & Staff Data â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const BOARD_MEMBERS = [
  { name: 'Matthew Spacie', role: 'Founder & CEO', dept: 'Leadership', email: 'matthew.spacie@magicbus.org' },
  { name: 'Jayanti Shukla', role: 'Managing Director', dept: 'Leadership', email: 'jayanti.shukla@magicbus.org' },
  { name: 'Pratik Kumar', role: 'Chairperson, Board', dept: 'Board of Directors', email: 'pratik.kumar@magicbus.org' },
  { name: 'Meher Pudumjee', role: 'Board Member', dept: 'Board of Directors', email: 'meher.pudumjee@magicbus.org' },
  { name: 'Anu Aga', role: 'Board Member', dept: 'Board of Directors', email: 'anu.aga@magicbus.org' },
  { name: 'Rajiv Memani', role: 'Board Member', dept: 'Board of Directors', email: 'rajiv.memani@magicbus.org' },
  { name: 'Roshni Nadar', role: 'Board Member', dept: 'Board of Directors', email: 'roshni.nadar@magicbus.org' },
  { name: 'Arun Seth', role: 'Board Advisor', dept: 'Board of Directors', email: 'arun.seth@magicbus.org' },
];

const STAFF = [
  { name: 'Priya Menon', role: 'Head of Programmes', dept: 'Programmes', email: 'priya.menon@magicbus.org' },
  { name: 'Arjun Deshmukh', role: 'Director - Livelihood', dept: 'Programmes', email: 'arjun.deshmukh@magicbus.org' },
  { name: 'Sneha Patil', role: 'Sr. Manager - Adolescent Prog.', dept: 'Programmes', email: 'sneha.patil@magicbus.org' },
  { name: 'Rahul Sharma', role: 'Head of HR', dept: 'Human Resources', email: 'rahul.sharma@magicbus.org' },
  { name: 'Kavita Reddy', role: 'HR Manager', dept: 'Human Resources', email: 'kavita.reddy@magicbus.org' },
  { name: 'Vikram Singh', role: 'Finance Director', dept: 'Finance', email: 'vikram.singh@magicbus.org' },
  { name: 'Ananya Ghosh', role: 'Accounts Manager', dept: 'Finance', email: 'ananya.ghosh@magicbus.org' },
  { name: 'Deepak Joshi', role: 'Head of Partnerships', dept: 'Partnerships & CSR', email: 'deepak.joshi@magicbus.org' },
  { name: 'Nisha Iyer', role: 'CSR Manager', dept: 'Partnerships & CSR', email: 'nisha.iyer@magicbus.org' },
  { name: 'Rohan Verma', role: 'Technology Lead', dept: 'Technology', email: 'rohan.verma@magicbus.org' },
  { name: 'Sanjay Kulkarni', role: 'M&E Director', dept: 'Monitoring & Evaluation', email: 'sanjay.kulkarni@magicbus.org' },
  { name: 'Meghna Rao', role: 'Communications Head', dept: 'Communications', email: 'meghna.rao@magicbus.org' },
  { name: 'Amit Patel', role: 'Regional Director - West', dept: 'Field Operations', email: 'amit.patel@magicbus.org' },
  { name: 'Lakshmi Nair', role: 'Regional Director - South', dept: 'Field Operations', email: 'lakshmi.nair@magicbus.org' },
  { name: 'Suresh Kumar', role: 'Field Coordinator - Mumbai', dept: 'Field Operations', email: 'suresh.kumar@magicbus.org' },
  { name: 'Anjali Mishra', role: 'Field Coordinator - Delhi', dept: 'Field Operations', email: 'anjali.mishra@magicbus.org' },
  { name: 'Kiran Bhat', role: 'Training Manager', dept: 'Training & Capacity', email: 'kiran.bhat@magicbus.org' },
  { name: 'Pooja Saxena', role: 'Donor Relations Manager', dept: 'Fundraising', email: 'pooja.saxena@magicbus.org' },
  { name: 'Manish Tiwari', role: 'Legal & Compliance', dept: 'Legal', email: 'manish.tiwari@magicbus.org' },
  { name: 'Divya Kapoor', role: 'Admin Officer', dept: 'Administration', email: 'divya.kapoor@magicbus.org' },
];

const ALL_PEOPLE = [...BOARD_MEMBERS, ...STAFF];

// â”€â”€ Mail Tags â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const MAIL_TAGS = ['urgent','board','program','finance','hr','field'];

// â”€â”€ Generate Realistic Emails â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const MAIL_SUBJECTS = [
  'Q4 Adolescent Programme Impact Report â€“ Action Items',
  'Board Meeting Agenda â€“ April 2026',
  'CSR Partnership Proposal from Tata Trusts',
  'Field Coordinator Training Schedule â€“ Mumbai Region',
  'Monthly Financial Reconciliation Report',
  'Livelihood Programme Expansion â€“ Hyderabad',
  'Great Place to Work Certification Renewal',
  'Donor Meeting Follow-up â€“ Bloomberg Philanthropies',
  'Annual Report 2025-26 Draft Review',
  'Community Learning Centre â€“ New Setup Request',
  'Staff Wellbeing Survey Results Summary',
  'Government Partnership MoU â€“ Rajasthan Education Dept.',
  'Skill India Alignment â€“ Livelihood Curriculum Update',
  'Budget Allocation for FY 2026-27',
  'Child Protection Policy â€“ Annual Review',
  'Teacher Training Workshop â€“ Outcomes Assessment',
  'Digital Literacy Programme Pilot Results',
  'Rashtriya Khel Protsahan Award â€“ Nomination Update',
  'Volunteer Engagement Strategy 2026',
  'Impact Measurement Framework â€“ M&E Team Update',
  'Regional Review Meeting â€“ Southern States',
  'New Office Setup â€“ Pune Operations',
  'Fundraising Gala Event Planning â€“ December 2026',
  'Quarterly HR Review â€“ Attrition & Hiring Update',
  'Sports for Development Workshop â€“ UN SDGs Alignment',
  'Partner School Onboarding â€“ 120 New Schools',
  'Media Coverage Report â€“ Q1 2026',
  'Technology Platform Upgrade â€“ CRM Migration',
  'Adolescent Mentorship Program â€“ Phase II Launch',
  'Emergency Response Protocol â€“ Flood Relief Operations',
  'Board Resolution â€“ Strategic Plan 2026-2030',
  'Internship Programme Applications Review',
  'Data Privacy Compliance â€“ Staff Training Required',
  'Field Visit Report â€“ Aspirational Blocks, Bihar',
  'Monthly All-Hands Meeting Notes',
  'Grant Application â€“ USAID Education Initiative',
  'Magic Bus Cricket Tournament â€“ Logistics',
  'Employee Recognition Awards â€“ Nominations Open',
  'SafeGuarding Incident Report Follow-up',
  'Community Feedback Collection â€“ Digital Survey Tools',
];

const MAIL_BODIES = [
  'Please find attached the detailed report for your review. The key highlights include significant improvement in learning outcomes across 85% of our programme schools. Requesting all department heads to provide feedback by end of week.',
  'As discussed in our last meeting, we need to finalize the allocation for the upcoming quarter. The programme team has submitted their requirements and I have consolidated them with finance projections. Please review the attached spreadsheet.',
  'Following up on our conversation with the government officials. They have expressed strong interest in scaling our adolescent programme to 5 additional districts. We need to prepare a detailed proposal with timelines and budget estimates.',
  'The training module has been updated to incorporate the new life skills curriculum. All field coordinators must complete the certification by end of this month. Please ensure your team members are registered on the training portal.',
  'Great news â€“ our impact assessment shows that 78% of youth who completed the livelihood programme have secured employment within 6 months. This validates our approach and strengthens our case for donor retention.',
  'We need to urgently address the concerns raised during the field visit. Several community learning centres require infrastructure upgrades. I am attaching the priority list and cost estimates for your approval.',
  'The board has approved the strategic framework for 2026-2030. Key pillars include digital transformation, deepening government partnerships, and expanding to 3 new states. Implementation planning to begin immediately.',
  'Please review the updated child protection policy document. We have incorporated recommendations from the external audit and aligned with latest UNCRC guidelines. Staff training sessions will be scheduled next month.',
  'Our partnership with the state education department has been formalized. The MoU covers integration of our life skills curriculum in 500 government schools. This is a major milestone for our advocacy efforts.',
  'The donor visit went very well. They were impressed with the programme outcomes and have indicated a 40% increase in funding for the next cycle. Follow-up proposal needs to be submitted within 2 weeks.',
];

const MESSAGE_TEXTS = [
  'Can we schedule a quick sync on the Mumbai field report?',
  'The quarterly review deck is ready for your feedback.',
  'Board meeting prep â€“ need your inputs on the impact section.',
  'Just got confirmation from Rajasthan Education Dept. for the pilot!',
  'HR needs the updated team structure by tomorrow.',
  'The CSR proposal draft is in your shared folder.',
  'Field coordinators are requesting additional training materials.',
  'Great session today with the adolescent group in Pune!',
  'Budget variance report shows we are 8% under projection.',
  'Can you approve the travel requests for the Bihar field visit?',
  'Media team needs quotes for the annual report by Friday.',
  'The new CRM is showing promising adoption rates among staff.',
  'Reminder: All-hands meeting at 3 PM today.',
  'Sports day event logistics are confirmed for next Saturday.',
  'The donor impact video is ready for review.',
  'Need your sign-off on the volunteer engagement policy.',
  'Our application for the UNESCO award has been submitted.',
  'Community feedback from the Delhi centres is overwhelmingly positive.',
  'Teacher training completion rate is at 92% this quarter.',
  'The legal team has cleared the new partnership agreement.',
];

const AI_SUMMARIES = [
  'This email discusses programme performance metrics with strong positive outcomes. Key action: department heads to review and submit feedback by EOW.',
  'Budget and financial planning communication. Consolidated projections attached. Decision required on Q4 allocation split between programmes and operations.',
  'Government partnership expansion opportunity. Proposal preparation needed for 5 new districts. Timeline and resource estimation required.',
  'Training compliance update. New life skills curriculum incorporated. All field staff must complete certification. Registration deadline approaching.',
  'Impact assessment results â€“ employment outcomes exceed targets at 78%. Strong evidence for donor retention conversations.',
  'Infrastructure upgrade request from field operations. Priority list with cost estimates attached. Approval needed for emergency maintenance.',
  'Strategic framework approved by board. Implementation planning for digital transformation and geographic expansion to begin.',
  'Child protection policy update incorporating external audit recommendations. Staff training sessions to be scheduled.',
  'Major partnership milestone â€“ MoU formalized with state education department for 500 schools integration.',
  'Positive donor engagement outcome. 40% funding increase indicated. Follow-up proposal deadline in 2 weeks.',
];

const AI_KEYWORDS = [
  ['Impact Report','Learning Outcomes','Programme Schools','Department Review'],
  ['Budget','Q4 Allocation','Finance','Projections'],
  ['Government','Partnership','District Expansion','Proposal'],
  ['Training','Curriculum','Certification','Deadline'],
  ['Employment','Livelihood','Impact Assessment','Donor Retention'],
  ['Infrastructure','Field Operations','Maintenance','Approval'],
  ['Strategy','Digital Transformation','Board','Expansion'],
  ['Child Protection','Policy','Audit','UNCRC'],
  ['MoU','Education Department','Curriculum Integration','Advocacy'],
  ['Donor','Funding','Proposal','Engagement'],
];

// Generate mails
function generateMails(count=40) {
  const mails = [];
  for (let i=0; i<count; i++) {
    const sender = ALL_PEOPLE[i % ALL_PEOPLE.length];
    const recipients = [ALL_PEOPLE[(i+3) % ALL_PEOPLE.length], ALL_PEOPLE[(i+7) % ALL_PEOPLE.length]];
    const d = new Date();
    d.setHours(d.getHours() - randInt(0, 720));
    const si = i % MAIL_SUBJECTS.length;
    const bi = i % MAIL_BODIES.length;
    mails.push({
      id: i+1,
      sender,
      recipients,
      subject: MAIL_SUBJECTS[si],
      body: MAIL_BODIES[bi],
      date: d,
      read: i > 8,
      starred: i % 5 === 0,
      tags: [MAIL_TAGS[i%6], ...(i%3===0 ? [MAIL_TAGS[(i+2)%6]] : [])],
      aiSummary: AI_SUMMARIES[bi],
      aiKeywords: AI_KEYWORDS[bi],
      sentiment: pick(['positive','neutral','action-required']),
      priority: pick(['high','medium','low']),
      hasAttachment: i % 4 === 0,
      thread: randInt(1,3),
    });
  }
  return mails.sort((a,b) => b.date - a.date);
}

// Generate messages
function generateMessages(count=30) {
  const msgs = [];
  for (let i=0; i<count; i++) {
    const sender = ALL_PEOPLE[i % ALL_PEOPLE.length];
    const d = new Date();
    d.setMinutes(d.getMinutes() - randInt(0, 4320));
    msgs.push({
      id: i+1,
      sender,
      text: MESSAGE_TEXTS[i % MESSAGE_TEXTS.length],
      date: d,
      read: i > 5,
      channel: pick(['#general','#programmes','#field-ops','#leadership','#hr','#finance','#tech']),
      reactions: randInt(0, 8),
      replies: randInt(0, 5),
    });
  }
  return msgs.sort((a,b) => b.date - a.date);
}

// â”€â”€ Workspace Tasks â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const WS_TASKS = [
  { title: 'Review Q4 Impact Report', assignee: 'Priya Menon', priority: 'high', status: 'todo' },
  { title: 'Prepare Board Meeting Deck', assignee: 'Jayanti Shukla', priority: 'high', status: 'todo' },
  { title: 'CSR Proposal â€“ Tata Trusts', assignee: 'Deepak Joshi', priority: 'medium', status: 'in-progress' },
  { title: 'Update CRM Contact Records', assignee: 'Rohan Verma', priority: 'low', status: 'in-progress' },
  { title: 'Field Coordinator Training', assignee: 'Kiran Bhat', priority: 'high', status: 'in-progress' },
  { title: 'Monthly Finance Reconciliation', assignee: 'Vikram Singh', priority: 'medium', status: 'todo' },
  { title: 'Annual Report Draft', assignee: 'Meghna Rao', priority: 'high', status: 'review' },
  { title: 'Donor Meeting Follow-up', assignee: 'Pooja Saxena', priority: 'high', status: 'review' },
  { title: 'Child Protection Training', assignee: 'Manish Tiwari', priority: 'medium', status: 'done' },
  { title: 'Staff Survey Analysis', assignee: 'Rahul Sharma', priority: 'low', status: 'done' },
  { title: 'Register New Partner Schools', assignee: 'Sneha Patil', priority: 'medium', status: 'todo' },
  { title: 'Bihar Field Visit Report', assignee: 'Anjali Mishra', priority: 'high', status: 'in-progress' },
  { title: 'Grant Application â€“ USAID', assignee: 'Nisha Iyer', priority: 'high', status: 'review' },
  { title: 'Office Setup â€“ Pune', assignee: 'Divya Kapoor', priority: 'medium', status: 'todo' },
  { title: 'Volunteer Policy Update', assignee: 'Kavita Reddy', priority: 'low', status: 'done' },
  { title: 'Media Coverage Summary', assignee: 'Meghna Rao', priority: 'low', status: 'done' },
  { title: 'Livelihood Curriculum Review', assignee: 'Arjun Deshmukh', priority: 'medium', status: 'in-progress' },
  { title: 'Government MoU â€“ Rajasthan', assignee: 'Sanjay Kulkarni', priority: 'high', status: 'review' },
];

const ATTENDANCE_RECORDS = [
  { name:'Priya Sharma', id:'MBF-001234', role:'student', batch:'Batch B', lastSessionDate:'14 Nov', totalSessions:60, attended:51, attendancePct:85, lastStatus:'Present', intervention:'No', sessionType:'classroom' },
  { name:'Aarav Singh', id:'MBF-001240', role:'student', batch:'Batch A', lastSessionDate:'14 Nov', totalSessions:60, attended:58, attendancePct:97, lastStatus:'Present', intervention:'No', sessionType:'classroom' },
  { name:'Rahul Kumar', id:'MBF-001245', role:'student', batch:'Batch B', lastSessionDate:'14 Nov', totalSessions:60, attended:35, attendancePct:58, lastStatus:'Absent (Sick)', intervention:'Yes', sessionType:'mentor' },
  { name:'Diya Mehra', id:'MBF-001251', role:'student', batch:'Batch A', lastSessionDate:'14 Nov', totalSessions:60, attended:57, attendancePct:95, lastStatus:'Present', intervention:'No', sessionType:'classroom' },
  { name:'Anita Patel', id:'MBF-001255', role:'student', batch:'Batch B', lastSessionDate:'14 Nov', totalSessions:60, attended:48, attendancePct:80, lastStatus:'Late Arrival', intervention:'No', sessionType:'lab' },
  { name:'Rohan Sharma', id:'MBF-001262', role:'student', batch:'Batch A', lastSessionDate:'14 Nov', totalSessions:60, attended:42, attendancePct:70, lastStatus:'Present', intervention:'Yes', sessionType:'mentor' },
  { name:'Kavita Rao', id:'STF-000812', role:'staff', batch:'Staff', lastSessionDate:'14 Nov', totalSessions:28, attended:26, attendancePct:93, lastStatus:'Present', intervention:'No', sessionType:'staff' },
  { name:'Nitin Joshi', id:'STF-000913', role:'staff', batch:'Staff', lastSessionDate:'14 Nov', totalSessions:28, attended:24, attendancePct:86, lastStatus:'Present', intervention:'No', sessionType:'staff' },
  { name:'Tutor Arun', id:'TTR-000121', role:'tutor', batch:'Tutors', lastSessionDate:'14 Nov', totalSessions:36, attended:34, attendancePct:94, lastStatus:'Present', intervention:'No', sessionType:'mentor' },
  { name:'Tutor Meena', id:'TTR-000144', role:'tutor', batch:'Tutors', lastSessionDate:'14 Nov', totalSessions:36, attended:31, attendancePct:86, lastStatus:'Present', intervention:'No', sessionType:'mentor' },
];

// â”€â”€ Activity Feed â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function generateActivityFeed() {
  const actions = [
    { person: 'Priya Menon', action: 'submitted the Q4 Adolescent Programme Impact Report', color: '#10B981' },
    { person: 'Jayanti Shukla', action: 'scheduled the Board Meeting for April 15, 2026', color: '#8B5CF6' },
    { person: 'Deepak Joshi', action: 'uploaded the CSR Partnership Proposal draft', color: '#3B82F6' },
    { person: 'Matthew Spacie', action: 'approved the Strategic Framework 2026-2030', color: '#fdcd0a' },
    { person: 'Vikram Singh', action: 'shared the Monthly Finance Reconciliation Report', color: '#EF4444' },
    { person: 'Rohan Verma', action: 'deployed CRM platform update v2.4', color: '#06B6D4' },
    { person: 'Meghna Rao', action: 'published the Annual Report 2025-26 draft for review', color: '#EC4899' },
    { person: 'Kiran Bhat', action: 'completed Field Coordinator Training Module 3', color: '#10B981' },
    { person: 'Sanjay Kulkarni', action: 'updated the M&E Impact Measurement Framework', color: '#F97316' },
    { person: 'Rahul Sharma', action: 'released Staff Wellbeing Survey results', color: '#6366F1' },
    { person: 'Amit Patel', action: 'filed the Regional Review from Western States', color: '#14B8A6' },
    { person: 'Lakshmi Nair', action: 'reported field visit outcomes from Andhra Pradesh', color: '#fdcd0a' },
    { person: 'Pooja Saxena', action: 'sent donor engagement report to Bloomberg Philanthropies', color: '#3B82F6' },
    { person: 'Manish Tiwari', action: 'finalized the updated Child Protection Policy', color: '#EF4444' },
    { person: 'Anjali Mishra', action: 'uploaded photos from Aspirational Blocks field visit, Bihar', color: '#8B5CF6' },
  ];
  return actions.map((a, i) => {
    const d = new Date(); d.setMinutes(d.getMinutes() - randInt(i*30, i*60+60));
    return { ...a, date: d };
  });
}

// â”€â”€ State â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
let state = {
  currentPage: 'home',
  mails: generateMails(40),
  messages: generateMessages(30),
  tasks: WS_TASKS,
  activities: generateActivityFeed(),
  selectedMail: null,
  mailFilter: 'all',
  messageFilter: 'all',
  searchQuery: '',
  attendanceFilters: { batch:'all', date:'week', type:'all', role:'all', query:'' },
};

// â”€â”€ Toast Notifications â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function showToast(message, type='') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas fa-${type==='success'?'check-circle':type==='error'?'exclamation-circle':'info-circle'}"></i> ${message}`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

// â”€â”€ Navigation â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function navigateTo(page) {
  state.currentPage = page;
  const shell = document.querySelector('.app-shell');
  if (shell) {
    shell.classList.toggle('home-focus', page === 'home');
  }
  $$('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === page));
  $$('.page-view').forEach(v => v.classList.toggle('active', v.id === `page-${page}`));
  $('.page-title').innerHTML = getPageTitle(page);
  const mainContent = document.querySelector('.main-content');
  if (mainContent) mainContent.classList.toggle('home-mode', page === 'home');
  // Update breadcrumb
  const bc = document.getElementById('breadcrumb');
  if (bc) {
    const label = {
      home: 'Home', dashboard: 'Dashboard', mails: 'Mail Centre',
      messages: 'Messages', finance: 'Finance', students: 'Students',
      livelihood: 'Livelihood Workspace', adolescent: 'Adolescent Workspace',
      attendance: 'Attendance Dataset', analytics: 'Analytics', people: 'People', workspace: 'Task Board', settings: 'Settings'
    }[page] || page;
    bc.innerHTML = `<a onclick="navigateTo('home')">Home</a> <i class="fas fa-chevron-right"></i> <span class="current">${label}</span>`;
  }
  // Render page-specific content
  if      (page === 'home')      renderHome();
  else if (page === 'dashboard') renderDashboard();
  else if (page === 'attendance') renderAttendance();
  else if (page === 'mails')     renderMails();
  else if (page === 'messages')  renderMessages();
  else if (page === 'finance')   renderFinance();
  else if (page === 'students')  renderStudents();
  else if (page === 'livelihood') renderLivelihood();
  else if (page === 'adolescent') renderAdolescent();
  else if (page === 'analytics') renderAnalytics();
  else if (page === 'people')    renderPeople();
  else if (page === 'workspace') renderWorkspace();
  else if (page === 'settings')  renderSettings();
}

function getPageTitle(page) {
  const titles = {
    home:      '<span>Magic Bus</span> Home',
    dashboard: '<span>Magic Bus</span> Dashboard',
    mails:     '<span>Mail</span> Centre',
    messages:  '<span>Message</span> Hub',
    attendance:'<span>Attendance</span> Dataset',
    finance:   '<span>Finance</span> Dashboard',
    students:  '<span>Students</span> & Programmes',
    livelihood:'<span>Livelihood</span> Workspace',
    adolescent:'<span>Adolescent</span> Workspace',
    analytics: '<span>Analytics</span> Engine',
    people:    '<span>People</span> Directory',
    workspace: '<span>Workspace</span> Board',
    settings:  '<span>Workspace</span> Settings',
  };
  return titles[page] || '<span>Magic Bus</span> Workspace';
}

// â”€â”€ Dashboard Render â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function renderDashboard() {
  const unreadMails = state.mails.filter(m => !m.read).length;
  const unreadMsgs = state.messages.filter(m => !m.read).length;
  const urgent = state.mails.filter(m => m.tags.includes('urgent')).length;
  const starred = state.mails.filter(m => m.starred).length;

  // Stats
  document.getElementById('stat-total-mails').textContent = state.mails.length;
  document.getElementById('stat-unread-mails').textContent = unreadMails;
  document.getElementById('stat-total-msgs').textContent = state.messages.length;
  document.getElementById('stat-unread-msgs').textContent = unreadMsgs;
  document.getElementById('stat-people').textContent = ALL_PEOPLE.length;
  document.getElementById('stat-urgent').textContent = urgent;

  // Recent mails
  renderRecentMails();
  // Activity feed
  renderActivityFeed();
  // Dashboard charts
  renderDashboardCharts();
}

let attendanceCharts = {};

function getFilteredAttendanceRecords() {
  let rows = [...ATTENDANCE_RECORDS];
  const f = state.attendanceFilters;
  if (f.batch !== 'all') rows = rows.filter(r => r.batch === f.batch);
  if (f.type !== 'all') rows = rows.filter(r => r.sessionType === f.type);
  if (f.role !== 'all') rows = rows.filter(r => r.role === f.role);
  if (f.query) {
    const q = f.query.toLowerCase();
    rows = rows.filter(r => r.name.toLowerCase().includes(q) || r.id.toLowerCase().includes(q));
  }
  return rows;
}

function setAttendanceFilter(key, value) {
  state.attendanceFilters[key] = value;
  renderAttendance();
}

function renderAttendance() {
  const rows = getFilteredAttendanceRecords();
  const selectedRole = state.attendanceFilters.role || 'all';
  const isRoleSpecific = selectedRole !== 'all';
  const roleLabel = isRoleSpecific
    ? selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)
    : 'Student';
  const iconByRole = {
    student: 'fa-user-graduate',
    staff: 'fa-user-tie',
    tutor: 'fa-chalkboard-user'
  };
  const titleIcon = iconByRole[selectedRole] || 'fa-user-graduate';

  Object.values(attendanceCharts).forEach(c => c && c.destroy && c.destroy());
  attendanceCharts = {};

  const setAttendanceTitle = (id, icon, label) => {
    const element = document.getElementById(id);
    if (element) element.innerHTML = `<i class="fas ${icon}"></i> ${label}`;
  };

  const buildAttendanceList = (records, emptyLabel, accent = '#1F2937') => {
    if (!records.length) {
      return `<div class="attendance-empty-state">${emptyLabel}</div>`;
    }

    return records.map(r => `
      <div class="attendance-top-item"><div class="attendance-person"><span class="mini-avatar" style="background:${getAvatarColor(r.name)}">${getInitials(r.name)}</span><div><strong>${r.name}</strong><small>${r.role} · ${r.id}</small></div></div><strong style="color:${accent}">${r.attendancePct}%</strong></div>
    `).join('');
  };

  const topA = isRoleSpecific
    ? [...rows].sort((a, b) => b.attendancePct - a.attendancePct).slice(0, 5)
    : rows.filter(r => r.role === 'student' && r.batch === 'Batch A').sort((a, b) => b.attendancePct - a.attendancePct).slice(0, 5);
  const topB = isRoleSpecific
    ? [...rows].sort((a, b) => a.attendancePct - b.attendancePct).slice(0, 5)
    : rows.filter(r => r.role === 'student' && r.batch === 'Batch B').sort((a, b) => b.attendancePct - a.attendancePct).slice(0, 5);

  if (isRoleSpecific) {
    setAttendanceTitle('attendance-top-list-a-title', titleIcon, `Top ${roleLabel} Attendance`);
    setAttendanceTitle('attendance-top-list-b-title', 'fa-triangle-exclamation', `${roleLabel} Requiring Attention`);
    setAttendanceTitle('attendance-trend-title', 'fa-chart-line', `${roleLabel} Attendance Trend`);
    setAttendanceTitle('attendance-role-chart-title', 'fa-chart-bar', `${roleLabel} Attendance Bands`);
    setAttendanceTitle('attendance-primary-distribution-title', 'fa-chart-pie', `${roleLabel} Attendance Distribution`);
    setAttendanceTitle('attendance-secondary-distribution-title', 'fa-chart-pie', `${roleLabel} Intervention Split`);
    setAttendanceTitle('attendance-comparison-title', 'fa-layer-group', `${roleLabel} Attendance Comparison`);
  } else {
    setAttendanceTitle('attendance-top-list-a-title', 'fa-user-graduate', 'Top Student Attendance (Batch A)');
    setAttendanceTitle('attendance-top-list-b-title', 'fa-user-graduate', 'Top Student Attendance (Batch B)');
    setAttendanceTitle('attendance-trend-title', 'fa-chart-line', 'Attendance Trend');
    setAttendanceTitle('attendance-role-chart-title', 'fa-chart-bar', 'Role-wise Attendance');
    setAttendanceTitle('attendance-primary-distribution-title', 'fa-chart-pie', 'Student Attendance Distribution');
    setAttendanceTitle('attendance-secondary-distribution-title', 'fa-chart-pie', 'Tutor Attendance Distribution');
    setAttendanceTitle('attendance-comparison-title', 'fa-layer-group', 'Batch & Role Comparison');
  }

  const searchEl = document.getElementById('attendance-search');
  if (searchEl) {
    searchEl.placeholder = isRoleSpecific
      ? `Search ${selectedRole} name or ID`
      : 'Search student, staff or tutor name or ID';
  }

  const topAEl = document.getElementById('attendance-top-batch-a');
  if (topAEl) topAEl.innerHTML = buildAttendanceList(topA, `No ${selectedRole} records available`, '#059669');
  const topBEl = document.getElementById('attendance-top-batch-b');
  if (topBEl) topBEl.innerHTML = buildAttendanceList(topB, `No ${selectedRole} records available`, isRoleSpecific ? '#DC2626' : '#1F2937');

  const leastEl = document.getElementById('attendance-least-list');
  const leastRows = [...rows].sort((a,b)=>a.attendancePct-b.attendancePct).slice(0, 5);
  if (leastEl) leastEl.innerHTML = leastRows.map(r => `
    <div class="attendance-top-item"><div class="attendance-person"><span class="mini-avatar" style="background:${getAvatarColor(r.name)}">${getInitials(r.name)}</span><div><strong>${r.name}</strong><small>${r.role} · ${r.id}</small></div></div><strong style="color:${r.attendancePct < 75 ? '#DC2626' : '#B45309'}">${r.attendancePct}%</strong></div>
  `).join('');

  const tableEl = document.getElementById('attendance-records-table');
  if (tableEl) tableEl.innerHTML = `
    <table class="attendance-table">
      <thead>
        <tr><th>Name</th><th>ID</th><th>Role</th><th>Batch/Grade</th><th>Last Session</th><th>Total Sessions</th><th>Attended</th><th>Attendance %</th><th>Status</th><th>Intervention</th><th>Actions</th></tr>
      </thead>
      <tbody>
        ${rows.map(r => `
          <tr>
            <td><div class="attendance-person"><span class="mini-avatar" style="background:${getAvatarColor(r.name)}">${getInitials(r.name)}</span><div><strong>${r.name}</strong></div></div></td>
            <td>${r.id}</td>
            <td style="text-transform:capitalize">${r.role}</td>
            <td>${r.batch}</td>
            <td>${r.lastSessionDate}</td>
            <td>${r.totalSessions}</td>
            <td>${r.attended}</td>
            <td><span class="attendance-score ${r.attendancePct >= 90 ? 'good' : r.attendancePct >= 75 ? 'warn' : 'risk'}">${r.attendancePct}%</span></td>
            <td>${r.lastStatus}</td>
            <td>${r.intervention}</td>
            <td><button class="btn btn-ghost btn-sm" onclick="showToast('Opening profile for ${r.name}','success')">View</button></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;

  const avgAttendance = Math.round(rows.reduce((sum, row) => sum + row.attendancePct, 0) / (rows.length || 1));
  const atRisk = rows.filter(r => r.attendancePct < 75).length;
  const interventions = rows.filter(r => r.intervention === 'Yes').length;
  const highPerformers = rows.filter(r => r.attendancePct >= 95).length;
  const avgEl = document.getElementById('attendance-kpi-average');
  if (avgEl) avgEl.textContent = avgAttendance + '%';
  const riskEl = document.getElementById('attendance-kpi-risk');
  if (riskEl) riskEl.textContent = atRisk;
  const interventionsEl = document.getElementById('attendance-kpi-interventions');
  if (interventionsEl) interventionsEl.textContent = interventions;
  const highEl = document.getElementById('attendance-kpi-high');
  if (highEl) highEl.textContent = highPerformers;

  const gaugeEl = document.getElementById('attendance-gauge-chart');
  if (gaugeEl) {
    attendanceCharts.gauge = new Chart(gaugeEl, {
      type: 'doughnut',
      data: { datasets: [{ data: [avgAttendance, 100 - avgAttendance], backgroundColor: ['#4CAF50', '#E5E7EB'], borderWidth: 0, circumference: 180, rotation: 270, cutout: '70%' }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { enabled: false } } }
    });
  }

  const trendEl = document.getElementById('attendance-trend-chart');
  if (trendEl) {
    const trendConfig = {
      student: { label: 'Students', data: [82,84,83,86,87,88], borderColor: '#d7ae09', backgroundColor: 'rgba(215,174,9,.12)' },
      staff: { label: 'Staff', data: [89,90,92,91,93,92], borderColor: '#3B82F6', backgroundColor: 'rgba(59,130,246,.08)' },
      tutor: { label: 'Tutors', data: [90,91,92,93,94,94], borderColor: '#10B981', backgroundColor: 'rgba(16,185,129,.08)' }
    };
    const trendDatasets = isRoleSpecific
      ? [trendConfig[selectedRole]]
      : [trendConfig.student, trendConfig.staff, trendConfig.tutor];

    attendanceCharts.trend = new Chart(trendEl, {
      type: 'line',
      data: {
        labels: ['Week 1','Week 2','Week 3','Week 4','Week 5','Week 6'],
        datasets: trendDatasets.map(dataset => ({ ...dataset, fill: true, tension: .35 }))
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } }, scales: { y: { min: 50, max: 100, ticks: { callback: v => v + '%' }, grid: { color: '#FDEEBE' } }, x: { grid: { display: false } } } }
    });
  }

  const getDistribution = (records) => {
    const high = records.filter(r => r.attendancePct >= 90).length;
    const mid = records.filter(r => r.attendancePct >= 75 && r.attendancePct < 90).length;
    const low = records.filter(r => r.attendancePct < 75).length;
    return [high, mid, low];
  };

  const roleEl = document.getElementById('attendance-role-chart');
  if (roleEl) {
    const chartLabels = isRoleSpecific
      ? ['90%+','75-89%','Below 75%']
      : ['Students','Staff','Tutors'];
    const chartData = isRoleSpecific
      ? getDistribution(rows)
      : ['student','staff','tutor'].map(role => {
          const roleRows = rows.filter(r => r.role === role);
          return roleRows.length ? Math.round(roleRows.reduce((s,r)=>s+r.attendancePct,0)/roleRows.length) : 0;
        });
    const chartColors = isRoleSpecific
      ? ['#10B981','#FACC15','#DC2626']
      : ['#d7ae09','#3B82F6','#10B981'];

    attendanceCharts.role = new Chart(roleEl, {
      type: 'bar',
      data: { labels: chartLabels, datasets: [{ data: chartData, backgroundColor: chartColors, borderRadius: 8 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { min: 0, max: 100, ticks: { callback: v => isRoleSpecific ? v : v + '%' }, grid: { color: '#FDEEBE' } }, x: { grid: { display: false } } } }
    });
  }

  const statusCounts = ['Present','Late Arrival','Absent (Sick)'].map(status => rows.filter(r => r.lastStatus === status).length);
  const statusEl = document.getElementById('attendance-status-chart');
  if (statusEl) {
    attendanceCharts.status = new Chart(statusEl, {
      type: 'doughnut',
      data: { labels: ['Present','Late Arrival','Absent'], datasets: [{ data: statusCounts, backgroundColor: ['#10B981','#F59E0B','#DC2626'], borderWidth: 0 }] },
      options: { responsive: true, maintainAspectRatio: false, cutout: '64%', plugins: { legend: { position: 'bottom' } } }
    });
  }

  const studentPieEl = document.getElementById('attendance-student-pie-chart');
  if (studentPieEl) {
    const primaryRecords = isRoleSpecific ? rows : rows.filter(r => r.role === 'student');
    const primaryColors = isRoleSpecific ? ['#10B981','#FACC15','#DC2626'] : ['#10B981','#FACC15','#DC2626'];
    attendanceCharts.studentPie = new Chart(studentPieEl, {
      type: 'doughnut',
      data: { labels: ['90%+','75-89%','Below 75%'], datasets: [{ data: getDistribution(primaryRecords), backgroundColor: primaryColors, borderWidth: 0 }] },
      options: { responsive: true, maintainAspectRatio: false, cutout: '62%', plugins: { legend: { position: 'bottom' } } }
    });
  }

  const tutorPieEl = document.getElementById('attendance-tutor-pie-chart');
  if (tutorPieEl) {
    const secondaryLabels = isRoleSpecific ? ['Intervention Yes','Intervention No'] : ['90%+','75-89%','Below 75%'];
    const secondaryData = isRoleSpecific
      ? [
          rows.filter(r => r.intervention === 'Yes').length,
          rows.filter(r => r.intervention === 'No').length
        ]
      : getDistribution(rows.filter(r => r.role === 'tutor'));
    const secondaryColors = isRoleSpecific
      ? ['#DC2626','#10B981']
      : ['#3B82F6','#93C5FD','#CBD5E1'];
    attendanceCharts.tutorPie = new Chart(tutorPieEl, {
      type: 'doughnut',
      data: { labels: secondaryLabels, datasets: [{ data: secondaryData, backgroundColor: secondaryColors, borderWidth: 0 }] },
      options: { responsive: true, maintainAspectRatio: false, cutout: '62%', plugins: { legend: { position: 'bottom' } } }
    });
  }

  const batchChartEl = document.getElementById('attendance-batch-chart');
  if (batchChartEl) {
    const comparisonGroups = isRoleSpecific
      ? rows.reduce((groups, record) => {
          const statusKey = record.lastStatus === 'Absent (Sick)' ? 'Absent' : record.lastStatus;
          groups[statusKey] = (groups[statusKey] || 0) + 1;
          return groups;
        }, {})
      : rows.reduce((groups, record) => {
          groups[record.batch] = groups[record.batch] || [];
          groups[record.batch].push(record.attendancePct);
          return groups;
        }, {});
    const batchLabels = Object.keys(comparisonGroups);
    const batchData = isRoleSpecific
      ? batchLabels.map(label => comparisonGroups[label])
      : batchLabels.map(label => {
          const source = comparisonGroups[label];
          return source.length ? Math.round(source.reduce((sum, value) => sum + value, 0) / source.length) : 0;
        });
    const batchColors = isRoleSpecific
      ? ['#10B981','#FACC15','#DC2626','#3B82F6']
      : ['#d7ae09','#F59E0B','#3B82F6','#10B981'];

    attendanceCharts.batch = new Chart(batchChartEl, {
      type: 'bar',
      data: { labels: batchLabels, datasets: [{ label: isRoleSpecific ? 'Records' : 'Average Attendance %', data: batchData, backgroundColor: batchColors.slice(0, batchLabels.length), borderRadius: 8 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { min: 0, max: isRoleSpecific ? undefined : 100, ticks: { callback: v => isRoleSpecific ? v : v + '%' }, grid: { color: '#FDEEBE' } }, x: { grid: { display: false } } } }
    });
  }

  const interventionChartEl = document.getElementById('attendance-intervention-chart');
  if (interventionChartEl) {
    attendanceCharts.intervention = new Chart(interventionChartEl, {
      type: 'bar',
      data: {
        labels: ['Intervention Yes','Intervention No','Present','Late Arrival','Absent'],
        datasets: [{
          data: [
            rows.filter(r => r.intervention === 'Yes').length,
            rows.filter(r => r.intervention === 'No').length,
            rows.filter(r => r.lastStatus === 'Present').length,
            rows.filter(r => r.lastStatus === 'Late Arrival').length,
            rows.filter(r => r.lastStatus === 'Absent (Sick)').length,
          ],
          backgroundColor: ['#DC2626','#10B981','#3B82F6','#FACC15','#F87171'],
          borderRadius: 8,
        }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: '#FDEEBE' } }, x: { grid: { display: false } } } }
    });
  }
}

function renderRecentMails() {
  const container = document.getElementById('recent-mails');
  const recent = state.mails.slice(0, 6);
  container.innerHTML = recent.map(m => `
    <div class="mail-item ${m.read?'':'unread'}" onclick="navigateTo('mails'); selectMail(${m.id})">
      <div class="mail-avatar" style="background:${getAvatarColor(m.sender.name)}">${getInitials(m.sender.name)}</div>
      <div class="mail-content">
        <div class="mail-top">
          <span class="mail-sender">${m.sender.name}</span>
          <span class="mail-time">${ago(m.date)}</span>
        </div>
        <div class="mail-subject">${m.subject}</div>
        <div class="mail-preview">${m.body.slice(0,80)}...</div>
        <div class="mail-tags">${m.tags.map(t=>`<span class="mail-tag ${t}">${t}</span>`).join('')}</div>
      </div>
    </div>
  `).join('');
}

function renderActivityFeed() {
  const container = document.getElementById('activity-feed');
  container.innerHTML = state.activities.map(a => `
    <div class="activity-item">
      <div class="activity-dot" style="background:${a.color}"></div>
      <div>
        <div class="activity-text"><strong>${a.person}</strong> ${a.action}</div>
        <div class="activity-time">${ago(a.date)}</div>
      </div>
    </div>
  `).join('');
}

// â”€â”€ Dashboard Charts â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
let dashCharts = {};

function renderDashboardCharts() {
  // Destroy old charts
  Object.values(dashCharts).forEach(c => c.destroy && c.destroy());
  dashCharts = {};

  // 1) Mail volume by department (bar)
  const depts = {};
  state.mails.forEach(m => { const d = m.sender.dept; depts[d] = (depts[d]||0)+1; });
  const deptLabels = Object.keys(depts);
  const deptData = Object.values(depts);
  dashCharts.deptBar = new Chart(document.getElementById('chart-dept-bar'), {
    type: 'bar',
    data: { labels: deptLabels, datasets: [{ label: 'Emails', data: deptData, backgroundColor: '#fdcd0a', borderRadius: 6, barPercentage: .6 }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, grid: { color: '#FFF3B0' } }, x: { grid: { display: false }, ticks: { font: { size: 10 } } } } }
  });

  // 2) Mail category donut
  const cats = {};
  state.mails.forEach(m => m.tags.forEach(t => cats[t]=(cats[t]||0)+1));
  dashCharts.catDonut = new Chart(document.getElementById('chart-cat-donut'), {
    type: 'doughnut',
    data: { labels: Object.keys(cats), datasets: [{ data: Object.values(cats),
      backgroundColor: ['#dc2126','#8B5CF6','#10B981','#3B82F6','#fdcd0a','#4338CA'], borderWidth: 0 }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { font: { size: 10 }, padding: 8 } } },
      cutout: '65%' }
  });
}

// â”€â”€ Mail Page Render â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function renderMails() {
  const container = document.getElementById('mail-list-container');
  let filtered = state.mails;
  if (state.mailFilter === 'unread') filtered = filtered.filter(m => !m.read);
  else if (state.mailFilter === 'starred') filtered = filtered.filter(m => m.starred);
  else if (state.mailFilter === 'urgent') filtered = filtered.filter(m => m.tags.includes('urgent'));
  else if (state.mailFilter === 'board') filtered = filtered.filter(m => m.tags.includes('board'));

  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    filtered = filtered.filter(m => m.subject.toLowerCase().includes(q) || m.sender.name.toLowerCase().includes(q) || m.body.toLowerCase().includes(q));
  }

  // Update counts
  document.getElementById('mail-count').textContent = `${filtered.length} conversations`;

  container.innerHTML = filtered.map(m => `
    <div class="mail-item ${m.read?'':'unread'} ${state.selectedMail===m.id?'selected':''}" onclick="selectMail(${m.id})">
      <input type="checkbox" class="mail-checkbox" onclick="event.stopPropagation()">
      <div class="mail-avatar" style="background:${getAvatarColor(m.sender.name)}">${getInitials(m.sender.name)}</div>
      <div class="mail-content">
        <div class="mail-top">
          <span class="mail-sender">${m.sender.name}</span>
          <span class="mail-time">${ago(m.date)}</span>
        </div>
        <div class="mail-subject">${m.hasAttachment?'<i class="fas fa-paperclip" style="color:var(--gray-400);margin-right:4px"></i>':''}${m.subject}</div>
        <div class="mail-preview">${m.body.slice(0,90)}...</div>
        <div class="mail-tags">
          ${m.tags.map(t=>`<span class="mail-tag ${t}">${t}</span>`).join('')}
          ${m.starred?'<i class="fas fa-star" style="color:#fdcd0a;font-size:11px;margin-left:4px"></i>':''}
        </div>
      </div>
    </div>
  `).join('');

  // If a mail is selected, show detail
  if (state.selectedMail) {
    renderMailDetail(state.mails.find(m => m.id === state.selectedMail));
  } else {
    document.getElementById('mail-detail-pane').innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:var(--gray-400)">
        <i class="fas fa-envelope-open-text" style="font-size:48px;margin-bottom:16px;color:var(--yellow-300)"></i>
        <p style="font-size:14px;font-weight:600">Select a conversation to view</p>
        <p style="font-size:12px">AI-powered summaries and insights will appear here</p>
      </div>`;
  }
}

function selectMail(id) {
  state.selectedMail = id;
  const mail = state.mails.find(m => m.id === id);
  if (mail) mail.read = true;
  renderMails();
}

function renderMailDetail(mail) {
  if (!mail) return;
  const pane = document.getElementById('mail-detail-pane');
  pane.innerHTML = `
    <div class="mail-detail">
      <div class="ai-summary">
        <div class="ai-summary-title"><i class="fas fa-robot"></i> OpenClaw AI Summary</div>
        <div class="ai-summary-text">${mail.aiSummary}</div>
        <div class="ai-summary-chips">
          ${mail.aiKeywords.map(k => `<span class="ai-chip">${k}</span>`).join('')}
        </div>
        <div style="margin-top:10px;display:flex;gap:6px">
          <span class="ai-chip" style="background:${mail.sentiment==='positive'?'var(--green-100)':mail.sentiment==='action-required'?'var(--red-100)':'var(--blue-100)'}; border-color:transparent;">
            <i class="fas fa-${mail.sentiment==='positive'?'smile':mail.sentiment==='action-required'?'exclamation-triangle':'meh'}" style="margin-right:3px"></i>
            ${mail.sentiment}
          </span>
          <span class="ai-chip" style="background:${mail.priority==='high'?'var(--red-100)':mail.priority==='medium'?'#FEF3C7':'var(--green-100)'}; border-color:transparent;">
            Priority: ${mail.priority}
          </span>
          <span class="ai-chip"><i class="fas fa-comment-dots" style="margin-right:3px"></i> ${mail.thread} in thread</span>
        </div>
      </div>
      <div class="mail-detail-header">
        <div>
          <h3>${mail.subject}</h3>
          <div class="mail-detail-meta">
            From: <strong>${mail.sender.name}</strong> &lt;${mail.sender.email}&gt; &nbsp;|&nbsp;
            To: ${mail.recipients.map(r => r.name).join(', ')} &nbsp;|&nbsp;
            ${fmtDate(mail.date)} at ${fmtTime(mail.date)}
          </div>
          <div class="mail-detail-meta">Dept: ${mail.sender.dept} &nbsp;|&nbsp; Role: ${mail.sender.role}</div>
        </div>
        <div style="display:flex;gap:6px">
          <button class="btn btn-ghost btn-sm" title="Star" onclick="toggleStar(${mail.id})"><i class="fas fa-star" style="color:${mail.starred?'#fdcd0a':'var(--gray-300)'}"></i></button>
          <button class="btn btn-ghost btn-sm" title="Archive"><i class="fas fa-archive"></i></button>
          <button class="btn btn-ghost btn-sm" title="Delete"><i class="fas fa-trash"></i></button>
        </div>
      </div>
      <div class="mail-detail-body">
        <p>${mail.body}</p>
        ${mail.hasAttachment ? `
        <div style="margin-top:16px;padding:12px;background:var(--yellow-50);border:1px solid var(--yellow-200);border-radius:8px;display:flex;align-items:center;gap:10px">
          <i class="fas fa-file-pdf" style="font-size:24px;color:var(--red-500)"></i>
          <div>
            <div style="font-size:12px;font-weight:600">${mail.subject.split('â€“')[0].trim()}.pdf</div>
            <div style="font-size:11px;color:var(--gray-400)">PDF Document â€¢ ${randInt(200,2400)} KB</div>
          </div>
          <button class="btn btn-sm btn-secondary" style="margin-left:auto"><i class="fas fa-download"></i> Download</button>
        </div>` : ''}
      </div>
      <div class="mail-detail-actions">
        <button class="btn btn-primary btn-sm" onclick="showToast('Reply sent!','success')"><i class="fas fa-reply"></i> Reply</button>
        <button class="btn btn-secondary btn-sm" onclick="showToast('Forwarded!','success')"><i class="fas fa-share"></i> Forward</button>
        <button class="btn btn-secondary btn-sm" onclick="showToast('Task created from email','success')"><i class="fas fa-tasks"></i> Create Task</button>
        <button class="btn btn-secondary btn-sm" onclick="summarizeAll()"><i class="fas fa-robot"></i> Re-Summarize</button>
      </div>
    </div>
  `;
}

function toggleStar(id) {
  const mail = state.mails.find(m => m.id === id);
  if (mail) { mail.starred = !mail.starred; renderMails(); showToast(mail.starred ? 'Starred!' : 'Unstarred', 'success'); }
}

function summarizeAll() {
  showToast('AI re-analyzing email thread...', '');
  setTimeout(() => showToast('Summary updated with latest context', 'success'), 1500);
}

function setMailFilter(filter) {
  state.mailFilter = filter;
  state.selectedMail = null;
  $$('#page-mails .panel-tab').forEach(t => t.classList.toggle('active', t.dataset.filter === filter));
  renderMails();
}

// â”€â”€ Messages Render â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function renderMessages() {
  const container = document.getElementById('msg-list-container');
  let filtered = state.messages;
  if (state.messageFilter !== 'all') {
    filtered = filtered.filter(m => m.channel === state.messageFilter);
  }

  container.innerHTML = filtered.map(m => `
    <div class="mail-item ${m.read?'':'unread'}">
      <div class="mail-avatar" style="background:${getAvatarColor(m.sender.name)}">${getInitials(m.sender.name)}</div>
      <div class="mail-content">
        <div class="mail-top">
          <span class="mail-sender">${m.sender.name} <span style="font-weight:400;color:var(--gray-400);font-size:11px">in ${m.channel}</span></span>
          <span class="mail-time">${ago(m.date)}</span>
        </div>
        <div class="mail-preview" style="color:var(--gray-600)">${m.text}</div>
        <div style="display:flex;gap:12px;margin-top:6px;font-size:11px;color:var(--gray-400)">
          <span><i class="fas fa-heart" style="color:var(--red-500)"></i> ${m.reactions}</span>
          <span><i class="fas fa-reply"></i> ${m.replies} replies</span>
        </div>
      </div>
    </div>
  `).join('');

  // Message stats
  renderMessageStats();
}

function renderMessageStats() {
  const channels = {};
  state.messages.forEach(m => channels[m.channel] = (channels[m.channel]||0)+1);
  const container = document.getElementById('msg-channel-stats');
  container.innerHTML = Object.entries(channels).sort((a,b)=>b[1]-a[1]).map(([ch, cnt]) => `
    <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--yellow-50);font-size:12px">
      <span style="font-weight:600;color:var(--gray-700)">${ch}</span>
      <span style="background:var(--yellow-100);padding:2px 8px;border-radius:4px;font-weight:700;color:var(--orange-600)">${cnt}</span>
    </div>
  `).join('');
}

function setMessageFilter(channel) {
  state.messageFilter = channel;
  renderMessages();
}

// â”€â”€ Analytics Render â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
let analyticsCharts = {};

function renderAnalytics() {
  Object.values(analyticsCharts).forEach(c => c.destroy && c.destroy());
  analyticsCharts = {};

  // 1) Mail volume over time (line)
  const months = ['Oct','Nov','Dec','Jan','Feb','Mar','Apr'];
  const mailVol = [142, 168, 195, 210, 188, 225, 247];
  const msgVol = [320, 355, 410, 385, 420, 468, 502];
  analyticsCharts.volLine = new Chart(document.getElementById('chart-volume-line'), {
    type: 'line',
    data: {
      labels: months,
      datasets: [
        { label: 'Emails', data: mailVol, borderColor: '#dc2126', backgroundColor: 'rgba(220,33,38,.08)', fill: true, tension: .4, pointRadius: 4, pointBackgroundColor: '#dc2126' },
        { label: 'Messages', data: msgVol, borderColor: '#3B82F6', backgroundColor: 'rgba(59,130,246,.1)', fill: true, tension: .4, pointRadius: 4, pointBackgroundColor: '#3B82F6' },
      ]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top', labels: { font: { size: 11 } } } },
      scales: { y: { beginAtZero: true, grid: { color: '#FFF3B0' } }, x: { grid: { display: false } } } }
  });

  // 2) Sentiment analysis (polar area)
  analyticsCharts.sentiment = new Chart(document.getElementById('chart-sentiment'), {
    type: 'polarArea',
    data: {
      labels: ['Positive', 'Neutral', 'Action Required', 'Urgent', 'Informational'],
      datasets: [{ data: [38, 22, 15, 8, 17], backgroundColor: ['rgba(16,185,129,.6)','rgba(59,130,246,.6)','rgba(253,205,10,.6)','rgba(239,68,68,.6)','rgba(139,92,246,.6)'], borderWidth: 0 }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { font: { size: 10 }, padding: 6 } } } }
  });

  // 3) Top communicators (horizontal bar)
  const topComm = ALL_PEOPLE.slice(0, 10);
  analyticsCharts.topComm = new Chart(document.getElementById('chart-top-communicators'), {
    type: 'bar',
    data: {
      labels: topComm.map(p => p.name.split(' ')[0]),
      datasets: [
        { label: 'Sent', data: topComm.map(() => randInt(15, 55)), backgroundColor: '#fdcd0a', borderRadius: 4, barPercentage: .5 },
        { label: 'Received', data: topComm.map(() => randInt(20, 60)), backgroundColor: '#FFEC85', borderRadius: 4, barPercentage: .5 },
      ]
    },
    options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'top', labels: { font: { size: 10 } } } },
      scales: { x: { beginAtZero: true, grid: { color: '#FFF3B0' } }, y: { grid: { display: false }, ticks: { font: { size: 10 } } } } }
  });

  // 4) Response time distribution (bar)
  analyticsCharts.responseTime = new Chart(document.getElementById('chart-response-time'), {
    type: 'bar',
    data: {
      labels: ['<1h', '1-4h', '4-12h', '12-24h', '24-48h', '>48h'],
      datasets: [{ label: 'Responses', data: [42, 68, 35, 22, 12, 6], backgroundColor: ['#10B981','#34D399','#fdcd0a','#FBBF24','#dc2126','#b90e17'], borderRadius: 6 }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, grid: { color: '#FFF3B0' } }, x: { grid: { display: false } } } }
  });

  // 5) Department interaction heatmap (radar)
  analyticsCharts.deptRadar = new Chart(document.getElementById('chart-dept-radar'), {
    type: 'radar',
    data: {
      labels: ['Programmes','Finance','HR','Field Ops','Partnerships','Tech','M&E','Comms'],
      datasets: [
        { label: 'Emails', data: [85,42,38,72,55,28,48,35], backgroundColor: 'rgba(253,205,10,.15)', borderColor: '#fdcd0a', pointBackgroundColor: '#fdcd0a' },
        { label: 'Messages', data: [92,30,45,88,40,65,52,58], backgroundColor: 'rgba(59,130,246,.2)', borderColor: '#3B82F6', pointBackgroundColor: '#3B82F6' },
      ]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top', labels: { font: { size: 10 } } } },
      scales: { r: { grid: { color: '#FFF3B0' }, pointLabels: { font: { size: 9 } } } } }
  });

  // 6) Weekly activity heatmap (bubble)
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const hours = ['9 AM','10 AM','11 AM','12 PM','1 PM','2 PM','3 PM','4 PM','5 PM'];
  const bubbleData = [];
  days.forEach((d, di) => {
    hours.forEach((h, hi) => {
      bubbleData.push({ x: hi, y: di, r: randInt(2, 14) });
    });
  });
  analyticsCharts.heatBubble = new Chart(document.getElementById('chart-heatmap-bubble'), {
    type: 'bubble',
    data: { datasets: [{
      label: 'Activity',
      data: bubbleData,
      backgroundColor: 'rgba(253,205,10,.5)',
      borderColor: 'rgba(253,205,10,.8)',
    }]},
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { callback: (v) => hours[v] || '', font: { size: 9 } }, grid: { color: '#FFF3B0' } },
        y: { ticks: { callback: (v) => days[v] || '', font: { size: 9 } }, grid: { color: '#FFF3B0' }, reverse: true },
      }
    }
  });

  // Render summary KPIs
  renderAnalyticsKPIs();
}

function renderAnalyticsKPIs() {
  const kpis = document.getElementById('analytics-kpis');
  kpis.innerHTML = `
    <div class="stat-card">
      <div class="stat-icon chart-icon"><i class="fas fa-clock"></i></div>
      <div class="stat-info">
        <h3>2.4h</h3>
        <p>Avg. Response Time</p>
        <div class="trend up"><i class="fas fa-arrow-down"></i> 18% faster</div>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon mail-icon"><i class="fas fa-envelope"></i></div>
      <div class="stat-info">
        <h3>1,375</h3>
        <p>Total Emails (6 months)</p>
        <div class="trend up"><i class="fas fa-arrow-up"></i> 12% increase</div>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon msg-icon"><i class="fas fa-comments"></i></div>
      <div class="stat-info">
        <h3>2,860</h3>
        <p>Total Messages (6 months)</p>
        <div class="trend up"><i class="fas fa-arrow-up"></i> 22% increase</div>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon star-icon"><i class="fas fa-user-check"></i></div>
      <div class="stat-info">
        <h3>94%</h3>
        <p>Staff Engagement Rate</p>
        <div class="trend up"><i class="fas fa-arrow-up"></i> 5% higher</div>
      </div>
    </div>
  `;
}

// â”€â”€ People Directory â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function renderPeople() {
  const container = document.getElementById('people-grid-container');
  const deptColors = {
    'Leadership': { bg: '#FEF3C7', text: '#d7ae09' },
    'Board of Directors': { bg: '#EDE9FE', text: '#7C3AED' },
    'Programmes': { bg: '#D1FAE5', text: '#059669' },
    'Human Resources': { bg: '#FEE2E2', text: '#DC2626' },
    'Finance': { bg: '#DBEAFE', text: '#2563EB' },
    'Partnerships & CSR': { bg: '#FCE7F3', text: '#DB2777' },
    'Technology': { bg: '#CFFAFE', text: '#0891B2' },
    'Monitoring & Evaluation': { bg: '#FEF9C3', text: '#CA8A04' },
    'Communications': { bg: '#E0E7FF', text: '#4338CA' },
    'Field Operations': { bg: '#D1FAE5', text: '#047857' },
    'Training & Capacity': { bg: '#FECACA', text: '#B91C1C' },
    'Fundraising': { bg: '#FBCFE8', text: '#BE185D' },
    'Legal': { bg: '#E5E7EB', text: '#374151' },
    'Administration': { bg: '#FED7AA', text: '#C2410C' },
  };

  container.innerHTML = ALL_PEOPLE.map(p => {
    const dc = deptColors[p.dept] || { bg: '#FEF3C7', text: '#d7ae09' };
    const mailCount = state.mails.filter(m => m.sender.name === p.name).length;
    const msgCount = state.messages.filter(m => m.sender.name === p.name).length;
    return `
      <div class="person-card">
        <div class="person-avatar" style="background:${getAvatarColor(p.name)}">${getInitials(p.name)}</div>
        <h4>${p.name}</h4>
        <div class="person-role">${p.role}</div>
        <div class="person-dept" style="background:${dc.bg};color:${dc.text}">${p.dept}</div>
        <div class="person-stats">
          <div class="person-stat"><div class="val">${mailCount}</div><div class="lbl">Emails</div></div>
          <div class="person-stat"><div class="val">${msgCount}</div><div class="lbl">Messages</div></div>
          <div class="person-stat"><div class="val">${randInt(1,12)}</div><div class="lbl">Tasks</div></div>
        </div>
      </div>
    `;
  }).join('');
}

// â”€â”€ Workspace Board â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function renderWorkspace() {
  const columns = ['todo','in-progress','review','done'];
  const colLabels = { 'todo': 'To Do', 'in-progress': 'In Progress', 'review': 'In Review', 'done': 'Done' };
  const colColors = { 'todo': '#6B7280', 'in-progress': '#3B82F6', 'review': '#fdcd0a', 'done': '#10B981' };

  const board = document.getElementById('workspace-board');
  board.innerHTML = columns.map(col => {
    const tasks = state.tasks.filter(t => t.status === col);
    return `
      <div class="workspace-column" data-status="${col}">
        <div class="workspace-col-header" style="color:${colColors[col]}">
          ${colLabels[col]}
          <span class="col-count">${tasks.length}</span>
        </div>
        <div class="workspace-cards" ondragover="event.preventDefault()" ondrop="handleDrop(event,'${col}')">
          ${tasks.map((t, i) => `
            <div class="ws-card" draggable="true" ondragstart="handleDragStart(event, ${state.tasks.indexOf(t)})">
              <div class="ws-card-title">${t.title}</div>
              <div class="ws-card-meta">
                <div class="ws-card-assignee">
                  <span class="mini-avatar" style="background:${getAvatarColor(t.assignee)}">${getInitials(t.assignee)}</span>
                  ${t.assignee.split(' ')[0]}
                </div>
                <span class="ws-card-priority ${t.priority}">${t.priority}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');
}

let dragIndex = null;
function handleDragStart(e, idx) {
  dragIndex = idx;
  e.dataTransfer.effectAllowed = 'move';
}
function handleDrop(e, status) {
  e.preventDefault();
  if (dragIndex !== null) {
    state.tasks[dragIndex].status = status;
    renderWorkspace();
    showToast(`Task moved to ${status}`, 'success');
    dragIndex = null;
  }
}

// â”€â”€ Home Page Render â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function renderHome() {
  const now = new Date();
  const homeDate = document.getElementById('ceo-home-date');
  if (homeDate) {
    homeDate.textContent = now.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  const mailUnread = state.mails.filter(m => !m.read).length;
  const mailDrafts = Math.max(8, Math.round(state.mails.length * 0.58));
  const msgUnread = state.messages.filter(m => !m.read).length;
  const channelCount = new Set(state.messages.map(m => m.channel)).size;

  const mailUnreadEl = document.getElementById('ceo-mail-unread');
  if (mailUnreadEl) mailUnreadEl.textContent = mailUnread;
  const mailDraftEl = document.getElementById('ceo-mail-drafts');
  if (mailDraftEl) mailDraftEl.textContent = mailDrafts;
  const msgUnreadEl = document.getElementById('ceo-msg-unread');
  if (msgUnreadEl) msgUnreadEl.textContent = msgUnread;
  const msgChannelEl = document.getElementById('ceo-msg-channels');
  if (msgChannelEl) msgChannelEl.textContent = channelCount;

  const financeAlloc = document.getElementById('ceo-fin-alloc');
  if (financeAlloc) financeAlloc.textContent = '₹1.2Cr';
  const financeUsed = document.getElementById('ceo-fin-used');
  if (financeUsed) financeUsed.textContent = '₹0.9Cr';
  const placeRate = document.getElementById('ceo-place-rate');
  if (placeRate) placeRate.textContent = '75% placed rate';
  const attendanceMeter = document.getElementById('ceo-attendance-pct');
  if (attendanceMeter) attendanceMeter.style.width = '88%';

  const mailList = document.getElementById('ceo-mail-list');
  if (mailList) {
    mailList.innerHTML = state.mails.slice(0, 4).map(m => `
      <li>
        <span>${m.sender.name.split(' ')[0]} to ${m.recipients[0]?.name?.split(' ')[0] || 'team'} groups</span>
        <small>${ago(m.date)}</small>
      </li>
    `).join('');
  }

  const msgList = document.getElementById('ceo-message-list');
  if (msgList) {
    msgList.innerHTML = state.messages.filter(m => !m.read).slice(0, 4).map(m => `
      <li>
        <span>${m.sender.name.split(' ')[0]}: ${m.text.slice(0, 34)}...</span>
        <small>${ago(m.date)}</small>
      </li>
    `).join('');
  }
}

let lvCharts = {};

function renderLivelihood() {
  Object.values(lvCharts).forEach(c => c && c.destroy && c.destroy());
  lvCharts = {};

  const totalYouth = document.getElementById('lv-total-youth');
  if (totalYouth) totalYouth.textContent = '28,500';
  const placement = document.getElementById('lv-placement-rate');
  if (placement) placement.textContent = '72%';
  const employers = document.getElementById('lv-employers');
  if (employers) employers.textContent = '460';
  const certified = document.getElementById('lv-certified');
  if (certified) certified.textContent = '18,940';

  const funnel = document.getElementById('lv-funnel');
  if (funnel) {
    funnel.innerHTML = `
      <div class="lv-funnel-row"><span>Enrolled</span><div class="bar" style="width:100%">33</div><small>1,620</small></div>
      <div class="lv-funnel-row"><span>Training</span><div class="bar" style="width:75%">39</div><small>18</small></div>
      <div class="lv-funnel-row"><span>Placement Ready</span><div class="bar" style="width:52%">14</div><small>13</small></div>
      <div class="lv-funnel-row"><span>Placed</span><div class="bar gold" style="width:46%">36</div><small>46.75%</small></div>
    `;
  }

  const recent = document.getElementById('lv-recent-list');
  if (recent) {
    recent.innerHTML = `
      <div class="lv-recent-item"><div class="dot"></div><div><strong>Anita Patel placed at Tata Motors</strong><small>2 mins ago</small></div></div>
      <div class="lv-recent-item"><div class="dot"></div><div><strong>Rahul Kumar completed skill test</strong><small>1 mins ago</small></div></div>
      <div class="lv-recent-item"><div class="dot"></div><div><strong>Rahul Kumar completed Tata Motors</strong><small>7 mins ago</small></div></div>
    `;
  }

  const region = document.getElementById('lv-region-bars');
  if (region) {
    region.innerHTML = `
      <div class="lv-region-row"><span>North</span><small>82%</small><i style="width:82%"></i></div>
      <div class="lv-region-row"><span>West</span><small>91%</small><i style="width:91%"></i></div>
      <div class="lv-region-row"><span>East</span><small>74%</small><i style="width:74%"></i></div>
      <div class="lv-region-row"><span>South</span><small>88%</small><i style="width:88%"></i></div>
    `;
  }

  const skills = document.getElementById('lv-skill-rows');
  if (skills) {
    skills.innerHTML = `
      <div class="lv-skill-row"><span>Cohort '24A</span><div><b style="width:95%">95% Skill Complete</b></div></div>
      <div class="lv-skill-row"><span>Cohort '24B</span><div><b style="width:70%">70% in Assessment</b></div></div>
      <div class="lv-skill-row"><span>Cohort '24C</span><div><b style="width:70%">70% in Assessment</b></div></div>
      <div class="lv-skill-row"><span>Cohort '24D</span><div><b style="width:95%">95% in Completion</b></div></div>
    `;
  }

  const q = ['Q1 FY25','Q2 FY25','Q3 FY25','Q4 FY25','Q1 FY26','Q2 FY26'];

  const outcomesEl = document.getElementById('lv-chart-outcomes');
  if (outcomesEl) {
    lvCharts.outcomes = new Chart(outcomesEl, {
      type: 'line',
      data: {
        labels: q,
        datasets: [
          { label: 'Placement Rate %', data: [61,64,66,68,70,72], borderColor: '#10B981', backgroundColor: 'rgba(16,185,129,.12)', fill: true, tension: .35, pointRadius: 3 },
          { label: 'Training Completion %', data: [74,76,78,79,80,81], borderColor: '#d7ae09', backgroundColor: 'rgba(215,174,9,.1)', fill: true, tension: .35, pointRadius: 3 },
          { label: '3-6M Retention %', data: [62,64,65,67,69,71], borderColor: '#3B82F6', backgroundColor: 'rgba(59,130,246,.1)', fill: true, tension: .35, pointRadius: 3 },
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } }, scales: { y: { min: 50, max: 90, ticks: { callback: v => v + '%' }, grid: { color: '#FDEEBE' } }, x: { grid: { display: false } } } }
    });
  }

  const regionEl = document.getElementById('lv-chart-region');
  if (regionEl) {
    lvCharts.region = new Chart(regionEl, {
      type: 'bar',
      data: {
        labels: ['North','West','East','South'],
        datasets: [
          { label: 'Placement %', data: [82,91,74,88], backgroundColor: ['#FBBF24','#10B981','#F87171','#34D399'], borderRadius: 8 },
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { min: 50, max: 100, ticks: { callback: v => v + '%' }, grid: { color: '#FDEEBE' } }, x: { grid: { display: false } } } }
    });
  }

  const sectorEl = document.getElementById('lv-chart-sector');
  if (sectorEl) {
    lvCharts.sector = new Chart(sectorEl, {
      type: 'doughnut',
      data: {
        labels: ['Retail','Manufacturing','Logistics','Healthcare Support','ITES'],
        datasets: [{ data: [31,24,19,14,12], backgroundColor: ['#d7ae09','#10B981','#3B82F6','#8B5CF6','#F97316'], borderWidth: 0 }]
      },
      options: { responsive: true, maintainAspectRatio: false, cutout: '62%', plugins: { legend: { position: 'right', labels: { font: { size: 11 } } } } }
    });
  }

  const salaryEl = document.getElementById('lv-chart-salary');
  if (salaryEl) {
    lvCharts.salary = new Chart(salaryEl, {
      data: {
        labels: q,
        datasets: [
          { type: 'bar', label: 'Avg Entry Salary (₹K)', data: [17.2,17.6,18.1,18.9,19.8,24.0], backgroundColor: 'rgba(215,174,9,.75)', borderRadius: 6, yAxisID: 'y' },
          { type: 'line', label: 'Retention %', data: [62,64,65,67,69,71], borderColor: '#10B981', backgroundColor: 'rgba(16,185,129,.15)', yAxisID: 'y1', tension: .35, pointRadius: 3 },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' } },
        scales: {
          y: { beginAtZero: true, max: 30, ticks: { callback: v => '₹' + v + 'K' }, grid: { color: '#FDEEBE' } },
          y1: { position: 'right', min: 50, max: 80, ticks: { callback: v => v + '%' }, grid: { drawOnChartArea: false } },
          x: { grid: { display: false } },
        }
      }
    });
  }
}

function renderAdolescent() {
  const total = document.getElementById('ad-total-students');
  if (total) total.textContent = '52,000';
  const attendance = document.getElementById('ad-attendance');
  if (attendance) attendance.textContent = '88%';
  const lifeSkills = document.getElementById('ad-life-skills');
  if (lifeSkills) lifeSkills.textContent = '81%';
  const schools = document.getElementById('ad-schools');
  if (schools) schools.textContent = '1,240';

  const alerts = document.getElementById('ad-priority-alerts');
  if (alerts) {
    alerts.innerHTML = `
      <div class="finance-alert-item warn"><i class="fas fa-school"></i><div><strong>Low attendance:</strong> 14 schools below 75% attendance threshold.</div></div>
      <div class="finance-alert-item info"><i class="fas fa-shield-heart"></i><div><strong>Safeguarding:</strong> 3 districts need refresher sessions this month.</div></div>
      <div class="finance-alert-item good"><i class="fas fa-seedling"></i><div><strong>Positive trend:</strong> Girls participation improved by 6% in Q4.</div></div>
      <div class="finance-alert-item info"><i class="fas fa-book-reader"></i><div><strong>Academic support:</strong> Remedial camp starting next Monday in Bihar cluster.</div></div>
    `;
  }
}

function openDashboardPanel(page, triggerEl) {
  if (triggerEl) {
    triggerEl.classList.add('is-opening');
    const grid = document.getElementById('ceo-panel-grid');
    if (grid) grid.classList.add('is-transitioning');
    setTimeout(() => {
      triggerEl.classList.remove('is-opening');
      if (grid) grid.classList.remove('is-transitioning');
      navigateTo(page);
    }, 360);
    return;
  }
  navigateTo(page);
}

// â”€â”€ Finance Dashboard Render â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
let finCharts = {};
function renderFinance() {
  Object.values(finCharts).forEach(c => c && c.destroy && c.destroy());
  finCharts = {};

  const months = ['Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar'];
  const spent  = [1.8,2.1,1.6,2.3,1.9,2.4,2.0,1.7,1.4,1.8,1.2,0.9].map(v => v * 1e7);
  const budget = spent.map(() => 2.4e7);

  // Monthly expenditure bar
  const mc = document.getElementById('chart-finance-monthly');
  if (mc) finCharts.monthly = new Chart(mc, {
    type: 'bar',
    data: {
      labels: months,
      datasets: [
        { label: 'Expenditure', data: spent,  backgroundColor: '#dc2126', borderRadius: 5, barPercentage: .6 },
        { label: 'Budget',      data: budget, backgroundColor: '#fdcd0a', borderRadius: 5, barPercentage: .6 },
      ]
    },
    options: { responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'top', labels: { font: { size: 10 } } },
        tooltip: { callbacks: { label: ctx => 'â‚¹' + (ctx.parsed.y / 1e7).toFixed(1) + 'Cr' } } },
      scales: { y: { beginAtZero: true, ticks: { callback: v => 'â‚¹' + (v/1e7).toFixed(0)+'Cr' }, grid: { color: '#FFF3B0' } }, x: { grid: { display: false } } } }
  });

  // Funders donut
  const fc = document.getElementById('chart-finance-funders');
  if (fc) finCharts.funders = new Chart(fc, {
    type: 'doughnut',
    data: {
      labels: ['Tata Trusts','Bloomberg Phil.','USAID','Azim Premji','CSR Pool','Govt Grants','Other'],
      datasets: [{ data: [8.2,5.6,4.1,3.8,4.4,3.5,3.0],
        backgroundColor: ['#dc2126','#fdcd0a','#3B82F6','#10B981','#8B5CF6','#06B6D4','#F97316'], borderWidth: 0 }]
    },
    options: { responsive: true, maintainAspectRatio: false, cutout: '62%',
      plugins: { legend: { position: 'right', labels: { font: { size: 10 }, padding: 8 } },
        tooltip: { callbacks: { label: ctx => ctx.label + ': â‚¹' + ctx.parsed.toFixed(1) + 'Cr' } } } }
  });

  // Programme allocation bar
  const pc = document.getElementById('chart-finance-programme');
  if (pc) finCharts.programme = new Chart(pc, {
    type: 'bar',
    data: {
      labels: ['Adolescent\nProg.','Livelihood\nProg.','M&E','Capacity\nBuilding','Admin &\nOverhead','Tech &\nSystems','Partnerships'],
      datasets: [{ label: 'Allocated (â‚¹Cr)', data: [9.2,7.8,1.6,2.1,2.8,1.4,3.5], backgroundColor: '#fdcd0a', borderRadius: 5, barPercentage: .55 },
                 { label: 'Spent (â‚¹Cr)',     data: [7.1,5.4,1.2,1.8,2.6,0.9,2.3], backgroundColor: '#dc2126', borderRadius: 5, barPercentage: .55 }]
    },
    options: { responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'top', labels: { font: { size: 10 } } } },
      scales: { y: { beginAtZero: true, grid: { color: '#FFF3B0' } }, x: { grid: { display: false }, ticks: { font: { size: 9 } } } } }
  });

  // Cumulative utilization line
  const uc = document.getElementById('chart-finance-utilization');
  if (uc) {
    const planned = [8,17,25,33,42,50,58,67,75,83,92,100];
    const actual  = [6,14,21,32,40,52,60,65,72,80,89,null];
    finCharts.utilization = new Chart(uc, {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          { label: 'Planned %',  data: planned, borderColor: '#fdcd0a', backgroundColor: 'rgba(253,205,10,.08)', fill: true, tension: .3, borderDash: [5,3] },
          { label: 'Actual %',   data: actual,  borderColor: '#dc2126', backgroundColor: 'rgba(220,33,38,.08)',  fill: true, tension: .3, pointRadius: 4, pointBackgroundColor: '#dc2126' },
        ]
      },
      options: { responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'top', labels: { font: { size: 10 } } } },
        scales: { y: { min: 0, max: 100, ticks: { callback: v => v + '%' }, grid: { color: '#FFF3B0' } }, x: { grid: { display: false } } } }
    });
  }

  // Transactions table
  const txns = [
    { date: '03 Apr 2026', desc: 'Field Coordinator Salaries â€“ Q4',    dept: 'Field Operations',    type: 'debit',  amount: 42.3 },
    { date: '02 Apr 2026', desc: 'Tata Trusts Grant â€“ Q4 Instalment',  dept: 'Fundraising',         type: 'credit', amount: 180.0 },
    { date: '01 Apr 2026', desc: 'Training Materials â€“ Bihar',         dept: 'Capacity Building',   type: 'debit',  amount: 6.8 },
    { date: '30 Mar 2026', desc: 'Bloomberg Philanthropies Wire',      dept: 'Fundraising',         type: 'credit', amount: 120.0 },
    { date: '28 Mar 2026', desc: 'CRM Platform License Renewal',       dept: 'Technology',          type: 'debit',  amount: 14.5 },
    { date: '26 Mar 2026', desc: 'Community Learning Centre Setup',    dept: 'Programmes',          type: 'debit',  amount: 22.1 },
    { date: '24 Mar 2026', desc: 'Govt Grant â€“ Rajasthan MoU',         dept: 'Partnerships',        type: 'credit', amount: 75.0 },
    { date: '20 Mar 2026', desc: 'Annual Report Print & Distribution', dept: 'Communications',      type: 'debit',  amount: 3.2 },
    { date: '18 Mar 2026', desc: 'USAID â€“ Education Initiative Tranche',dept: 'Fundraising',        type: 'credit', amount: 95.0 },
    { date: '15 Mar 2026', desc: 'Staff Insurance Premium FY 2026',    dept: 'HR & Admin',          type: 'debit',  amount: 18.7 },
  ];
  const txnEl = document.getElementById('finance-transactions');
  if (txnEl) txnEl.innerHTML = `
    <table class="txn-table">
      <thead><tr><th>Date</th><th>Description</th><th>Department</th><th>Type</th><th style="text-align:right">Amount (â‚¹L)</th></tr></thead>
      <tbody>${txns.map(t => `
        <tr>
          <td style="color:var(--gray-400);white-space:nowrap">${t.date}</td>
          <td style="font-weight:600">${t.desc}</td>
          <td><span style="font-size:11px;color:var(--gray-500)">${t.dept}</span></td>
          <td><span class="txn-badge ${t.type}">${t.type === 'credit' ? 'â†‘ Credit' : 'â†“ Debit'}</span></td>
          <td style="text-align:right;font-weight:700;color:${t.type === 'credit' ? 'var(--green-500)' : 'var(--red-500)'}">
            ${t.type === 'credit' ? '+' : 'âˆ’'}â‚¹${t.amount.toFixed(1)}L
          </td>
        </tr>`).join('')}
      </tbody>
    </table>`;

  // Finance alerts
  const alerts = [
    { type: 'warn', icon: 'fa-exclamation-triangle', text: '<strong>Admin overhead</strong> at 94% of quarterly budget. Review non-essential expenses.' },
    { type: 'info', icon: 'fa-info-circle',          text: '<strong>USAID Q2 report</strong> due in 12 days. Finance team action required.' },
    { type: 'good', icon: 'fa-check-circle',         text: '<strong>Adolescent Programme</strong> is 8% under budget â€” funds available for reallocation.' },
    { type: 'warn', icon: 'fa-clock',                text: '<strong>2 donor invoices</strong> pending for over 30 days. Follow-up required.' },
    { type: 'info', icon: 'fa-chart-line',           text: 'FY 2026-27 budget planning cycle opens <strong>15 April</strong>. Dept. heads to submit projections.' },
  ];
  const alertEl = document.getElementById('finance-alerts');
  if (alertEl) alertEl.innerHTML = alerts.map(a => `
    <div class="finance-alert-item ${a.type}">
      <i class="fas ${a.icon}" style="color:${a.type==='warn'?'#B45309':a.type==='good'?'var(--green-500)':'var(--blue-500)'}"></i>
      <span style="font-size:12px;line-height:1.5">${a.text}</span>
    </div>`).join('');
}

// â”€â”€ Students Dashboard Render â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
let stuCharts = {};
function renderStudents() {
  Object.values(stuCharts).forEach(c => c && c.destroy && c.destroy());
  stuCharts = {};

  // Enrolments by region
  const rc = document.getElementById('chart-stu-region');
  if (rc) stuCharts.region = new Chart(rc, {
    type: 'bar',
    data: {
      labels: ['Maharashtra','UP','Bihar','Rajasthan','Telangana','Tamil Nadu','Karnataka','Delhi','MP','Gujarat'],
      datasets: [{ label: 'Enrolments', data: [22400,18900,16200,12800,9600,8400,7200,6800,5900,4800], backgroundColor: '#fdcd0a', borderRadius: 5, barPercentage: .6 }]
    },
    options: { responsive: true, maintainAspectRatio: false, indexAxis: 'y',
      plugins: { legend: { display: false } },
      scales: { x: { beginAtZero: true, grid: { color: '#FFF3B0' }, ticks: { callback: v => (v/1000).toFixed(0)+'K' } }, y: { grid: { display: false }, ticks: { font: { size: 10 } } } } }
  });

  // Programme breakdown donut
  const pc = document.getElementById('chart-stu-programme');
  if (pc) stuCharts.programme = new Chart(pc, {
    type: 'doughnut',
    data: {
      labels: ['Adolescent (Life Skills)','Livelihood (Employment)','Sports for Development','Digital Literacy','Community Learning'],
      datasets: [{ data: [52000,28500,18000,12000,10000], backgroundColor: ['#dc2126','#fdcd0a','#3B82F6','#10B981','#8B5CF6'], borderWidth: 0 }]
    },
    options: { responsive: true, maintainAspectRatio: false, cutout: '60%',
      plugins: { legend: { position: 'right', labels: { font: { size: 10 }, padding: 8 } } } }
  });

  // Yearly growth line
  const gc = document.getElementById('chart-stu-growth');
  if (gc) stuCharts.growth = new Chart(gc, {
    type: 'line',
    data: {
      labels: ['FY19','FY20','FY21','FY22','FY23','FY24','FY25','FY26'],
      datasets: [
        { label: 'Beneficiaries', data: [55000,68000,52000,70000,85000,98000,110000,120000], borderColor: '#dc2126', backgroundColor: 'rgba(220,33,38,.08)', fill: true, tension: .4, pointRadius: 4, pointBackgroundColor: '#dc2126' },
        { label: 'Active Enrolments', data: [42000,51000,38000,54000,68000,76000,79000,84500], borderColor: '#fdcd0a', backgroundColor: 'rgba(253,205,10,.08)', fill: true, tension: .4, pointRadius: 4, pointBackgroundColor: '#fdcd0a' },
      ]
    },
    options: { responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'top', labels: { font: { size: 10 } } } },
      scales: { y: { beginAtZero: true, grid: { color: '#FFF3B0' }, ticks: { callback: v => (v/1000).toFixed(0)+'K' } }, x: { grid: { display: false } } } }
  });

  // Outcome rates bar
  const oc = document.getElementById('chart-stu-outcomes');
  if (oc) stuCharts.outcomes = new Chart(oc, {
    type: 'radar',
    data: {
      labels: ['Enrolment Rate','Attendance','Completion','Job Placement','Income Growth','Life Skills Score'],
      datasets: [
        { label: 'FY 2025-26', data: [89,82,78,72,65,88], backgroundColor: 'rgba(220,33,38,.15)', borderColor: '#dc2126', pointBackgroundColor: '#dc2126' },
        { label: 'FY 2024-25', data: [84,78,72,68,59,82], backgroundColor: 'rgba(253,205,10,.2)',  borderColor: '#fdcd0a', pointBackgroundColor: '#fdcd0a' },
      ]
    },
    options: { responsive: true, maintainAspectRatio: false,
      scales: { r: { min: 0, max: 100, ticks: { callback: v => v+'%', font: { size: 8 } }, grid: { color: '#FFF3B0' }, pointLabels: { font: { size: 9 } } } },
      plugins: { legend: { position: 'top', labels: { font: { size: 10 } } } } }
  });

  // Field status table
  const fieldData = [
    { state: 'Maharashtra', districts: 8,  schools: 280, enrolled: 22400, completion: 81, status: 'active'   },
    { state: 'Uttar Pradesh', districts: 6, schools: 240, enrolled: 18900, completion: 75, status: 'active'  },
    { state: 'Bihar',       districts: 5,  schools: 195, enrolled: 16200, completion: 72, status: 'active'   },
    { state: 'Rajasthan',   districts: 4,  schools: 148, enrolled: 12800, completion: 78, status: 'active'   },
    { state: 'Telangana',   districts: 3,  schools: 112, enrolled: 9600,  completion: 83, status: 'active'   },
    { state: 'Tamil Nadu',  districts: 3,  schools: 98,  enrolled: 8400,  completion: 80, status: 'active'   },
    { state: 'Karnataka',   districts: 2,  schools: 78,  enrolled: 7200,  completion: 76, status: 'review'   },
    { state: 'Delhi',       districts: 2,  schools: 68,  enrolled: 6800,  completion: 85, status: 'active'   },
    { state: 'Madhya Pradesh', districts: 2, schools: 58, enrolled: 5900, completion: 70, status: 'planning' },
    { state: 'Gujarat',     districts: 1,  schools: 42,  enrolled: 4800,  completion: 74, status: 'planning' },
    { state: 'Jharkhand',   districts: 1,  schools: 30,  enrolled: 3200,  completion: 68, status: 'planning' },
    { state: 'Odisha',      districts: 1,  schools: 22,  enrolled: 2100,  completion: 65, status: 'planning' },
  ];
  const ftEl = document.getElementById('students-field-table');
  if (ftEl) ftEl.innerHTML = `
    <table class="field-table">
      <thead><tr><th>State</th><th>Districts</th><th>Schools</th><th>Enrolled</th><th>Completion</th><th>Status</th></tr></thead>
      <tbody>${fieldData.map(r => `
        <tr>
          <td style="font-weight:600">${r.state}</td>
          <td style="color:var(--gray-500)">${r.districts}</td>
          <td style="color:var(--gray-500)">${r.schools}</td>
          <td style="font-weight:700">${r.enrolled.toLocaleString()}</td>
          <td>
            <div style="display:flex;align-items:center;gap:6px">
              <div class="progress-mini"><div class="progress-mini-fill" style="width:${r.completion}%;background:${r.completion>=80?'var(--green-500)':r.completion>=70?'var(--orange-500)':'var(--red-500)'}"></div></div>
              <span style="font-size:11px;font-weight:600">${r.completion}%</span>
            </div>
          </td>
          <td><span class="status-badge ${r.status}">${r.status}</span></td>
        </tr>`).join('')}
      </tbody>
    </table>`;

  // Student alerts
  const stuAlerts = document.getElementById('stu-alerts');
  if (stuAlerts) stuAlerts.innerHTML = [
    { type: 'warn', text: '<strong>Bihar Completion</strong> at 72% â€” below 75% target. Field coordinator review scheduled.' },
    { type: 'good', text: '<strong>Delhi programme</strong> leading at 85% completion â€” sharing best practices nationally.' },
    { type: 'info', text: '<strong>MP & Gujarat</strong> expansion to 3 new districts planned for Q1 FY 2026-27.' },
  ].map(a => `<div class="finance-alert-item ${a.type}"><i class="fas ${a.type==='good'?'fa-check-circle':a.type==='warn'?'fa-exclamation-triangle':'fa-info-circle'}" style="color:${a.type==='good'?'var(--green-500)':a.type==='warn'?'#B45309':'var(--blue-500)'}"></i><span style="font-size:12px;line-height:1.5">${a.text}</span></div>`).join('');
}

// â”€â”€ Magic AI â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const AI_RESPONSES = {
  'budget':    'The current FY 2025-26 total budget is <strong>â‚¹28.4 Crore</strong>. As of April 2026, <strong>68% (â‚¹19.3 Cr)</strong> has been utilized. Adolescent & Livelihood programmes account for 60% of total spend.',
  'finance':   'Finance overview: Total budget â‚¹28.4Cr, spent â‚¹19.3Cr (68%), balance â‚¹9.1Cr. Top funder: Tata Trusts (â‚¹8.2Cr). 24 active funders. Programme cost ratio: 91% â€” well within best practice threshold.',
  'student':   'Currently <strong>1,20,000 beneficiaries</strong> enrolled across 14 states. Active enrolments: 84,500. Programme completion rate: <strong>78%</strong>. Livelihood graduates have a 72% employment rate within 6 months.',
  'enrolment': 'Top states by enrolment: Maharashtra (22,400), UP (18,900), Bihar (16,200), Rajasthan (12,800). Total partner schools: 1,240. 120 new schools added in FY 2025-26.',
  'email':     `You have <strong>${state.mails.filter(m=>!m.read).length} unread emails</strong> and ${state.mails.filter(m=>m.tags.includes('urgent')).length} marked urgent. Most recent from: ${state.mails[0]?.sender?.name || 'â€“'}. Department with most emails: Field Operations.`,
  'urgent':    `There are <strong>${state.mails.filter(m=>m.tags.includes('urgent')).length} urgent emails</strong> needing attention. Subjects include Board Meeting Agenda, CSR Partnership Proposals, and Donor Follow-ups.`,
  'funder':    'Top 5 funders FY 2025-26: 1) Tata Trusts â‚¹8.2Cr Â· 2) Bloomberg Philanthropies â‚¹5.6Cr Â· 3) USAID â‚¹4.1Cr Â· 4) Azim Premji Foundation â‚¹3.8Cr Â· 5) CSR Pool â‚¹4.4Cr.',
  'task':      `Workspace has <strong>${state.tasks.length} tasks</strong> total. ${state.tasks.filter(t=>t.status==='todo').length} To-Do, ${state.tasks.filter(t=>t.status==='in-progress').length} In Progress, ${state.tasks.filter(t=>t.status==='review').length} In Review, ${state.tasks.filter(t=>t.status==='done').length} Done.`,
  'message':   `You have <strong>${state.messages.filter(m=>!m.read).length} unread messages</strong>. Most active channel: #field-ops. Recent highlight: Bihar field visit logistics and Q4 report review are trending topics.`,
  'programme': 'Magic Bus runs 5 core programmes: Adolescent Life Skills (52K enrolled), Livelihood & Employment (28.5K), Sports for Development (18K), Digital Literacy (12K), Community Learning (10K). Total: 1.2L beneficiaries.',
  'impact':    'FY 2025-26 impact so far: 1.2L beneficiaries reached, 84,500 active, 72% employment rate for livelihood graduates. Field operations active across 14 states.',
};

const MAI_RECENT_SEARCHES = [
  'Scholarship for Priya Sharma',
  'Student Priya Sharma',
  'Balance sheet as at 31 March 2024',
  'Budget variance Q3 2025',
  'West Region expenses breakdown',
  'Co Impact project status',
  'Adolescent programme completion rate',
  'Tata Trusts utilization report',
  'Bihar field visit outcome',
  'Urgent emails dashboard',
  'New enrolments: Rajasthan',
  'Livelihood graduates employment',
  'Q4 programme summary',
];

const MAI_DB_UPDATES = [
  { type: 'new',  text: 'Student batch: Bihar Q4 (1,200 enrolled)',           time: '2m ago'  },
  { type: 'edit', text: 'Funder record: Bloomberg â€” revised target â‚¹5.8Cr',   time: '14m ago' },
  { type: 'new',  text: 'Programme: Digital Literacy â€” Maharashtra cohort',    time: '31m ago' },
  { type: 'del',  text: 'Duplicate contact: Ramesh K. (merged)',               time: '1h ago'  },
  { type: 'edit', text: 'Finance: Q3 variance report â€” final approved',        time: '2h ago'  },
  { type: 'new',  text: 'Task assigned: West Region audit follow-up',          time: '3h ago'  },
  { type: 'edit', text: 'People: Jayant Rastogi â€” role updated to CEO',        time: '5h ago'  },
  { type: 'del',  text: 'Old CSR pipeline lead removed (closed FY24)',         time: '1d ago'  },
];

const MAI_AGENTS = {
  'auto':    { label: 'Auto Orchestrator', num: 'AO', color: '#FEF9C3', icon: 'fa-wand-magic-sparkles' },
  'finance': { label: 'Financial Agent',   num: '01', color: '#FEF3C7', icon: 'fa-chart-line' },
  'student': { label: 'Student Agent',     num: '02', color: '#D1FAE5', icon: 'fa-graduation-cap' },
  'email':   { label: 'Email Agent',       num: '03', color: '#DBEAFE', icon: 'fa-envelope' },
  'meeting': { label: 'Meeting Agent',     num: '04', color: '#EDE9FE', icon: 'fa-calendar-check' },
};

let _maiActiveAgent = 'auto';

const MAI_ORCHESTRATION_SCENARIOS = [
  {
    triggers: [
      'scholarship for priya sharma',
      'priya sharma scholarship',
      'show scholarship for priya sharma'
    ],
    workflowTitle: 'Running scholarship eligibility orchestration...',
    steps: [
      { title: 'Intent Classification', detail: 'Detected scholarship request for Priya Sharma with investor impact metrics.', agent: 'auto' },
      { title: 'Multi-Agent Routing', detail: 'Student Agent evaluates academic profile; Financial Agent validates household income and scholarship fit.', agent: 'student' },
      { title: 'Eligibility Query Build', detail: 'Preparing SQL over marks, attendance, household income, and scholarship eligibility rules.', agent: 'student' },
      { title: 'Financial Impact Validation', detail: 'Computing expected fee coverage, family savings, and net support amount.', agent: 'finance' },
      { title: 'Application Recommendation', detail: 'Publishing scholarship recommendation with timelines and submission checklist.', agent: 'auto' },
    ],
    sql: `SELECT s.student_name,
       s.student_id,
       s.region,
       p.completion_pct,
       a.attendance_pct,
       f.household_income_monthly_inr,
       sc.scholarship_name,
       sc.coverage_pct,
       sc.max_award_inr
FROM student_profiles s
JOIN student_programme_status p ON p.student_id = s.student_id
JOIN student_attendance a ON a.student_id = s.student_id
JOIN student_financial_profile f ON f.student_id = s.student_id
JOIN scholarship_catalog sc ON sc.eligibility_band = 'merit_plus_need'
WHERE LOWER(s.student_name) = 'priya sharma'
LIMIT 1;`,
    source: 'postgres://programmes-prod.magicbus.local:5432/impact_warehouse',
    results: [
      ['student_name', 'Priya Sharma'],
      ['region', 'Mumbai Central'],
      ['attendance_pct', '85%'],
      ['completion_pct', '82%'],
      ['monthly_household_income', 'INR 18,500'],
      ['eligible_scholarships', '3'],
    ],
    scholarshipOverview: [
      ['Performance Index', '82/100'],
      ['Attendance', '85%'],
      ['Household Income', 'INR 18,500 / month'],
      ['Need Category', 'Need + Merit (Eligible)'],
      ['Recommended Scholarship', 'Udaan Girls Continuity Scholarship'],
      ['Scholarship Amount', 'INR 30,000 / year'],
      ['Tuition Coverage', '60%'],
      ['Estimated Family Savings', 'INR 2,500 / month'],
      ['Application Open', '15 Apr 2026'],
      ['Last Date to Apply', '05 May 2026'],
      ['Estimated Decision Date', '28 May 2026'],
      ['Docs Required', 'Income proof, marksheet, attendance letter, guardian consent'],
    ],
    scholarshipTable: [
      { name: 'Udaan Girls Continuity Scholarship', amount: 'INR 30,000', coverage: '60%', timeline: 'Apply by 05 May 2026', fit: 'Best Fit' },
      { name: 'City Education Support Grant', amount: 'INR 22,000', coverage: '45%', timeline: 'Apply by 20 May 2026', fit: 'Good Fit' },
      { name: 'Future Scholars Access Fund', amount: 'INR 18,000', coverage: '35%', timeline: 'Apply by 31 May 2026', fit: 'Backup' },
    ],
    metrics: [
      ['Recommended Award', 'INR 30,000'],
      ['Monthly Savings', 'INR 2,500'],
      ['Annual Savings', 'INR 30,000'],
      ['Time to Apply', '30 days'],
    ],
    summary: 'Priya Sharma qualifies for merit-plus-need scholarships. Recommending Udaan Girls Continuity Scholarship to reduce household education burden while improving continuation probability into next academic term.',
    profileAction: {
      label: 'View Profile',
      studentName: 'Priya Sharma',
      page: 'students'
    },
    delays: [1000, 2300, 3900, 5600, 7400],
  },
  {
    triggers: [
      'student priya sharma',
      'show student priya sharma profile',
      'priya sharma profile'
    ],
    workflowTitle: 'Running student profile orchestration workflow...',
    steps: [
      { title: 'Intent Classification', detail: 'Detected student-level profile lookup request for Priya Sharma.', agent: 'auto' },
      { title: 'Agent Routing', detail: 'Routing to Student Agent for learner profile, attendance, and completion history.', agent: 'student' },
      { title: 'PostgreSQL Query Build', detail: 'Preparing SQL joins over student profile, attendance, intervention, and programme status tables.', agent: 'student' },
      { title: 'Data Validation', detail: 'Verifying latest attendance and completion records against cohort-level controls.', agent: 'student' },
      { title: 'Profile Summary', detail: 'Publishing a concise student profile summary with action recommendation.', agent: 'auto' },
    ],
    sql: `SELECT s.student_name,
       s.student_id,
       s.region,
       s.current_programme,
       a.attendance_pct,
       p.completion_pct,
       i.intervention_status
FROM student_profiles s
JOIN student_attendance a ON a.student_id = s.student_id
JOIN student_programme_status p ON p.student_id = s.student_id
LEFT JOIN student_interventions i ON i.student_id = s.student_id
WHERE LOWER(s.student_name) = 'priya sharma'
LIMIT 1;`,
    source: 'postgres://programmes-prod.magicbus.local:5432/impact_warehouse',
    results: [
      ['student_name', 'Priya Sharma'],
      ['student_id', 'MBF-001234'],
      ['region', 'Mumbai Central'],
      ['attendance_pct', '85%'],
      ['completion_pct', '82%'],
      ['intervention_status', 'Monitoring'],
    ],
    profileCard: [
      ['Student Name', 'Priya Sharma'],
      ['Student ID', 'MBF-001234'],
      ['Region', 'Mumbai Central'],
      ['Programme', 'Adolescent Life Skills'],
      ['Attendance', '85%'],
      ['Completion', '82%'],
      ['Risk Level', 'Medium'],
      ['Mentor', 'Ananya Kulkarni'],
    ],
    profileAction: {
      label: 'View Profile',
      studentName: 'Priya Sharma',
      page: 'students'
    },
    metrics: [
      ['Attendance', '85%'],
      ['Completion', '82%'],
      ['Risk', 'Medium'],
      ['Intervention', 'Monitoring'],
    ],
    summary: 'Priya Sharma is progressing with stable attendance and completion; continue mentor-led monitoring to move from medium risk to low risk over the next cycle.',
    delays: [900, 2100, 3600, 5200, 6900],
  },
  {
    triggers: [
      'give me a finance summary and budget utilization for fy 2025 26',
      'finance summary and budget utilization for fy 2025 26'
    ],
    workflowTitle: 'Running finance orchestration workflow...',
    steps: [
      { title: 'Intent Classification', detail: 'Auto Orchestrator detected: finance summary + budget utilization + FY 2025-26.', agent: 'auto' },
      { title: 'Agent Routing', detail: 'Routing task to Financial Agent with investor-summary output format.', agent: 'finance' },
      { title: 'PostgreSQL Query Build', detail: 'Preparing parameterized SQL over budget, utilization, and donor ledgers.', agent: 'finance' },
      { title: 'Data Retrieval & Validation', detail: 'Reading PostgreSQL results and validating totals across finance tables.', agent: 'finance' },
      { title: 'Investor-Ready Synthesis', detail: 'Generating concise summary with utilization, burn pace, and risk flags.', agent: 'auto' },
    ],
    sql: `SELECT b.fiscal_year,
       b.total_budget_inr_cr,
       u.utilized_inr_cr,
       ROUND((u.utilized_inr_cr / NULLIF(b.total_budget_inr_cr, 0)) * 100, 1) AS utilization_pct,
       d.top_donor_name,
       d.top_donor_inr_cr
FROM finance_budget_snapshot b
JOIN finance_utilization_snapshot u ON u.fiscal_year = b.fiscal_year
LEFT JOIN finance_top_donors d ON d.fiscal_year = b.fiscal_year
WHERE b.fiscal_year = 'FY 2025-26'
LIMIT 1;`,
    source: 'postgres://finance-prod.magicbus.local:5432/impact_warehouse',
    results: [
      ['fiscal_year', 'FY 2025-26'],
      ['total_budget_inr_cr', '28.4'],
      ['utilized_inr_cr', '19.3'],
      ['utilization_pct', '68.0%'],
      ['top_donor_name', 'Tata Trusts'],
      ['top_donor_inr_cr', '8.2'],
    ],
    metrics: [
      ['Total Budget', 'INR 28.4 Cr'],
      ['Utilized', 'INR 19.3 Cr'],
      ['Utilization', '68.0%'],
      ['Unspent Balance', 'INR 9.1 Cr'],
    ],
    summary: 'Investor summary: FY 2025-26 utilization is on track at 68.0%, led by programme delivery spend. Current burn pace is healthy for quarter close with Tata Trusts as top donor at INR 8.2 Cr.',
    delays: [1100, 2400, 3900, 5600, 7600],
  },
  {
    triggers: [
      'show balance sheet as at 31 march 2024 vs 31 march 2023',
      'balance sheet as at 31 march 2024',
      'balance sheet 31 march 2024',
      'magic bus balance sheet'
    ],
    workflowTitle: 'Running balance sheet statement workflow...',
    steps: [
      { title: 'Intent Classification', detail: 'Detected request for comparative balance sheet statement.', agent: 'auto' },
      { title: 'Agent Routing', detail: 'Routing to Financial Agent for audited statement retrieval.', agent: 'finance' },
      { title: 'PostgreSQL Query Build', detail: 'Preparing SQL to fetch liabilities and assets for FY-end comparison.', agent: 'finance' },
      { title: 'Statement Validation', detail: 'Validating Assets = Liabilities totals for both periods.', agent: 'finance' },
      { title: 'Board-Ready Formatting', detail: 'Rendering statement output in audited report layout.', agent: 'auto' },
    ],
    sql: `SELECT section,
       line_item,
       amount_2024_lakh,
       amount_2023_lakh
FROM finance_balance_sheet_snapshot
WHERE as_of_date IN ('2024-03-31','2023-03-31')
ORDER BY display_order;`,
    source: 'postgres://finance-prod.magicbus.local:5432/impact_warehouse',
    results: [
      ['statement', 'Balance Sheet'],
      ['currency', 'Indian Rupees (Lakhs)'],
      ['as_of_2024', '31 March 2024'],
      ['as_of_2023', '31 March 2023'],
    ],
    statementTitle: 'Magic Bus India Foundation - Balance Sheet',
    statementSubtitle: 'as at 31 March 2024 (Currency: Indian Rupees in Lakhs)',
    statementRows: [
      { type: 'section', label: 'OWN FUNDS AND LIABILITIES' },
      { type: 'subsection', label: 'Own Funds' },
      { type: 'item', label: 'Membership Fund', y2024: '0.02', y2023: '0.02' },
      { type: 'item', label: 'Reserves and Surplus', y2024: '3,673.94', y2023: '3,063.93' },
      { type: 'total', label: 'Total Own Funds', y2024: '3,673.96', y2023: '3,063.95' },
      { type: 'subsection', label: 'Non-current liabilities' },
      { type: 'item', label: 'Other long term liabilities', y2024: '10.74', y2023: '10.39' },
      { type: 'item', label: 'Long-term provisions', y2024: '582.67', y2023: '426.97' },
      { type: 'total', label: 'Total Non-current liabilities', y2024: '593.41', y2023: '437.36' },
      { type: 'subsection', label: 'Current liabilities' },
      { type: 'item', label: 'Trade Payables', y2024: '-', y2023: '-' },
      { type: 'item', label: 'Due to micro and small enterprises', y2024: '-', y2023: '-' },
      { type: 'item', label: 'Due to other than micro and small enterprises', y2024: '818.32', y2023: '672.64' },
      { type: 'item', label: 'Other current liabilities', y2024: '5,758.44', y2023: '3,004.43' },
      { type: 'item', label: 'Short-term provisions', y2024: '158.22', y2023: '125.79' },
      { type: 'total', label: 'Total Current liabilities', y2024: '6,734.98', y2023: '3,802.86' },
      { type: 'grand', label: 'TOTAL - OWN FUNDS AND LIABILITIES', y2024: '11,002.35', y2023: '7,304.17' },
      { type: 'section', label: 'ASSETS' },
      { type: 'subsection', label: 'Non-current assets' },
      { type: 'item', label: 'Property, Plant & Equipment - Tangible assets', y2024: '1,554.21', y2023: '1,333.34' },
      { type: 'item', label: 'Intangible assets', y2024: '380.58', y2023: '357.33' },
      { type: 'item', label: 'Long-term loans and advances', y2024: '281.85', y2023: '144.47' },
      { type: 'total', label: 'Total Non-current assets', y2024: '2,216.64', y2023: '1,835.14' },
      { type: 'subsection', label: 'Current assets' },
      { type: 'item', label: 'Cash and bank balances', y2024: '7,655.97', y2023: '4,179.56' },
      { type: 'item', label: 'Short-term loans and advances', y2024: '1,097.70', y2023: '1,203.14' },
      { type: 'item', label: 'Other current assets', y2024: '32.04', y2023: '86.32' },
      { type: 'total', label: 'Total Current assets', y2024: '8,785.71', y2023: '5,469.03' },
      { type: 'grand', label: 'TOTAL - ASSETS', y2024: '11,002.35', y2023: '7,304.17' },
    ],
    metrics: [
      ['Total Assets (2024)', '11,002.35'],
      ['Total Assets (2023)', '7,304.17'],
      ['YoY Growth', '+50.6%'],
      ['Balance Check', 'Matched'],
    ],
    summary: 'The comparative balance sheet is structurally balanced for both years, with significant growth in reserves and current assets as of 31 March 2024.',
    delays: [1000, 2300, 3900, 5500, 7300],
  },
  {
    triggers: ['budget variance q3 2025'],
    workflowTitle: 'Running budget variance workflow...',
    steps: [
      { title: 'Intent Classification', detail: 'Detected finance variance analysis request for Q3 2025.', agent: 'auto' },
      { title: 'Agent Routing', detail: 'Assigning Financial Agent for budget vs actual variance extraction.', agent: 'finance' },
      { title: 'Variance Query Build', detail: 'Preparing SQL to compare approved budgets and actual spend by cost center.', agent: 'finance' },
      { title: 'Validation', detail: 'Validating deviations above threshold and reconciling ledger totals.', agent: 'finance' },
      { title: 'Executive Summary', detail: 'Publishing variance highlights and corrective action pointers.', agent: 'auto' },
    ],
    sql: `SELECT cost_center,
       budget_inr_lakh,
       actual_inr_lakh,
       ROUND(actual_inr_lakh - budget_inr_lakh, 1) AS variance_inr_lakh,
       ROUND(((actual_inr_lakh - budget_inr_lakh) / NULLIF(budget_inr_lakh, 0)) * 100, 1) AS variance_pct
FROM finance_q3_variance_2025
ORDER BY ABS(actual_inr_lakh - budget_inr_lakh) DESC
LIMIT 5;`,
    source: 'postgres://finance-prod.magicbus.local:5432/impact_warehouse',
    results: [
      ['largest_overrun', 'Field Ops +12.4%'],
      ['largest_underspend', 'Digital Programs -7.1%'],
      ['net_variance', '+INR 1.6 Cr'],
      ['variance_flagged_centers', '4'],
    ],
    metrics: [
      ['Q3 Budget', 'INR 7.2 Cr'],
      ['Q3 Actual', 'INR 7.8 Cr'],
      ['Net Variance', '+8.3%'],
      ['Centers Flagged', '4'],
    ],
    summary: 'Variance is concentrated in Field Operations and travel-heavy clusters; mitigation actions recommended for Q4 procurement and staffing plans.',
    delays: [1000, 2200, 3600, 5100, 6900],
  },
  {
    triggers: ['west region expenses breakdown'],
    workflowTitle: 'Running regional expense orchestration...',
    steps: [
      { title: 'Intent Classification', detail: 'Detected regional finance analysis request: West Region.', agent: 'auto' },
      { title: 'Multi-Agent Routing', detail: 'Using Financial Agent for spend extraction and Student Agent for programme context.', agent: 'finance' },
      { title: 'Spend Aggregation', detail: 'Querying category-wise expenses for Maharashtra and Gujarat clusters.', agent: 'finance' },
      { title: 'Outcome Correlation', detail: 'Linking spend categories with beneficiary and completion indicators.', agent: 'student' },
      { title: 'Regional Summary', detail: 'Producing combined finance + impact narrative for leadership.', agent: 'auto' },
    ],
    sql: `SELECT expense_category,
       SUM(amount_inr_lakh) AS spend_inr_lakh,
       ROUND(SUM(amount_inr_lakh) * 100.0 / SUM(SUM(amount_inr_lakh)) OVER (), 1) AS share_pct
FROM finance_region_expenses
WHERE fiscal_year = 'FY 2025-26'
  AND region = 'West'
GROUP BY expense_category
ORDER BY spend_inr_lakh DESC;`,
    source: 'postgres://finance-prod.magicbus.local:5432/impact_warehouse',
    results: [
      ['top_category', 'Programme Delivery (41.3%)'],
      ['operations_share', '27.8%'],
      ['admin_share', '11.4%'],
      ['beneficiaries_supported', '32,400'],
    ],
    metrics: [
      ['West Spend', 'INR 8.9 Cr'],
      ['Programme Share', '41.3%'],
      ['Completion Rate', '79%'],
      ['Cost per Beneficiary', 'INR 2,747'],
    ],
    summary: 'West region spend is efficient relative to outcome volume; programme-delivery-heavy allocation is driving stronger completion trends.',
    delays: [1100, 2400, 3900, 5600, 7400],
  },
  {
    triggers: ['co impact project status'],
    workflowTitle: 'Running project status orchestration...',
    steps: [
      { title: 'Intent Classification', detail: 'Detected donor project status query for Co Impact.', agent: 'auto' },
      { title: 'Multi-Agent Routing', detail: 'Student Agent pulls programme milestones; Financial Agent checks budget utilization.', agent: 'student' },
      { title: 'Milestone Fetch', detail: 'Reading implementation milestones and district-level completion status.', agent: 'student' },
      { title: 'Funding Health Check', detail: 'Validating committed vs utilized grant amounts in donor ledger.', agent: 'finance' },
      { title: 'Donor Summary', detail: 'Building concise update for donor-facing review.', agent: 'auto' },
    ],
    sql: `SELECT p.project_name,
       p.milestones_completed,
       p.milestones_total,
       f.committed_inr_cr,
       f.utilized_inr_cr
FROM donor_projects p
JOIN donor_finance f ON f.project_id = p.project_id
WHERE LOWER(p.project_name) = 'co impact';`,
    source: 'postgres://grants-prod.magicbus.local:5432/donor_warehouse',
    results: [
      ['project', 'Co Impact'],
      ['milestone_progress', '18/22'],
      ['commitment', 'INR 4.5 Cr'],
      ['utilization', 'INR 3.1 Cr (68.9%)'],
    ],
    metrics: [
      ['Milestones Complete', '81.8%'],
      ['Utilization', '68.9%'],
      ['Districts Active', '11'],
      ['Next Review', 'May 2026'],
    ],
    summary: 'Co Impact project remains on track with strong milestone velocity and healthy grant burn; two delayed districts require focused implementation support.',
    delays: [1000, 2300, 3800, 5400, 7100],
  },
  {
    triggers: [
      'adolescent programme completion rate',
      'show students at risk and programme completion rates by region',
      'students at risk and programme completion rates by region',
      'show students at risk and program completion rates by region',
      'students at risk and program completion rates by region'
    ],
    workflowTitle: 'Running student-risk and regional completion workflow...',
    steps: [
      { title: 'Intent Classification', detail: 'Detected request for at-risk students and region-wise completion rates.', agent: 'auto' },
      { title: 'Agent Routing', detail: 'Routing to Student Agent for student-risk and regional performance analysis.', agent: 'student' },
      { title: 'Cohort Query Build', detail: 'Preparing SQL across Mumbai office regions with learner-level risk markers.', agent: 'student' },
      { title: 'Data Validation', detail: 'Cross-checking risk flags with attendance, completion, and intervention logs.', agent: 'student' },
      { title: 'Programme Summary', detail: 'Compiling named student watchlist and region completion table for review.', agent: 'auto' },
    ],
    sql: `SELECT office_region,
       learner_name,
       attendance_pct,
       completion_status,
       risk_level,
       intervention_flag
FROM adolescent_programme_records
WHERE fiscal_year = 'FY 2025-26'
  AND city = 'Mumbai'
ORDER BY risk_level DESC, attendance_pct ASC;`,
    source: 'postgres://programmes-prod.magicbus.local:5432/impact_warehouse',
    results: [
      ['overall_completion_mumbai', '79.6%'],
      ['students_flagged_at_risk', '12'],
      ['high_risk_students', '5'],
      ['regions_covered', '5'],
    ],
    atRiskStudents: [
      ['Aarav Shaikh', 'Dharavi', 'High', '61%'],
      ['Pooja More', 'Kurla', 'High', '64%'],
      ['Rizwan Khan', 'Andheri East', 'Medium', '71%'],
      ['Sneha Jadhav', 'Chembur', 'Medium', '73%'],
      ['Karan Patil', 'Mumbai Central', 'High', '66%'],
    ],
    regionTable: [
      { region: 'Mumbai Central', enrolled: 420, atRisk: 3, completion: '82%' },
      { region: 'Andheri East', enrolled: 390, atRisk: 2, completion: '80%' },
      { region: 'Kurla', enrolled: 360, atRisk: 3, completion: '76%' },
      { region: 'Chembur', enrolled: 340, atRisk: 2, completion: '78%' },
      { region: 'Dharavi', enrolled: 410, atRisk: 2, completion: '82%' },
    ],
    metrics: [
      ['Completion Rate', '79.6%'],
      ['At-Risk Students', '12'],
      ['High-Risk Cases', '5'],
      ['Regions Reporting', '5'],
    ],
    summary: 'Mumbai office regions show stable completion overall, with risk concentrated in Kurla and Dharavi clusters; intervention plans are active for all named high-risk students.',
    delays: [900, 2000, 3400, 4900, 6600],
  },
  {
    triggers: ['tata trusts utilization report'],
    workflowTitle: 'Running donor utilization workflow...',
    steps: [
      { title: 'Intent Classification', detail: 'Detected donor utilization report request for Tata Trusts.', agent: 'auto' },
      { title: 'Multi-Agent Routing', detail: 'Financial Agent compiles utilization; Meeting Agent formats report-ready digest.', agent: 'finance' },
      { title: 'Utilization Query Build', detail: 'Preparing SQL for donor tranche-wise utilization and remaining balance.', agent: 'finance' },
      { title: 'Narrative Packaging', detail: 'Meeting Agent formats highlights for investor and donor review deck.', agent: 'meeting' },
      { title: 'Report Summary', detail: 'Publishing donor utilization snapshot with risk indicators.', agent: 'auto' },
    ],
    sql: `SELECT donor_name,
       tranche,
       committed_inr_cr,
       utilized_inr_cr,
       ROUND(utilized_inr_cr * 100.0 / NULLIF(committed_inr_cr,0), 1) AS utilization_pct
FROM donor_utilization
WHERE donor_name = 'Tata Trusts'
  AND fiscal_year = 'FY 2025-26'
ORDER BY tranche;`,
    source: 'postgres://finance-prod.magicbus.local:5432/impact_warehouse',
    results: [
      ['donor', 'Tata Trusts'],
      ['committed', 'INR 8.2 Cr'],
      ['utilized', 'INR 5.6 Cr'],
      ['utilization_pct', '68.3%'],
    ],
    metrics: [
      ['Commitment', 'INR 8.2 Cr'],
      ['Utilized', 'INR 5.6 Cr'],
      ['Balance', 'INR 2.6 Cr'],
      ['Compliance', 'On Track'],
    ],
    summary: 'Tata Trusts utilization is aligned to plan with no compliance deviation; next tranche drawdown remains feasible in Q1 FY 2026-27.',
    delays: [1000, 2200, 3700, 5300, 7000],
  },
  {
    triggers: ['bihar field visit outcome'],
    workflowTitle: 'Running field outcome orchestration...',
    steps: [
      { title: 'Intent Classification', detail: 'Detected Bihar field visit outcome request.', agent: 'auto' },
      { title: 'Multi-Agent Routing', detail: 'Student Agent retrieves field outcomes; Meeting Agent compiles visit minutes.', agent: 'student' },
      { title: 'Field Data Query Build', detail: 'Preparing SQL for attendance, completion, and issue logs in Bihar clusters.', agent: 'student' },
      { title: 'Action Extraction', detail: 'Meeting Agent extracts agreed actions and owners from visit notes.', agent: 'meeting' },
      { title: 'Outcome Summary', detail: 'Publishing action-oriented field visit summary for leadership.', agent: 'auto' },
    ],
    sql: `SELECT district,
       attendance_pct,
       completion_pct,
       key_issue,
       action_owner
FROM field_visit_outcomes
WHERE state = 'Bihar'
  AND visit_quarter = 'Q4 FY25'
ORDER BY completion_pct ASC;`,
    source: 'postgres://ops-prod.magicbus.local:5432/field_warehouse',
    results: [
      ['districts_reviewed', '5'],
      ['attendance_avg', '74%'],
      ['completion_avg', '72%'],
      ['critical_actions', '3'],
    ],
    metrics: [
      ['District Coverage', '5/5'],
      ['Attendance', '74%'],
      ['Completion', '72%'],
      ['Action Owners Assigned', '100%'],
    ],
    summary: 'Bihar visit outcomes indicate operational stabilization with three priority interventions already assigned and tracked.',
    delays: [1000, 2200, 3600, 5100, 6800],
  },
  {
    triggers: ['urgent emails dashboard'],
    workflowTitle: 'Running urgent-email orchestration...',
    steps: [
      { title: 'Intent Classification', detail: 'Detected urgent communications monitoring request.', agent: 'auto' },
      { title: 'Multi-Agent Routing', detail: 'Email Agent retrieves urgent inbox events; Meeting Agent groups response actions.', agent: 'email' },
      { title: 'Inbox Query Build', detail: 'Preparing SQL over urgent-tagged messages and SLA response times.', agent: 'email' },
      { title: 'Escalation Mapping', detail: 'Meeting Agent maps unresolved threads to owners and deadlines.', agent: 'meeting' },
      { title: 'Ops Summary', detail: 'Publishing urgent-email dashboard summary with escalation risk.', agent: 'auto' },
    ],
    sql: `SELECT sender_dept,
       COUNT(*) AS urgent_threads,
       ROUND(AVG(response_time_min), 1) AS avg_response_min,
       COUNT(*) FILTER (WHERE status = 'unresolved') AS unresolved
FROM email_urgent_threads
WHERE created_at >= NOW() - INTERVAL '30 days'
GROUP BY sender_dept
ORDER BY urgent_threads DESC;`,
    source: 'postgres://collab-prod.magicbus.local:5432/comms_warehouse',
    results: [
      ['urgent_threads', String(state.mails.filter(m => m.tags.includes('urgent')).length)],
      ['avg_response_time', '47 min'],
      ['unresolved', '5'],
      ['top_source', 'Field Operations'],
    ],
    metrics: [
      ['Urgent Threads', String(state.mails.filter(m => m.tags.includes('urgent')).length)],
      ['Unread Urgent', String(state.mails.filter(m => !m.read && m.tags.includes('urgent')).length)],
      ['Avg Response', '47 min'],
      ['SLA Breach Risk', 'Medium'],
    ],
    summary: 'Urgent communications are manageable with concentrated volume in field operations; five unresolved threads need immediate ownership confirmation.',
    delays: [900, 2000, 3400, 5000, 6700],
  },
  {
    triggers: ['new enrolments rajasthan', 'new enrollments rajasthan'],
    workflowTitle: 'Running enrolment growth workflow...',
    steps: [
      { title: 'Intent Classification', detail: 'Detected Rajasthan enrolment growth query.', agent: 'auto' },
      { title: 'Agent Routing', detail: 'Routing to Student Agent for enrolment trend analysis.', agent: 'student' },
      { title: 'Trend Query Build', detail: 'Preparing SQL for district-wise enrolments and quarter-over-quarter growth.', agent: 'student' },
      { title: 'Data Validation', detail: 'Checking latest field uploads and duplicate learner records.', agent: 'student' },
      { title: 'Growth Summary', detail: 'Generating Rajasthan enrolment summary with expansion recommendations.', agent: 'auto' },
    ],
    sql: `SELECT district,
       enrolments_q3,
       enrolments_q4,
       ROUND((enrolments_q4 - enrolments_q3) * 100.0 / NULLIF(enrolments_q3,0), 1) AS growth_pct
FROM student_enrolment_trends
WHERE state = 'Rajasthan'
ORDER BY growth_pct DESC;`,
    source: 'postgres://programmes-prod.magicbus.local:5432/impact_warehouse',
    results: [
      ['state', 'Rajasthan'],
      ['new_enrolments_q4', '1,480'],
      ['qoq_growth', '+11.6%'],
      ['top_district', 'Jaipur'],
    ],
    metrics: [
      ['Q4 Enrolments', '1,480'],
      ['QoQ Growth', '+11.6%'],
      ['Active Districts', '4'],
      ['Data Freshness', 'Last sync 2h ago'],
    ],
    summary: 'Rajasthan enrolments continue upward momentum with strongest traction in Jaipur and Kota clusters.',
    delays: [900, 1900, 3200, 4700, 6400],
  },
  {
    triggers: ['livelihood graduates employment'],
    workflowTitle: 'Running graduate employment orchestration...',
    steps: [
      { title: 'Intent Classification', detail: 'Detected livelihood graduate employment outcome request.', agent: 'auto' },
      { title: 'Multi-Agent Routing', detail: 'Student Agent fetches placement outcomes; Financial Agent computes wage indicators.', agent: 'student' },
      { title: 'Placement Query Build', detail: 'Preparing SQL for placement rate, retention, and sector distribution.', agent: 'student' },
      { title: 'Wage & Cost Correlation', detail: 'Financial Agent evaluates salary progression and cost-per-placement.', agent: 'finance' },
      { title: 'Employment Summary', detail: 'Publishing employability snapshot for leadership and investors.', agent: 'auto' },
    ],
    sql: `SELECT cohort,
       placement_rate_pct,
       retention_6m_pct,
       avg_entry_salary_inr,
       cost_per_placement_inr
FROM livelihood_employment_outcomes
WHERE fiscal_year = 'FY 2025-26'
ORDER BY cohort;`,
    source: 'postgres://livelihood-prod.magicbus.local:5432/impact_warehouse',
    results: [
      ['placement_rate', '72%'],
      ['retention_6m', '71%'],
      ['avg_entry_salary', 'INR 19,800'],
      ['cost_per_placement', 'INR 13,400'],
    ],
    metrics: [
      ['Placement Rate', '72%'],
      ['6M Retention', '71%'],
      ['Avg Entry Salary', 'INR 19.8K'],
      ['Cost / Placement', 'INR 13.4K'],
    ],
    summary: 'Livelihood outcomes remain strong with stable retention and improving salary curve, supporting sustained ROI narrative.',
    delays: [1000, 2200, 3600, 5200, 7000],
  },
  {
    triggers: ['q4 programme summary'],
    workflowTitle: 'Running quarterly programme orchestration...',
    steps: [
      { title: 'Intent Classification', detail: 'Detected quarter-close programme summary request (Q4).', agent: 'auto' },
      { title: 'Multi-Agent Routing', detail: 'Student Agent gathers programme KPIs; Financial Agent adds spend and utilization context.', agent: 'student' },
      { title: 'KPI Query Build', detail: 'Preparing SQL for enrolment, completion, and placement KPIs by programme.', agent: 'student' },
      { title: 'Financial Overlay', detail: 'Financial Agent computes burn rate and programme cost ratios.', agent: 'finance' },
      { title: 'Executive Narrative', detail: 'Auto Orchestrator composes board-ready Q4 summary.', agent: 'auto' },
    ],
    sql: `SELECT programme,
       enrolments,
       completion_pct,
       placement_pct,
       spend_inr_cr,
       utilization_pct
FROM q4_programme_summary
WHERE fiscal_year = 'FY 2025-26'
ORDER BY spend_inr_cr DESC;`,
    source: 'postgres://impact-prod.magicbus.local:5432/executive_warehouse',
    results: [
      ['beneficiaries_reached', '120,000'],
      ['completion_avg', '78%'],
      ['employment_rate', '72%'],
      ['q4_utilization', '69%'],
    ],
    metrics: [
      ['Beneficiaries', '120K'],
      ['Completion', '78%'],
      ['Livelihood Placement', '72%'],
      ['Q4 Utilization', '69%'],
    ],
    summary: 'Q4 programme performance is healthy with strong coverage and stable cost discipline; targeted district interventions can improve lagging cohorts.',
    delays: [1000, 2200, 3700, 5300, 7100],
  },
];

function normalizeMaiPrompt(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function getMaiOrchestrationScenario(text) {
  const q = normalizeMaiPrompt(text);
  return MAI_ORCHESTRATION_SCENARIOS.find(s => s.triggers.some(trigger => q.includes(trigger)));
}

function buildMaiOrchestrationBubble(scenario, stepIndex, elapsedMs) {
  const statusesHtml = scenario.steps.map((step, idx) => {
    const state = idx < stepIndex ? 'done' : idx === stepIndex ? 'active' : 'pending';
    const stateLabel = state === 'done' ? 'Done' : state === 'active' ? 'Running' : 'Queued';
    const agentMeta = MAI_AGENTS[step.agent] || MAI_AGENTS.auto;
    return `
      <div class="mai-orch-step ${state}">
        <div class="mai-orch-step-head">
          <span class="mai-orch-step-title">${idx + 1}. ${step.title}</span>
          <span class="mai-orch-step-state">${stateLabel}</span>
        </div>
        <div class="mai-orch-step-detail">${step.detail}</div>
        <div class="mai-orch-step-agent"><i class="fas ${agentMeta.icon}"></i>${agentMeta.label}</div>
      </div>`;
  }).join('');

  const chainAgents = [];
  ['auto', ...scenario.steps.map(step => step.agent).filter(Boolean)].forEach(agentKey => {
    if (!chainAgents.includes(agentKey)) chainAgents.push(agentKey);
  });
  const chainHtml = chainAgents.map(agentKey => {
    const meta = MAI_AGENTS[agentKey] || MAI_AGENTS.auto;
    return `<span class="mai-orch-agent-chip"><i class="fas ${meta.icon}"></i>${meta.label}</span>`;
  }).join('<i class="fas fa-arrow-right mai-orch-chain-arrow"></i>');

  const sqlHtml = stepIndex >= 2 && scenario.sql ? `
    <div class="mai-orch-block">
      <div class="mai-orch-block-title"><i class="fas fa-database"></i> PostgreSQL Query Plan</div>
      <pre class="mai-sql-block">${scenario.sql}</pre>
      <div class="mai-orch-meta">Source: ${scenario.source || 'postgres://magicbus.local:5432/warehouse'}</div>
    </div>` : '';

  const resultHtml = stepIndex >= 3 && scenario.results?.length ? `
    <div class="mai-orch-block">
      <div class="mai-orch-block-title"><i class="fas fa-table"></i> Retrieved Result Snapshot</div>
      ${scenario.results.map(([k, v]) => `<div class="mai-orch-result-row"><span>${k}</span><strong>${v}</strong></div>`).join('')}
    </div>` : '';

  const studentRiskHtml = stepIndex >= 3 && scenario.atRiskStudents?.length ? `
    <div class="mai-orch-block">
      <div class="mai-orch-block-title"><i class="fas fa-user-shield"></i> At-Risk Student Watchlist</div>
      <div class="mai-orch-student-list">
        ${scenario.atRiskStudents.map(([name, region, risk, completion]) => `
          <div class="mai-orch-student-row">
            <strong>${name}</strong>
            <span>${region}</span>
            <span>${risk} Risk</span>
            <span>${completion} completion</span>
          </div>
        `).join('')}
      </div>
    </div>` : '';

  const regionTableHtml = stepIndex >= scenario.steps.length - 1 && scenario.regionTable?.length ? `
    <div class="mai-orch-block">
      <div class="mai-orch-block-title"><i class="fas fa-location-dot"></i> Completion Rate by Mumbai Office Region</div>
      <div class="mai-orch-region-wrap">
        <table class="mai-orch-region-table">
          <thead>
            <tr>
              <th>Region</th>
              <th>Enrolled</th>
              <th>At Risk</th>
              <th>Completion</th>
            </tr>
          </thead>
          <tbody>
            ${scenario.regionTable.map(row => `
              <tr>
                <td>${row.region}</td>
                <td>${row.enrolled}</td>
                <td>${row.atRisk}</td>
                <td><strong>${row.completion}</strong></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>` : '';

  const statementHtml = stepIndex >= scenario.steps.length - 1 && scenario.statementRows?.length ? `
    <div class="mai-orch-block mai-fin-statement-block">
      <div class="mai-fin-statement-title">${scenario.statementTitle || 'Balance Sheet'}</div>
      <div class="mai-fin-statement-subtitle">${scenario.statementSubtitle || ''}</div>
      <div class="mai-fin-statement-wrap">
        <table class="mai-fin-statement-table">
          <thead>
            <tr>
              <th>Particulars</th>
              <th>31 March 2024</th>
              <th>31 March 2023</th>
            </tr>
          </thead>
          <tbody>
            ${scenario.statementRows.map(row => `
              <tr class="mai-fin-row ${row.type || 'item'}">
                <td>${row.label}</td>
                <td>${row.y2024 || ''}</td>
                <td>${row.y2023 || ''}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>` : '';

  const profileCardHtml = stepIndex >= scenario.steps.length - 1 && scenario.profileCard?.length ? `
    <div class="mai-orch-block">
      <div class="mai-orch-block-title"><i class="fas fa-id-card"></i> Student Profile Snapshot</div>
      <div class="mai-profile-card">
        ${scenario.profileCard.map(([label, value]) => `
          <div class="mai-profile-row">
            <span>${label}</span>
            <strong>${value}</strong>
          </div>
        `).join('')}
      </div>
    </div>` : '';

  const scholarshipOverviewHtml = stepIndex >= scenario.steps.length - 1 && scenario.scholarshipOverview?.length ? `
    <div class="mai-orch-block">
      <div class="mai-orch-block-title"><i class="fas fa-hand-holding-dollar"></i> Scholarship Eligibility Overview</div>
      <div class="mai-scholarship-overview">
        ${scenario.scholarshipOverview.map(([label, value]) => `
          <div class="mai-scholarship-row">
            <span>${label}</span>
            <strong>${value}</strong>
          </div>
        `).join('')}
      </div>
    </div>` : '';

  const scholarshipTableHtml = stepIndex >= scenario.steps.length - 1 && scenario.scholarshipTable?.length ? `
    <div class="mai-orch-block">
      <div class="mai-orch-block-title"><i class="fas fa-table-list"></i> Scholarship Options</div>
      <div class="mai-scholarship-wrap">
        <table class="mai-scholarship-table">
          <thead>
            <tr>
              <th>Scholarship</th>
              <th>Amount</th>
              <th>Coverage</th>
              <th>Timeline</th>
              <th>Recommendation</th>
            </tr>
          </thead>
          <tbody>
            ${scenario.scholarshipTable.map(item => `
              <tr>
                <td>${item.name}</td>
                <td>${item.amount}</td>
                <td>${item.coverage}</td>
                <td>${item.timeline}</td>
                <td><span class="mai-scholarship-fit ${item.fit.toLowerCase().replace(/\s+/g,'-')}">${item.fit}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>` : '';

  const summaryHtml = stepIndex >= scenario.steps.length - 1 ? `
    <div class="mai-orch-summary">
      ${(scenario.metrics || []).map(([label, value]) => `<div class="mai-orch-metric"><span>${label}</span><strong>${value}</strong></div>`).join('')}
    </div>
    <div class="mai-orch-investor-note">
      <strong>Investor summary:</strong> ${scenario.summary}
    </div>` : '';

  const profileActionHtml = stepIndex >= scenario.steps.length - 1 && scenario.profileAction ? `
    <div class="mai-orch-action-row">
      <button class="mai-orch-action-btn" onclick="openMaiStudentProfile('${scenario.profileAction.studentName}', '${scenario.profileAction.page || 'students'}')">
        <i class="fas fa-user"></i>${scenario.profileAction.label || 'View Profile'}
      </button>
    </div>` : '';

  const finalStepIndex = scenario.steps.length - 1;
  const currentAgent = MAI_AGENTS[(scenario.steps[Math.min(stepIndex, finalStepIndex)] || {}).agent || 'auto'] || MAI_AGENTS.auto;

  return `
    <div class="mai-msg-avatar" style="background:${currentAgent.color};color:#555;font-size:10px;font-weight:800">${currentAgent.num || 'AO'}</div>
    <div class="mai-msg-bubble mai-orch-wrap">
      <div class="mai-agent-label"><i class="fas fa-diagram-project"></i>Agent Orchestration</div>
      <div class="mai-orch-chain">${chainHtml}</div>
      <div class="mai-orch-headline">${scenario.workflowTitle}</div>
      <div class="mai-orch-runtime">Elapsed: ${(elapsedMs / 1000).toFixed(1)}s</div>
      <div class="mai-orch-steps">${statusesHtml}</div>
      ${sqlHtml}
      ${resultHtml}
      ${studentRiskHtml}
      ${regionTableHtml}
      ${statementHtml}
      ${profileCardHtml}
      ${scholarshipOverviewHtml}
      ${scholarshipTableHtml}
      ${summaryHtml}
      ${profileActionHtml}
    </div>`;
}

function runMaiOrchestrationDemo(messages, typingId, scenario) {
  const checkpoints = scenario.steps.map((_, idx) => idx);
  const delays = scenario.delays || checkpoints.map((_, idx) => 1000 + (idx * 1500));
  const startTime = Date.now();
  const finalStepIndex = scenario.steps.length - 1;

  checkpoints.forEach((stepIndex, idx) => {
    setTimeout(() => {
      const typingEl = document.getElementById(typingId);
      if (!typingEl) return;

      const activeAgent = (scenario.steps[stepIndex] || {}).agent || 'auto';
      _maiActiveAgent = activeAgent;
      const agentSelect = document.getElementById('mai-agent-select');
      if (agentSelect && MAI_AGENTS[activeAgent]) agentSelect.value = activeAgent;
      updateMaiAgentStatus();

      typingEl.innerHTML = buildMaiOrchestrationBubble(scenario, stepIndex, Date.now() - startTime);
      messages.scrollTop = messages.scrollHeight;

      if (stepIndex === finalStepIndex) {
        _maiActiveAgent = 'auto';
        if (agentSelect) agentSelect.value = 'auto';
        updateMaiAgentStatus();
      }
    }, delays[idx]);
  });
}

function openMagicAI() {
  const root = document.getElementById('magicai-root');
  if (!root) return;
  root.classList.add('open');
  renderMaiSidebar();
  // Set date
  const dateEl = document.getElementById('mai-date');
  if (dateEl) dateEl.textContent = new Date().toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
  // Update status
  updateMaiAgentStatus();
  // Show welcome, hide messages
  const welcome  = document.getElementById('mai-welcome');
  const messages = document.getElementById('mai-messages');
  if (welcome)  welcome.style.display = 'flex';
  if (messages) { messages.style.display = 'none'; messages.innerHTML = ''; }
  setTimeout(() => document.getElementById('mai-input')?.focus(), 500);
}

function closeMagicAI() {
  const root = document.getElementById('magicai-root');
  if (root) root.classList.remove('open');
}

function clearMagicAI() {
  const messages = document.getElementById('mai-messages');
  const welcome  = document.getElementById('mai-welcome');
  if (messages) { messages.innerHTML = ''; messages.style.display = 'none'; }
  if (welcome)  welcome.style.display = 'flex';
  document.getElementById('mai-input')?.focus();
}

function renderMaiSidebar() {
  const recentList = document.getElementById('mai-recent-list');
  if (recentList) {
    recentList.innerHTML = MAI_RECENT_SEARCHES.map(s =>
      `<div class="mai-recent-item" onclick="sendMaiSuggestion('${s}')">
         <i class="fas fa-search"></i>${s}
       </div>`
    ).join('');
  }
  const dbList = document.getElementById('mai-db-list');
  if (dbList) {
    dbList.innerHTML = MAI_DB_UPDATES.map(u =>
      `<div class="mai-db-item">
         <span class="mai-db-badge ${u.type}">${u.type.toUpperCase()}</span>
         <span class="mai-db-text">${u.text}</span>
         <span class="mai-db-time">${u.time}</span>
       </div>`
    ).join('');
  }
}

function selectMaiAgent(el) {
  document.querySelectorAll('.mai-agent-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  _maiActiveAgent = el.dataset.agent;
  const sel = document.getElementById('mai-agent-select');
  if (sel) sel.value = _maiActiveAgent;
  updateMaiAgentStatus();
}

function updateMaiAgentStatus() {
  const sel = document.getElementById('mai-agent-select');
  if (sel && sel.value) {
    _maiActiveAgent = sel.value;
    document.querySelectorAll('.mai-agent-card').forEach(c => {
      c.classList.toggle('selected', c.dataset.agent === _maiActiveAgent);
    });
  }
  const pill = document.getElementById('mai-status-pill');
  if (!pill) return;
  const agent = MAI_AGENTS[_maiActiveAgent];
  pill.innerHTML = `<i class="fas fa-circle" style="color:#22C55E;font-size:8px;margin-right:5px;"></i>${agent ? agent.label : 'AI'} · Online`;
}

function maiKeyDown(e) {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMagicAIMessage(); }
}

function maiAutoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}

function sendMaiSuggestion(text) {
  const input = document.getElementById('mai-input');
  if (input) { input.value = text; sendMagicAIMessage(); }
}

function buildMaiStudentProfileDashboard(studentName) {
  const displayName = studentName || 'Priya Sharma';
  const asOfDate = '05 Apr 2026';

  return `
    <div class="mai-student-view">
      <div class="mai-student-view-head">
        <div class="mai-student-head-kicker">Student Profile View | Powered by Magic Bus AI</div>
        <h3>Student Profile Overview: <span>${displayName}</span></h3>
        <p>Data as of ${asOfDate}</p>
      </div>

      <div class="mai-student-grid-top">
        <div class="mai-student-card profile">
          <img class="mai-student-photo" src="girl-student-avatar.svg" alt="Student profile photo">
          <div>
            <h4>${displayName}</h4>
            <div class="mai-student-meta">ID: MBF-001234</div>
            <div class="mai-student-meta">Grade: 9th B</div>
            <div class="mai-student-meta">Age: 14</div>
            <div class="mai-student-meta">Contact: +91 9876543210</div>
            <div class="mai-student-meta">School: St. Jude's High School</div>
          </div>
        </div>

        <div class="mai-student-card progress">
          <h5>Overall Progress Summary</h5>
          <div class="mai-student-kpi">78% <small>| Green Indicator</small></div>
          <svg class="mai-mini-spark" viewBox="0 0 140 46" preserveAspectRatio="none" aria-hidden="true">
            <polyline points="0,34 18,20 34,24 50,14 66,18 84,8 102,15 118,12 140,2"></polyline>
          </svg>
          <div class="mai-student-trend">Trend: Term-on-Term</div>
        </div>

        <div class="mai-student-card attendance">
          <h5>Attendance Snapshot</h5>
          <div class="mai-student-kpi">85% <small>| Green | Present: 42/50 sessions</small></div>
          <div class="mai-attendance-donut" style="--pct:85"><span>85%</span></div>
        </div>
      </div>

      <div class="mai-student-grid-main">
        <div class="mai-student-card span-2">
          <h5>Academic Breakdown</h5>
          <div class="mai-bar-grid">
            <div class="mai-bar-item"><b style="height:82%"></b><span>Math</span><em>82</em></div>
            <div class="mai-bar-item"><b style="height:75%"></b><span>Science</span><em>75</em></div>
            <div class="mai-bar-item"><b style="height:80%"></b><span>Language</span><em>80</em></div>
            <div class="mai-bar-item"><b style="height:65%"></b><span>Social</span><em>65</em></div>
          </div>
        </div>

        <div class="mai-student-card">
          <h5>Risk & Intervention Log</h5>
          <ul class="mai-student-list">
            <li><i class="fas fa-triangle-exclamation"></i> ALERT: Low attendance in Math (resolved)</li>
            <li><i class="fas fa-note-sticky"></i> Tutor note: Completed Student Story session</li>
            <li><i class="fas fa-people-roof"></i> Action planned: Parent outreach done</li>
          </ul>
        </div>
      </div>

      <div class="mai-student-grid-bottom">
        <div class="mai-student-card">
          <h5>Milestones & Achievements</h5>
          <ul class="mai-student-list compact">
            <li><i class="fas fa-trophy"></i> Top Performer: Math | Q1</li>
            <li><i class="fas fa-calendar-check"></i> Perfect Attendance: Sept</li>
          </ul>
        </div>
        <div class="mai-student-card">
          <h5>Family & Support</h5>
          <ul class="mai-student-list compact">
            <li><i class="fas fa-user"></i> Father: Ravi Sharma</li>
            <li><i class="fas fa-phone"></i> Contact: +91 9876543210</li>
          </ul>
        </div>
        <div class="mai-student-card">
          <h5>Intervention Activity Feed</h5>
          <ul class="mai-student-list compact">
            <li><i class="fas fa-circle-dot"></i> 11:08 - Mentor interaction completed</li>
            <li><i class="fas fa-circle-dot"></i> 11:38 - Parent call and follow-up logged</li>
          </ul>
        </div>
      </div>
    </div>`;
}

function openMaiStudentProfile(studentName, page) {
  const messages = document.getElementById('mai-messages');
  const welcome = document.getElementById('mai-welcome');
  if (!messages) return;

  if (welcome) welcome.style.display = 'none';
  messages.style.display = 'flex';

  _maiActiveAgent = 'student';
  const agentSelect = document.getElementById('mai-agent-select');
  if (agentSelect) agentSelect.value = 'student';
  updateMaiAgentStatus();

  const typingId = 'mai-profile-typing-' + Date.now();
  messages.innerHTML += `
    <div class="mai-msg" id="${typingId}">
      <div class="mai-msg-avatar" style="background:${MAI_AGENTS.student.color};color:#555;font-size:11px">02</div>
      <div class="mai-typing">
        <div class="mai-typing-dot"></div>
        <div class="mai-typing-dot"></div>
        <div class="mai-typing-dot"></div>
      </div>
    </div>`;
  messages.scrollTop = messages.scrollHeight;

  setTimeout(() => {
    const typingEl = document.getElementById(typingId);
    if (!typingEl) return;
    typingEl.innerHTML = `
      <div class="mai-msg-avatar" style="background:${MAI_AGENTS.student.color};color:#555;font-size:10px;font-weight:800">02</div>
      <div class="mai-msg-bubble mai-orch-wrap">
        <div class="mai-agent-label"><i class="fas fa-graduation-cap"></i>Student Agent</div>
        ${buildMaiStudentProfileDashboard(studentName)}
      </div>`;
    messages.scrollTop = messages.scrollHeight;

    _maiActiveAgent = 'auto';
    if (agentSelect) agentSelect.value = 'auto';
    updateMaiAgentStatus();
  }, 900);
}

function sendMagicAIMessage() {
  const input   = document.getElementById('mai-input');
  const welcome = document.getElementById('mai-welcome');
  const messages = document.getElementById('mai-messages');
  if (!input || !messages) return;
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  input.style.height = '';

  // Switch to messages view
  if (welcome)  welcome.style.display = 'none';
  messages.style.display = 'flex';

  const agent = MAI_AGENTS[_maiActiveAgent] || MAI_AGENTS['auto'];

  // User bubble
  messages.innerHTML += `
    <div class="mai-msg mai-msg-user">
      <div class="mai-msg-avatar">JR</div>
      <div class="mai-msg-bubble">${text}</div>
    </div>`;

  // Typing indicator
  const typingId = 'mai-typing-' + Date.now();
  messages.innerHTML += `
    <div class="mai-msg" id="${typingId}">
      <div class="mai-msg-avatar" style="background:${agent.color};color:#555;font-size:11px">${_maiActiveAgent}</div>
      <div class="mai-typing">
        <div class="mai-typing-dot"></div>
        <div class="mai-typing-dot"></div>
        <div class="mai-typing-dot"></div>
      </div>
    </div>`;
  messages.scrollTop = messages.scrollHeight;

  const orchestrationScenario = getMaiOrchestrationScenario(text);
  if (orchestrationScenario) {
    runMaiOrchestrationDemo(messages, typingId, orchestrationScenario);
    return;
  }

  // Find response
  const q = text.toLowerCase();
  let reply = 'I can help with <strong>Finance</strong>, <strong>Students</strong>, <strong>Emails</strong>, <strong>Tasks</strong>, <strong>Messages</strong>, <strong>Funders</strong>, or <strong>Programmes</strong>. Try asking something specific!';
  for (const [key, resp] of Object.entries(AI_RESPONSES)) {
    if (q.includes(key)) { reply = resp; break; }
  }

  setTimeout(() => {
    const typingEl = document.getElementById(typingId);
    if (typingEl) {
      typingEl.innerHTML = `
        <div class="mai-msg-avatar" style="background:${agent.color};color:#555;font-size:10px;font-weight:800">${agent.num || 'AI'}</div>
        <div class="mai-msg-bubble">
          <div class="mai-agent-label"><i class="fas ${agent.icon}"></i>${agent.label}</div>
          ${reply}
        </div>`;
    }
    messages.scrollTop = messages.scrollHeight;
  }, 900 + Math.random() * 400);
}

// Alias for backward compatibility (Home page quick action)
const toggleChatbot = openMagicAI;

// â”€â”€ Settings â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function renderSettings() {
  // Settings are static HTML, just wire up toggles
  $$('.toggle').forEach(t => {
    t.onclick = () => { t.classList.toggle('on'); showToast('Setting updated', 'success'); };
  });
}

// â”€â”€ Compose Modal â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function openCompose() {
  document.getElementById('compose-modal').classList.add('show');
  // Populate recipients
  const sel = document.getElementById('compose-to');
  sel.innerHTML = ALL_PEOPLE.map(p => `<option value="${p.email}">${p.name} (${p.role})</option>`).join('');
}
function closeCompose() {
  document.getElementById('compose-modal').classList.remove('show');
}
function sendCompose() {
  closeCompose();
  showToast('Email sent successfully!', 'success');
}

// â”€â”€ Search â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function handleSearch(e) {
  state.searchQuery = e.target.value;
  if (state.currentPage === 'mails') renderMails();
}

// â”€â”€ Init â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
document.addEventListener('DOMContentLoaded', () => {
  // Nav clicks
  $$('.nav-item').forEach(n => {
    n.addEventListener('click', () => navigateTo(n.dataset.page));
  });

  // Search
  $('#global-search').addEventListener('input', handleSearch);

  // Hamburger
  const hamburger = $('.hamburger');
  if (hamburger) hamburger.addEventListener('click', () => $('.sidebar').classList.toggle('open'));

  // Update sidebar badges
  const badgeMails = document.getElementById('badge-mails');
  if (badgeMails) badgeMails.textContent = state.mails.filter(m => !m.read).length;
  const badgeMsgs = document.getElementById('badge-msgs');
  if (badgeMsgs) badgeMsgs.textContent = state.messages.filter(m => !m.read).length;

  // Initial render
  navigateTo('home');

  // Auto-refresh activity every 30s
  setInterval(() => {
    if (state.currentPage === 'dashboard') {
      state.activities.unshift({
        person: pick(ALL_PEOPLE).name,
        action: pick(['sent a new email','updated a task','posted a message','uploaded a document','completed a review']),
        color: pick(AVATAR_COLORS),
        date: new Date(),
      });
      state.activities = state.activities.slice(0, 15);
      renderActivityFeed();
    }
  }, 30000);
});
