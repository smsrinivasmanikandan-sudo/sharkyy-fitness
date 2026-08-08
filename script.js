  // Page routing
  const links = document.querySelectorAll('[data-page]');
  const pages = document.querySelectorAll('.page');
  const navLinks = document.querySelectorAll('nav a');

  function showPage(id){
    pages.forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + id).classList.add('active');
    navLinks.forEach(l => l.classList.toggle('active', l.dataset.page === id));
    window.scrollTo({top:0, behavior:'instant'});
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

  // Scroll reveal
  function revealOnScroll(){
    document.querySelectorAll('.fade-up').forEach(el => {
      const rect = el.getBoundingClientRect();
      if(rect.top < window.innerHeight - 60){ el.classList.add('in'); }
    });
  }
  window.addEventListener('scroll', revealOnScroll);
  window.addEventListener('load', revealOnScroll);
  revealOnScroll();

  // Contact form submission (FormSubmit → sharkyyfitness@gmail.com)
  const contactForm = document.getElementById('contactForm');
  const contactSubmit = document.getElementById('contactSubmit');
  const formStatus = document.getElementById('formStatus');

  function showStatus(msg, isError){
    formStatus.textContent = msg;
    formStatus.style.display = 'block';
    formStatus.style.color = isError ? '#ff6b5b' : 'var(--ember)';
  }

  contactForm.addEventListener('submit', async function(e){
    e.preventDefault();
    const originalLabel = contactSubmit.textContent;
    contactSubmit.disabled = true;
    contactSubmit.style.opacity = '0.6';
    contactSubmit.textContent = 'Sending…';
    showStatus('Sending your message…', false);

    try {
      const res = await fetch(contactForm.action, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(contactForm)
      });

      if(res.ok){
        showStatus("Message sent — I'll get back to you soon. ✓", false);
        contactForm.reset();
      } else {
        showStatus("Something went wrong. Please email sharkyyfitness@gmail.com directly.", true);
      }
    } catch(err){
      showStatus("Network error. Please email sharkyyfitness@gmail.com directly.", true);
    } finally {
      contactSubmit.disabled = false;
      contactSubmit.style.opacity = '1';
      contactSubmit.textContent = originalLabel;
    }
  });
