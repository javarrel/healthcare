/* ===== MEDICARE PLUS — JAVASCRIPT ===== */

// ---- NAVBAR SCROLL ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ---- HAMBURGER ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ---- DARK / LIGHT MODE ----
const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const savedTheme = localStorage.getItem('mc-theme') || 'light';
applyTheme(savedTheme);
function applyTheme(t) {
  html.setAttribute('data-theme', t);
  themeIcon.textContent = t === 'dark' ? '☀' : '◑';
  localStorage.setItem('mc-theme', t);
}
themeToggle.addEventListener('click', () => {
  applyTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

// ---- HERO LOAD REVEAL ----
window.addEventListener('load', () => {
  document.querySelectorAll('.hero .reveal, .hero .line').forEach(el => {
    el.classList.add('visible');
  });
});

// ---- SCROLL REVEAL ----
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// Stagger cards
document.querySelectorAll('.services-grid, .doctors-grid, .faq-grid').forEach(grid => {
  grid.querySelectorAll('.reveal-card').forEach((card, i) => {
    card.style.setProperty('--delay', `${i * 0.1}s`);
    revealObs.observe(card);
  });
});

// ---- ACTIVE NAV LINK ON SCROLL ----
const sections = document.querySelectorAll('section[id]');
const navObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelectorAll('.nav-link').forEach(l => {
        l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => navObs.observe(s));

// ---- TESTIMONIAL SLIDER ----
const track = document.getElementById('testiTrack');
const testiCards = track ? track.querySelectorAll('.testi-card') : [];
let curSlide = 0, visCount = 3, slideW = 0, maxSlide = 0;

function calcTesti() {
  if (window.innerWidth <= 768) visCount = 1;
  else if (window.innerWidth <= 900) visCount = 2;
  else visCount = 3;
  slideW = track.parentElement.offsetWidth / visCount;
  testiCards.forEach(c => c.style.minWidth = slideW + 'px');
  maxSlide = testiCards.length - visCount;
  if (curSlide > maxSlide) curSlide = maxSlide;
  moveTesti(false);
  buildDots();
}

function buildDots() {
  const el = document.getElementById('testiDots');
  if (!el) return;
  el.innerHTML = '';
  for (let i = 0; i <= maxSlide; i++) {
    const d = document.createElement('button');
    d.className = 'testi-dot' + (i === curSlide ? ' active' : '');
    d.addEventListener('click', () => { curSlide = i; moveTesti(); });
    el.appendChild(d);
  }
}

function moveTesti(animate = true) {
  if (!animate) track.style.transition = 'none';
  track.style.transform = `translateX(-${curSlide * slideW}px)`;
  if (!animate) setTimeout(() => track.style.transition = '', 30);
  document.querySelectorAll('.testi-dot').forEach((d, i) => d.classList.toggle('active', i === curSlide));
}

function slideTest(dir) {
  curSlide = Math.max(0, Math.min(curSlide + dir, maxSlide));
  moveTesti();
}
window.slideTest = slideTest;

let autoTesti = setInterval(() => {
  curSlide = curSlide >= maxSlide ? 0 : curSlide + 1;
  moveTesti();
}, 5000);

track?.parentElement?.addEventListener('mouseenter', () => clearInterval(autoTesti));
track?.parentElement?.addEventListener('mouseleave', () => {
  autoTesti = setInterval(() => { curSlide = curSlide >= maxSlide ? 0 : curSlide + 1; moveTesti(); }, 5000);
});
window.addEventListener('resize', calcTesti);
if (track) calcTesti();

// ---- DOCTOR MODAL ----
function openDoctorModal(name, spec, exp, img, bio) {
  document.getElementById('docModalName').textContent = name;
  document.getElementById('docModalSpec').textContent = spec;
  document.getElementById('docModalExp').textContent = exp + ' Experience';
  document.getElementById('docModalImg').src = img;
  document.getElementById('docModalBio').textContent = bio;
  document.getElementById('doctorModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeDoctorModal() {
  document.getElementById('doctorModal').classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('doctorModal').addEventListener('click', function(e) {
  if (e.target === this) closeDoctorModal();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDoctorModal(); });
window.openDoctorModal = openDoctorModal;
window.closeDoctorModal = closeDoctorModal;

// ---- APPOINTMENT FORM ----
function handleAppointment(e) {
  e.preventDefault();
  showToast('✅ Appointment booked! Confirmation sent to your email.');
  e.target.reset();
}
window.handleAppointment = handleAppointment;

// ---- CONTACT FORM ----
function handleContact(e) {
  e.preventDefault();
  showToast('✉️ Message sent! We\'ll respond within 2 hours.');
  e.target.reset();
}
window.handleContact = handleContact;

// ---- FAQ ACCORDION ----
function toggleFaq(item) {
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(fi => fi.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}
window.toggleFaq = toggleFaq;

// ---- LIVE CHAT ----
let chatOpen = false;
function toggleChat() {
  chatOpen = !chatOpen;
  const popup = document.getElementById('chatPopup');
  popup.classList.toggle('open', chatOpen);
  const badge = document.querySelector('.chat-badge');
  if (chatOpen && badge) badge.style.display = 'none';
}

function sendChatMsg() {
  const input = document.querySelector('.chat-input');
  const body = document.querySelector('.chat-body');
  if (!input || !body || !input.value.trim()) return;

  const userMsg = document.createElement('div');
  userMsg.className = 'chat-msg user-msg';
  userMsg.textContent = input.value.trim();
  body.appendChild(userMsg);
  const userText = input.value.trim().toLowerCase();
  input.value = '';
  body.scrollTop = body.scrollHeight;

  setTimeout(() => {
    const reply = document.createElement('div');
    reply.className = 'chat-msg';
    const responses = [
      'Thank you! A patient coordinator will assist you shortly.',
      'Great question! You can also call us at +1 (212) 555-7890.',
      'We\'d love to help. Would you like to book an appointment?',
      'Our team will get back to you within 5 minutes. Please hold on!'
    ];
    if (userText.includes('appoint')) reply.textContent = 'You can book an appointment by clicking "Book Appointment" in the nav bar, or filling out the form below!';
    else if (userText.includes('doctor') || userText.includes('dr')) reply.textContent = 'We have specialists across 30+ fields. Scroll to our Doctors section to browse and view profiles!';
    else if (userText.includes('emergency')) reply.textContent = '🚨 For emergencies, please call +1 (800) 911-CARE immediately or visit our ER — open 24/7.';
    else reply.textContent = responses[Math.floor(Math.random() * responses.length)];
    body.appendChild(reply);
    body.scrollTop = body.scrollHeight;
  }, 800);
}

function chatEnter(e) { if (e.key === 'Enter') sendChatMsg(); }
window.toggleChat = toggleChat;
window.sendChatMsg = sendChatMsg;
window.chatEnter = chatEnter;

// ---- TOAST ----
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

// ---- DATE INPUT: set min to today ----
const dateInputs = document.querySelectorAll('input[type="date"]');
const today = new Date().toISOString().split('T')[0];
dateInputs.forEach(d => d.setAttribute('min', today));

// ---- SMOOTH PARALLAX on hero geo ----
window.addEventListener('scroll', () => {
  const geo = document.querySelector('.hero-geo');
  if (geo) geo.style.transform = `translateY(${window.scrollY * 0.15}px)`;
});
