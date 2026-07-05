// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
    backToTop.classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    backToTop.classList.remove('visible');
  }
  updateActiveLink();
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  const isOpen = navLinks.classList.contains('open');
  spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px,5px)' : '';
  spans[1].style.opacity = isOpen ? '0' : '1';
  spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px,-5px)' : '';
});
document.querySelectorAll('.nav-link').forEach(l => {
  l.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
  });
});

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const html = document.documentElement;
const saved = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', saved);
themeIcon.className = saved === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  themeIcon.className = next === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
});

// ===== REVEAL ON SCROLL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
function updateActiveLink() {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.remove('active');
    if (l.getAttribute('href') === '#' + current) l.classList.add('active');
  });
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ===== TYPING EFFECT =====
const tagline = document.querySelector('.hero-tagline');
if (tagline) {
  const text = 'Building scalable web applications and cloud-powered solutions';
  tagline.textContent = '';
  let i = 0;
  function type() {
    if (i < text.length) { tagline.textContent += text[i++]; setTimeout(type, 28); }
  }
  setTimeout(type, 900);
}

// ===== CASE STUDY MODAL =====
const caseStudies = {
  kisan: {
    tag: 'Full-Stack · MERN + AWS',
    title: 'Smart Kisan Mitra — Case Study',
    problem: 'Indian farmers lacked a unified digital platform for real-time weather data, crop advice, and secure account management — limiting their ability to make data-driven decisions.',
    solution: 'Built a production-ready MERN web app with role-based JWT authentication securing 8+ API endpoints (user + admin roles). Integrated a third-party Weather API for real-time farm data. Deployed on AWS with environment-based config management.',
    impact: [
      'JWT-secured REST API with 8+ protected routes across user and admin roles',
      'Live weather data fetched from third-party API and surfaced in dashboard',
      'Deployed on AWS — publicly accessible via custom URL',
      'Modular Express.js architecture enabling easy feature extension'
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'AWS', 'REST API', 'Weather API'],
    live: 'https://smart-kisan-mitra.vercel.app',
    github: 'https://github.com/akhand471'
  },
  slack: {
    tag: 'Full-Stack · Real-Time',
    title: 'Slack Clone — Case Study',
    problem: 'Real-time communication platforms require complex WebSocket architecture, performant database schemas, and secure session management — challenging to implement at production quality.',
    solution: 'Built an end-to-end messaging platform using Socket.IO for real-time communication, with public channels, direct messaging, and live user status indicators. Designed and optimised a NoSQL MongoDB schema for users, channels, and message history with fast retrieval.',
    impact: [
      'Real-time bidirectional communication via WebSockets (Socket.IO)',
      'Public channels + private DM with live online/offline status',
      'Optimised MongoDB schema for fast message retrieval at scale',
      'Hashed passwords + session management for secure authentication'
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'WebSockets', 'JWT'],
    live: null,
    github: 'https://github.com/akhand471'
  },
  aws: {
    tag: 'Cloud · AWS Architecture',
    title: 'AWS Dynamic Website Hosting — Case Study',
    problem: 'Hosting a scalable, secure, and cost-effective dynamic website on cloud infrastructure requires deep knowledge of AWS networking, compute, storage, and security services.',
    solution: 'Architected and deployed a full dynamic website using EC2 (t2.micro) for compute, S3 for static asset hosting, Route 53 for DNS routing, and IAM + VPC for security. Applied AWS best practices for cost optimisation and resilience.',
    impact: [
      'Configured EC2 with proper security groups and key-pair access',
      'S3 bucket for static assets with lifecycle policies',
      'Route 53 DNS configuration for custom domain routing',
      'IAM roles and VPC networking applied for least-privilege security'
    ],
    tech: ['EC2', 'S3', 'Route 53', 'IAM', 'VPC', 'Security Groups', 'AWS CLI'],
    live: null,
    github: 'https://github.com/akhand471'
  },
  nexuschat: {
    tag: 'Full-Stack · Real-Time · WebRTC',
    title: 'NexusChat — Case Study',
    problem: 'Building a production-quality real-time messaging platform requires complex WebSocket architecture, WebRTC signalling for voice/video, a scalable relational schema, and a smooth UX — all in a single deployable unit.',
    solution: 'Built a full-stack messaging app with Socket.IO for real-time events, PeerJS (WebRTC) for voice/video calls, Prisma + PostgreSQL for a relational schema covering channels, DMs, threads, and reactions. Integrated an AI chat assistant and shipped the whole stack with Docker Compose for one-command local startup.',
    impact: [
      'Real-time messaging, typing indicators, and online presence via Socket.IO',
      'Voice and video calls using WebRTC (PeerJS) — peer-to-peer in-browser',
      'Channels, threads, DMs, emoji reactions, and file uploads (react-dropzone)',
      'AI assistant integration for in-chat help',
      'Fully Dockerised — frontend + backend + DB + Redis in one compose file'
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'Socket.IO', 'WebRTC', 'PostgreSQL', 'Prisma', 'Docker', 'Zustand', 'Tailwind CSS'],
    live: null,
    github: 'https://github.com/akhand471/nexuschat'
  },
  devtrack: {
    tag: 'Frontend · Productivity · Analytics',
    title: 'DevTrack — Case Study',
    problem: 'Developers preparing for technical interviews often lack a structured way to track progress across DSA, Core CS, and Tech Stack topics — leading to uneven preparation and missed weak spots.',
    solution: 'Built a comprehensive productivity dashboard that lets developers log study sessions by category (DSA / Core CS / Tech Stack), track goals, visualise a GitHub-style activity heatmap, and receive personalised recommendations based on their performance data.',
    impact: [
      'Study session logging with category, topic, platform, and duration tracking',
      'Weekly and cumulative analytics with visual progress charts (Chart.js)',
      'GitHub-style coding heatmap for consistency visualisation',
      'Performance vs. target comparison with personalised next-step recommendations',
      'Responsive React SPA — works across desktop and mobile'
    ],
    tech: ['React', 'JavaScript', 'CSS3', 'Chart.js', 'localStorage'],
    live: 'https://dev-track-theta.vercel.app',
    github: 'https://github.com/akhand471/DevTrack'
  }
};

// Inject modal HTML
const modalHTML = `
<div class="modal-overlay" id="caseModal">
  <div class="modal-box">
    <button class="modal-close" id="modalClose"><i class="fas fa-times"></i></button>
    <div class="modal-tag" id="modalTag"></div>
    <h2 class="modal-title" id="modalTitle"></h2>
    <div class="modal-section">
      <h4>🎯 Problem</h4>
      <p id="modalProblem"></p>
    </div>
    <div class="modal-section">
      <h4>⚙️ Solution</h4>
      <p id="modalSolution"></p>
    </div>
    <div class="modal-section">
      <h4>📈 Impact & Key Features</h4>
      <ul id="modalImpact"></ul>
    </div>
    <div class="modal-section">
      <h4>🛠 Tech Stack</h4>
      <div class="modal-tech" id="modalTech"></div>
    </div>
    <div class="modal-links" id="modalLinks"></div>
  </div>
</div>`;
document.body.insertAdjacentHTML('beforeend', modalHTML);

const modal = document.getElementById('caseModal');
document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

function openModal(key) {
  const d = caseStudies[key];
  if (!d) return;
  document.getElementById('modalTag').textContent = d.tag;
  document.getElementById('modalTitle').textContent = d.title;
  document.getElementById('modalProblem').textContent = d.problem;
  document.getElementById('modalSolution').textContent = d.solution;
  document.getElementById('modalImpact').innerHTML = d.impact.map(i => `<li>${i}</li>`).join('');
  document.getElementById('modalTech').innerHTML = d.tech.map(t => `<span>${t}</span>`).join('');
  let links = '';
  if (d.live) links += `<a href="${d.live}" target="_blank" class="btn btn-primary btn-xs"><i class="fas fa-external-link-alt"></i> Live Demo</a>`;
  links += `<a href="${d.github}" target="_blank" class="btn btn-ghost btn-xs"><i class="fab fa-github"></i> GitHub</a>`;
  document.getElementById('modalLinks').innerHTML = links;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.case-study-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    openModal(btn.dataset.project);
  });
});
