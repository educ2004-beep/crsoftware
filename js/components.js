// Inject shared navbar
function injectNav(activePage) {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  nav.innerHTML = `
    <div class="nav-logo">
      <img src="images/logo.png" alt="CRSoftware Logo" onerror="this.style.display='none'">
    </div>
    <div class="nav-menu">
      <ul class="nav-links">
        <li><a href="index.html" ${activePage==='inicio'?'class="active"':''}>Inicio</a></li>
        <li><a href="quienes-somos.html" ${activePage==='quienes'?'class="active"':''}>Quiénes Somos</a></li>
        <li><a href="servicios.html" ${activePage==='servicios'?'class="active"':''}>Servicios</a></li>
      </ul>
      <div class="nav-cta-wrap">
        <a href="contacto.html" class="btn btn-primary nav-cta">Contáctanos</a>
      </div>
    </div>
    <button class="hamburger" aria-label="Menú">
      <span></span><span></span><span></span>
    </button>
  `;
}

// Initialize hamburger menu (call after injectNav)
function initHamburger() {
  const burger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const links = document.querySelector('.nav-links');
  const navLinks = document.querySelectorAll('.nav-links a');
  if (burger && links && navMenu) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      links.classList.toggle('open');
      navMenu.classList.toggle('open');
    });
  }
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (links.classList.contains('open')) {
        links.classList.remove('open');
        navMenu.classList.remove('open');
        burger.classList.remove('open');
      }
    });
  });
}

// Inject shared footer
function injectFooter() {
  const footer = document.getElementById('footer');
  if (!footer) return;
  footer.innerHTML = `
    <div class="footer-grid">
      <div class="footer-brand">
        <img src="images/logo.png" alt="CRSoftware Logo" class="footer-logo" onerror="this.style.display='none'">
        <div class="footer-social" style="margin-top:16px">
          <a href="https://www.facebook.com/carlos.centeno.3998263?locale=es_LA" title="Facebook" target="_blank" rel="noopener noreferrer">
            <img src="images/facebook.png" alt="Facebook" class="footer-social-icon" onerror="this.style.display='none'">
          </a>
          <a href="https://www.instagram.com/carcenteno33/?hl=es" title="Instagram" target="_blank" rel="noopener noreferrer">
            <img src="images/instagram.png" alt="Instagram" class="footer-social-icon" onerror="this.style.display='none'">
          </a>
        </div>
      </div>
      <div class="footer-col">
        <button class="footer-toggle" type="button">
          <span>Páginas</span>
          <span class="footer-toggle-icon">+</span>
        </button>
        <ul class="footer-list">
          <li><a href="index.html">Inicio</a></li>
          <li><a href="quienes-somos.html">Quiénes Somos</a></li>
          <li><a href="servicios.html">Servicios</a></li>
          <li><a href="contacto.html">Contáctanos</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <button class="footer-toggle" type="button">
          <span>Servicios</span>
          <span class="footer-toggle-icon">+</span>
        </button>
        <ul class="footer-list">
          <li><a href="servicios.html">Páginas Web</a></li>
          <li><a href="servicios.html">Tiendas Online</a></li>
          <li><a href="servicios.html">Sistemas ERP</a></li>
          <li><a href="servicios.html">Apps Móviles</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <button class="footer-toggle" type="button">
          <span>Contacto</span>
          <span class="footer-toggle-icon">+</span>
        </button>
        <ul class="footer-list">
          <li><a href="tel:+593982429029">+593 98 242 9029</a></li>
          <li><a href="mailto:ventas@crsoftwarecorp.com">ventas@crsoftwarecorp.com</a></li>
          <li><a href="#">Cuenca, Ecuador</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 CRSoftware Corporation. Todos los derechos reservados.</span>
      <div style="display:flex;gap:20px">
        <a href="politicas-privacidad.html">Política de Privacidad</a>
        <a href="terminos-condiciones.html">Términos y Condiciones</a>
      </div>
    </div>
  `;
}

// Inject WhatsApp button
function injectWhatsApp() {
  const btn = document.createElement('a');
  btn.className = 'whatsapp-float';
  btn.title = 'Escríbenos por WhatsApp';
  btn.onclick = () => openWhatsApp();
  btn.innerHTML = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;
  document.body.appendChild(btn);
}

document.addEventListener('DOMContentLoaded', () => {
  injectFooter();
  injectWhatsApp();
  initFooterAccordions();
});

function initFooterAccordions() {
  const toggles = document.querySelectorAll('.footer-toggle');
  toggles.forEach(button => {
    const list = button.nextElementSibling;
    if (!list) return;
    button.addEventListener('click', () => {
      const isOpen = button.classList.toggle('open');
      list.classList.toggle('open', isOpen);
      const icon = button.querySelector('.footer-toggle-icon');
      if (icon) icon.textContent = isOpen ? '−' : '+';
    });
  });
}
