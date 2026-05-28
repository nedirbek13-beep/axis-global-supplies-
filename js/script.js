/* =========================================================
   AXIS GLOBAL SUPPLIES LTD — Shared JS
   Languages: EN, RU, TM (Turkmen), UZ (Uzbek)
   ========================================================= */

/* ============ LANGUAGE SWITCH ============ */
function setLang(lang) {
  document.querySelectorAll('[data-en], [data-ru], [data-tm], [data-uz]').forEach(el => {
    const text = el.getAttribute('data-' + lang);
    if (text !== null && text !== undefined) {
      if (el.children.length === 0) {
        el.textContent = text;
      } else {
        [...el.childNodes].forEach(node => {
          if (node.nodeType === 3 && node.textContent.trim()) {
            node.textContent = text;
          }
        });
      }
    }
  });

  // Update placeholders
  document.querySelectorAll('[data-ph-en]').forEach(el => {
    const ph = el.getAttribute('data-ph-' + lang);
    if (ph) el.setAttribute('placeholder', ph);
  });

  // Update active button
  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  document.documentElement.lang = lang;
  localStorage.setItem('axis-lang', lang);
}

/* ============ INIT ============ */
document.addEventListener('DOMContentLoaded', () => {
  // Restore saved language
  const savedLang = localStorage.getItem('axis-lang') || 'en';
  if (savedLang !== 'en') setLang(savedLang);
  else {
    // Ensure EN button is active
    document.querySelectorAll('.lang-switch button').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === 'en');
    });
  }

  // Wire up language buttons
  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang')));
  });

  // Mobile menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.getElementById('navMenu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => navMenu.classList.toggle('mobile-open'));
    document.querySelectorAll('a[href]').forEach(link => {
      link.addEventListener('click', () => navMenu.classList.remove('mobile-open'));
    });
  }

  // Scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Mark current nav link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('current');
    }
  });

  // Contact form
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const subject = encodeURIComponent('New inquiry from ' + (data.get('company') || data.get('name')));
      const body = encodeURIComponent(
        'Name: ' + data.get('name') + '\n' +
        'Company: ' + data.get('company') + '\n' +
        'Email: ' + data.get('email') + '\n' +
        'Phone: ' + data.get('phone') + '\n' +
        'Industry: ' + (data.get('industry') || '') + '\n' +
        'Inquiry Type: ' + (data.get('purpose') || '') + '\n\n' +
        'Message:\n' + data.get('message')
      );
      window.location.href = 'mailto:info@axisglobalsupplies.com?subject=' + subject + '&body=' + body;
    });
  }
});
