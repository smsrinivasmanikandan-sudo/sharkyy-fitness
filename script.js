// ─── Page routing ─────────────────────────────────────────────────────────────
const links    = document.querySelectorAll('[data-page]');
const pages    = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('nav a');

function showPage(id) {
  pages.forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  navLinks.forEach(l => l.classList.toggle('active', l.dataset.page === id));
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.getElementById('navList').classList.remove('open');
  revealOnScroll();
}

links.forEach(l => l.addEventListener('click', (e) => {
  e.preventDefault();
  showPage(l.dataset.page);
}));

document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('navList').classList.toggle('open');
});

// ─── Scroll reveal ────────────────────────────────────────────────────────────
function revealOnScroll() {
  document.querySelectorAll('.fade-up').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) { el.classList.add('in'); }
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);
revealOnScroll();

// ─── Contact form → mailto → sharkyyfitness@gmail.com ────────────────────────
const contactForm   = document.getElementById('contactForm');
const contactSubmit = document.getElementById('contactSubmit');
const formStatus    = document.getElementById('formStatus');

function showStatus(msg, isError) {
  formStatus.textContent   = msg;
  formStatus.style.display = 'block';
  formStatus.style.color   = isError ? '#ff6b5b' : 'var(--ember)';
}

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  // Read form fields
  const name    = contactForm.querySelector('[name="Name"]').value.trim();
  const email   = contactForm.querySelector('[name="Email"]').value.trim();
  const goal    = contactForm.querySelector('[name="Goal"]').value.trim();
  const message = contactForm.querySelector('[name="Message"]').value.trim();

  // Validate
  if (!name || !email) {
    showStatus('Please fill in your name and email.', true);
    return;
  }

  // Build mailto link
  const subject = encodeURIComponent('New enquiry from ' + name + ' — Sharky Fitness');
  const body    = encodeURIComponent(
    'Name: ' + name + '\n' +
    'Email: ' + email + '\n' +
    'Goal: ' + (goal || '—') + '\n\n' +
    'Message:\n' + (message || '—')
  );

  const mailtoLink = 'mailto:sharkyyfitness@gmail.com?subject=' + subject + '&body=' + body;

  // Open client's email app with pre-filled message
  const originalLabel         = contactSubmit.textContent;
  contactSubmit.disabled      = true;
  contactSubmit.style.opacity = '0.6';
  contactSubmit.textContent   = 'Opening email…';

  window.location.href = mailtoLink;

  // Show success feedback & reset form
  setTimeout(() => {
    showStatus("Your email app opened! ✓ Just hit Send to reach Sharky.", false);
    contactForm.reset();
    contactSubmit.disabled      = false;
    contactSubmit.style.opacity = '1';
    contactSubmit.textContent   = originalLabel;
  }, 800);
});
