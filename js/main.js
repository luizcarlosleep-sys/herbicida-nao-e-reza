// ===== Mobile Menu Toggle =====
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    menuToggle.setAttribute(
      'aria-expanded',
      nav.classList.contains('open') ? 'true' : 'false'
    );
  });

  // Close menu on nav link click
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

// ===== Header scroll shadow =====
const header = document.querySelector('.header');
if (header) {
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 10
      ? '0 4px 24px rgba(26,77,46,.12)'
      : '0 2px 12px rgba(26,77,46,.06)';
  });
}

// ===== CTA Form =====
const ctaForm = document.getElementById('ctaForm');
if (ctaForm) {
  ctaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = ctaForm.nome.value.trim();
    const email = ctaForm.email.value.trim();
    if (!nome || !email) return;

    // Replace this with your actual form submission / API call
    ctaForm.innerHTML = `
      <p style="color:#fff;font-size:1.2rem;font-weight:700;">
        Bem-vindo ao Clube, ${nome}! 🌱<br/>
        <span style="font-weight:400;font-size:1rem;opacity:.85;">Verifique seu e-mail para confirmar.</span>
      </p>
    `;
  });
}

// ===== Animate sections on scroll =====
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.card, .pilar, .post-card, .stat-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});
