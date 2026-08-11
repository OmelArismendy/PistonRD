// PISTÓN RD — comportamiento compartido del sitio (menú móvil)
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Cierra el menú al elegir un enlace (útil en móvil)
    nav.querySelectorAll('.main-nav__link').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Año dinámico en el pie de página
  var yearEl = document.getElementById('anio-actual');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }
});
