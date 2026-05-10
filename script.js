/* Modulus Trading — Landing Page Scripts */

// Nav: add shadow on scroll + mobile burger toggle
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 10);
});

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Active nav highlighting on scroll
const navSectionLinks = {
  services: navLinks.querySelector('a[href="#services"]'),
  'why-us':  navLinks.querySelector('a[href="#why-us"]'),
  contact:   navLinks.querySelector('a[href="#contact"]'),
};

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      const link = navSectionLinks[entry.target.id];
      if (link) link.classList.toggle('active', entry.isIntersecting);
    });
  },
  { threshold: 0.35 }
);

document.querySelectorAll('#services, #why-us, #contact').forEach(el => sectionObserver.observe(el));

// Scroll-reveal: fade-in elements as they enter the viewport
const revealEls = document.querySelectorAll(
  '.service-card, .why-item, .contact__form, .contact__info, .hero__content, .section__header, .hero__stats'
);

revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

revealEls.forEach(el => observer.observe(el));

// Animated stat counters (count-up on scroll into view)
function countUp(el) {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1500;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.stat__num[data-target]').forEach(countUp);
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

const heroStats = document.querySelector('.hero__stats');
if (heroStats) statsObserver.observe(heroStats);

// WhatsApp floating button — appear after 3 seconds
const whatsappBtn = document.getElementById('whatsappBtn');
if (whatsappBtn) setTimeout(() => whatsappBtn.classList.add('visible'), 3000);

// Quote form: validation + mailto submission
const form = document.getElementById('quoteForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', e => {
  e.preventDefault();

  const required = form.querySelectorAll('[required]');
  let valid = true;

  required.forEach(field => {
    field.style.borderColor = '';
    if (!field.value.trim()) {
      field.style.borderColor = '#ef4444';
      valid = false;
    }
  });

  if (!valid) return;

  const name    = form.name.value.trim();
  const company = form.company.value.trim();
  const email   = form.email.value.trim();
  const phone   = form.phone.value.trim();
  const service = form.service.value || 'Not specified';
  const message = form.message.value.trim();

  const body = [
    `Name: ${name}`,
    `Company: ${company || 'N/A'}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Service Required: ${service}`,
    ``,
    `Project Details:`,
    message,
  ].join('\n');

  const mailto = `mailto:billscom@gmail.com`
    + `?subject=${encodeURIComponent('New Crane Enquiry — ' + name)}`
    + `&body=${encodeURIComponent(body)}`;

  window.location.href = mailto;

  form.reset();
  formSuccess.hidden = false;
  formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
