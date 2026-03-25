// LOADER
const loader = document.getElementById('loader');
const loaderProgress = document.getElementById('loader-progress');
let progress = 0;
const loadInterval = setInterval(() => {
  progress += Math.random() * 15;
  if (progress >= 100) { progress = 100; clearInterval(loadInterval); setTimeout(() => loader.classList.add('done'), 300); }
  loaderProgress.style.width = progress + '%';
}, 100);

// CURSOR
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mx = 0, my = 0, fx = 0, fy = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cursor.style.left = mx+'px'; cursor.style.top = my+'px'; });
(function animFol(){ fx+=(mx-fx)*.12; fy+=(my-fy)*.12; follower.style.left=fx+'px'; follower.style.top=fy+'px'; requestAnimationFrame(animFol); })();
document.querySelectorAll('a,button,.cert-card,.proj-card,.skill-box,.ach-card').forEach(el=>{
  el.addEventListener('mouseenter',()=>{ cursor.style.transform='translate(-50%,-50%) scale(2)'; follower.style.opacity='.3'; });
  el.addEventListener('mouseleave',()=>{ cursor.style.transform='translate(-50%,-50%) scale(1)'; follower.style.opacity='.5'; });
});

// NAV SCROLL + ACTIVE
const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 140) current = s.id; });
  navLinks.forEach(l => { l.classList.remove('active'); if (l.getAttribute('href') === '#' + current) l.classList.add('active'); });
});

// HAMBURGER
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobClose = document.getElementById('mob-close');
function toggleMenu(open) {
  mobileMenu.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
  const spans = hamburger.querySelectorAll('span');
  if (open) { spans[0].style.transform='rotate(45deg) translate(5px,5px)'; spans[1].style.opacity='0'; spans[2].style.transform='rotate(-45deg) translate(5px,-5px)'; }
  else { spans.forEach(s => { s.style.transform=''; s.style.opacity=''; }); }
}
hamburger.addEventListener('click', () => toggleMenu(!mobileMenu.classList.contains('open')));
mobClose.addEventListener('click', () => toggleMenu(false));
document.querySelectorAll('.mob-link').forEach(l => l.addEventListener('click', () => toggleMenu(false)));

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// REVEAL ANIMATIONS
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => revealObs.observe(el));

// COUNTER ANIMATION
function animCount(el, target) {
  let n = 0;
  const suffix = el.querySelector('span') ? el.querySelector('span').outerHTML : '';
  const step = target / 80;
  const t = setInterval(() => {
    n = Math.min(n + step, target);
    el.innerHTML = Math.floor(n) + suffix;
    if (n >= target) clearInterval(t);
  }, 20);
}

document.querySelectorAll('.stat-num[data-target]').forEach(el => {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = parseInt(e.target.getAttribute('data-target'));
        animCount(e.target, target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  obs.observe(el);
});

document.querySelectorAll('.ach-num[data-target]').forEach(el => {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = parseInt(e.target.getAttribute('data-target'));
        animCount(e.target, target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  obs.observe(el);
});

// SKILL BAR ANIMATION
const barSection = document.querySelector('.skill-bars-section');
if (barSection) {
  const barObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.sb-fill').forEach(bar => bar.classList.add('animated'));
        barObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  barObs.observe(barSection);
}

// ROLE TYPING EFFECT
const roles = ['Full Stack Developer', 'React Developer', 'Node.js Engineer', 'PHP Developer', 'Problem Solver', 'UI/UX Enthusiast'];
let ri = 0, ci = 0, isDel = false;
const roleEl = document.getElementById('role-text');
function typeRole() {
  if (!roleEl) return;
  const cur = roles[ri];
  roleEl.textContent = isDel ? cur.substring(0, ci--) : cur.substring(0, ci++);
  let delay = isDel ? 50 : 90;
  if (!isDel && ci > cur.length) { delay = 2000; isDel = true; }
  else if (isDel && ci < 0) { isDel = false; ri = (ri + 1) % roles.length; ci = 0; delay = 400; }
  setTimeout(typeRole, delay);
}
setTimeout(typeRole, 1200);

// CERTIFICATE LIGHTBOX
function openLightbox(src, title) {
  document.getElementById('lb-img').src = src;
  document.getElementById('lb-title').textContent = title;
  document.getElementById('lb-dl').href = src;
  document.getElementById('lb-dl').download = src.split('/').pop();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// CONTACT FORM
function submitForm(e) {
  e.preventDefault();
  const btn = document.getElementById('cform-submit');
  const success = document.getElementById('cform-success');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => { btn.style.display = 'none'; success.classList.add('show'); e.target.reset(); }, 1500);
}

// AI ASSISTANT
const KB = {
  skills: "Aakriti's technical skills:\n\n💻 Languages: C++, Java, PHP, JavaScript, HTML5, CSS3\n\n⚛️ Frameworks: React.js, Next.js, Node.js, Express.js, React Native, Tailwind CSS\n\n🗄️ Tools & DB: MongoDB (14 Credly badges!), MySQL, Git, GitHub, REST APIs, JWT Auth\n\n🤝 Soft Skills: Problem-Solving, Team Player, Project Management, Adaptability",
  projects: "Aakriti has built 3 major projects:\n\n🎓 Campus Collab (Oct 2025) — Full-stack platform: React + Node.js + Express + MongoDB with JWT auth\n\n🌟 Volunteer & Donation Tracker (Apr 2025) — PHP + MySQL system for managing volunteers & donations\n\n🌿 Indian National Park (Nov 2023) — Python + HTML/CSS responsive web app with dynamic data",
  certificates: "Aakriti holds 7 verified certifications:\n\n1. ☁️ Cloud Computing — NPTEL Elite, IIT Kharagpur (Jul–Oct 2025, Score: 62%)\n2. 🌐 Google Cloud Big Data & ML — Coursera (Mar 2024)\n3. 🤖 Build Generative AI Apps — Udemy (Aug 2025, 5.5 hrs)\n4. 💻 Basics of DSA using C++ — LPU CPE, Grade A (Jul 2025)\n5. 📖 Computer Programming 72hrs — iamneo via LPU (May 2024)\n6. 🏆 Build a Thon Hackathon — APNA College LPU (Apr 2024)\n7. 🎨 Responsive Web Design — freeCodeCamp, 300 hrs (Oct 2023)",
  education: "Aakriti's academic background:\n\n🎓 B.Tech CSE — LPU, Phagwara (CGPA: 6.68, 2022–Present, NAAC A++)\n\n📚 Intermediate PCM — KV Patna (61.6%, 2022–23)\n\n📗 Class X CBSE — KV Patna (81.8%, 2020–21)",
  achievements: "Aakriti's key achievements:\n\n🏆 100+ LeetCode problems solved (Jan 2026)\n🗄️ 14 MongoDB Credly badges covering 89 skills (Jul 2025)\n⭐ Grade A in DSA using C++ at LPU CPE (Jul 2025)\n🎓 7+ certifications from NPTEL, Google, Coursera, freeCodeCamp, Udemy",
  contact: "How to reach Aakriti:\n\n📧 Email: aakriti2k4@gmail.com\n📞 Phone: +91 7633937111\n💬 WhatsApp: +91 8789041587\n🔗 LinkedIn: aakriti-anand-3b47ba297\n💻 GitHub: github.com/Aakritiii65\n\nShe's open to internships & full-time opportunities!"
};

function getAIReply(q) {
  const ql = q.toLowerCase();
  if (ql.match(/skill|tech|language|framework|code|program|know|use/)) return KB.skills;
  if (ql.match(/project|build|app|campus|volunteer|national park|spark/)) return KB.projects;
  if (ql.match(/cert|credential|course|udemy|nptel|coursera|freecodecamp|google cloud/)) return KB.certificates;
  if (ql.match(/edu|study|degree|univers|school|lpu|kendriya|college/)) return KB.education;
  if (ql.match(/achieve|leetcode|badge|mongo|grade|milestone|win|trophy/)) return KB.achievements;
  if (ql.match(/contact|reach|email|phone|whatsapp|linkedin|github|hire|connect/)) return KB.contact;
  if (ql.match(/react|next\.?js|frontend/)) return "Aakriti is proficient in React.js and Next.js — she built Campus Collab using React with user auth, role-based access, and responsive UI. She also knows React Native for mobile development!";
  if (ql.match(/node|express|backend|api|server/)) return "Aakriti uses Node.js + Express.js for backend development. Her Campus Collab project has a full REST API backend with JWT authentication and MongoDB integration.";
  if (ql.match(/mongo/)) return "Aakriti has earned 14 MongoDB Credly badges covering 89 skills — databases, aggregation, Atlas, and performance tuning. She's highly skilled with MongoDB!";
  if (ql.match(/php/)) return "Aakriti built the Volunteer Management & Donation Tracking System using PHP for the backend with MySQL and real-time JavaScript frontend validation.";
  if (ql.match(/leet|dsa|algorithm|data structure/)) return "Aakriti has solved 100+ LeetCode problems (as of Jan 2026) and earned Grade A in DSA using C++ at LPU — demonstrating strong algorithmic thinking!";
  if (ql.match(/cgpa|gpa|mark|grade|score/)) return "Aakriti has a CGPA of 6.68/10.0 at LPU, pursuing B.Tech in Computer Science & Engineering. She scored 81.8% in Class X and 61.6% in Class XII.";
  if (ql.match(/resume|cv|download/)) return "You can download Aakriti's resume using the 'Download CV' button in the hero section or the 'Download My Resume (PDF)' button in the Contact section!";
  if (ql.match(/hi|hello|hey|hola|howdy/)) return "Hi there! 👋 I'm Aakriti's portfolio assistant. Ask me about her skills, projects, certifications, or how to contact her!";
  if (ql.match(/who|about|tell me|introduce/)) return "Aakriti Anand is a Full Stack Developer and B.Tech CSE student at Lovely Professional University. She builds web apps with React, Node.js, PHP, and MongoDB. She's passionate about clean code and continuous learning!";
  if (ql.match(/hackathon/)) return "Aakriti participated in the Build a Thon Hackathon by Board Infinity at APNA College LPU on Apr 16, 2024 (Certificate No. BI244BAT2527626).";
  if (ql.match(/cloud|nptel/)) return "Aakriti earned an Elite NPTEL certification in Cloud Computing from IIT Kharagpur (Jul–Oct 2025) with a score of 62% — one of 27,874 certified candidates!";
  return "Great question! I can help with info about Aakriti's skills, projects, certificates, education, achievements, or contact details. What would you like to know? 😊";
}

function askAI(topic) {
  const qMap = { skills: "What are Aakriti's skills?", projects: "Tell me about her projects", certificates: "What certificates does she have?", education: "What is her educational background?", contact: "How can I contact Aakriti?" };
  const q = qMap[topic] || topic;
  addAIMsg(q, 'user');
  setTimeout(() => addAIMsg(getAIReply(q), 'bot'), 700);
}

function sendAI() {
  const input = document.getElementById('ai-input');
  const val = input.value.trim();
  if (!val) return;
  addAIMsg(val, 'user');
  input.value = '';
  const typing = addAIMsg('Thinking...', 'bot', true);
  setTimeout(() => { typing.remove(); addAIMsg(getAIReply(val), 'bot'); }, 800);
}

function addAIMsg(text, type, typing=false) {
  const msgs = document.getElementById('ai-msgs');
  const div = document.createElement('div');
  div.className = 'ai-msg ' + type + (typing ? ' ai-typing' : '');
  div.innerHTML = '<div class="ai-bubble">' + text.replace(/\n/g, '<br/>') + '</div>';
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  return div;
}

function toggleAI() {
  document.getElementById('ai-panel').classList.toggle('open');
}
