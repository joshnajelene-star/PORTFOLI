/* ===== CURSOR GLOW ===== */
const glow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
});

/* ===== NAV SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ===== HAMBURGER ===== */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');
const navCta    = document.querySelector('.nav-cta');
hamburger.addEventListener('click', () => {
  const open = navLinks.style.display === 'flex';
  navLinks.style.cssText = open ? '' : 'display:flex;flex-direction:column;position:fixed;top:70px;left:0;right:0;background:#080b14;padding:24px;gap:24px;border-bottom:1px solid #1e2d4a;z-index:99;';
  navCta.style.cssText   = open ? '' : 'display:block;padding:0 24px 24px;position:fixed;top:230px;left:0;right:0;background:#080b14;z-index:99;';
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.style.cssText = '';
    navCta.style.cssText   = '';
  });
});

/* ===== SCROLL REVEAL ===== */
const revealEls = document.querySelectorAll('.section > *, .project-card, .skill-card, .info-card, .contact-form, .contact-info > *');
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ===== SKILL BARS ===== */
const skillBarObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target.querySelector('.skill-bar');
      if (bar) {
        bar.style.width = bar.getAttribute('data-width') + '%';
      }
      skillBarObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-card').forEach(card => skillBarObserver.observe(card));

/* ===== STAR RATING ===== */
const stars      = document.querySelectorAll('.star');
const ratingDisp = document.getElementById('ratingDisplay');
const ratingBtn  = document.getElementById('ratingSubmit');
const ratingMsg  = document.getElementById('ratingMsg');
let selectedRating = 0;

stars.forEach(star => {
  star.addEventListener('mouseenter', () => {
    const val = +star.getAttribute('data-val');
    stars.forEach(s => s.classList.toggle('active', +s.getAttribute('data-val') <= val));
  });
  star.addEventListener('mouseleave', () => {
    stars.forEach(s => s.classList.toggle('active', +s.getAttribute('data-val') <= selectedRating));
  });
  star.addEventListener('click', () => {
    selectedRating = +star.getAttribute('data-val');
    stars.forEach(s => s.classList.toggle('active', +s.getAttribute('data-val') <= selectedRating));
    const labels = ['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent!'];
    ratingDisp.textContent = `You rated: ${selectedRating}/5 — ${labels[selectedRating]}`;
    ratingBtn.style.display = 'inline-block';
  });
});

ratingBtn.addEventListener('click', async () => {
  ratingBtn.textContent = 'Submitting...';
  ratingBtn.disabled = true;
  try {
    const res = await fetch('/api/rating', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rating: selectedRating })
    });
    if (res.ok) {
      ratingMsg.textContent = '✓ Thanks for your rating!';
      ratingBtn.style.display = 'none';
    } else throw new Error();
  } catch {
    // Dev fallback
    ratingMsg.textContent = '✓ Rating saved! (offline demo mode)';
    ratingBtn.style.display = 'none';
  }
});

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById('contactForm');
const feedback    = document.getElementById('formFeedback');
const submitBtn   = document.getElementById('submitBtn');
const btnText     = document.getElementById('btnText');
const btnLoad     = document.getElementById('btnLoad');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  btnText.style.display = 'none';
  btnLoad.style.display = 'inline';
  submitBtn.disabled = true;
  feedback.textContent = '';
  feedback.className   = 'form-feedback';

  const data = {
    name:    document.getElementById('name').value.trim(),
    email:   document.getElementById('email').value.trim(),
    message: document.getElementById('message').value.trim()
  };

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (res.ok) {
      feedback.textContent = '✓ Message sent! I\'ll get back to you soon.';
      feedback.classList.add('success');
      contactForm.reset();
    } else {
      throw new Error('Server error');
    }
  } catch {
    // Fallback for demo / no backend
    feedback.textContent = '✓ Message received! (demo mode — set up backend to enable emails)';
    feedback.classList.add('success');
    contactForm.reset();
  } finally {
    btnText.style.display = 'inline';
    btnLoad.style.display = 'none';
    submitBtn.disabled = false;
  }
});

/* ===== SMOOTH ACTIVE NAV ===== */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 150) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--white)' : '';
  });
});
