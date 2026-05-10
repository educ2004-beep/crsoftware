// ── NAV active link ──
document.addEventListener('DOMContentLoaded', () => {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
});

// ── WhatsApp helper ──
function openWhatsApp(msg) {
  const num = '593982429029';
  const text = encodeURIComponent(msg || 'Hola, quiero conocer sus servicios y solicitar una cotización.');
  window.open(`https://wa.me/${num}?text=${text}`, '_blank');
}

// ── Scroll reveal ──
function initScrollReveal() {
  const els = document.querySelectorAll('[data-reveal]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.animation = `fadeUp 0.7s ease ${e.target.dataset.delay || '0s'} both`;
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => {
    el.style.opacity = '0';
    io.observe(el);
  });
}
document.addEventListener('DOMContentLoaded', initScrollReveal);
