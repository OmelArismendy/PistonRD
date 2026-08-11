// PISTÓN RD — Validación y envío del formulario de contacto
// El sitio se publica en GitHub Pages (estático, sin backend), así que el
// envío se simula: se valida con la API nativa de HTML5, se muestran
// mensajes de error personalizados y, si todo es válido, se confirma al
// usuario y se limpia el formulario.

document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('contact-form');
  if (!form) return;

  var successBox = document.getElementById('form-success');

  var mensajes = {
    nombre: 'Escribe tu nombre completo (mínimo 3 caracteres).',
    email: 'Escribe un correo electrónico válido, ej. nombre@correo.com',
    telefono: 'Usa el formato 809-000-0000 (10 dígitos).',
    asunto: 'Selecciona el motivo de tu mensaje.',
    mensaje: 'Cuéntanos brevemente qué necesitas (mínimo 10 caracteres).'
  };

  function mostrarError(campo) {
    var errorEl = document.getElementById(campo.name + '-error');
    if (!errorEl) return;
    errorEl.textContent = campo.validity.valid ? '' : (mensajes[campo.name] || 'Revisa este campo.');
  }

  Array.prototype.forEach.call(form.elements, function (campo) {
    if (campo.tagName === 'BUTTON') return;
    campo.addEventListener('blur', function () { mostrarError(campo); });
    campo.addEventListener('input', function () { mostrarError(campo); });
  });

  form.addEventListener('submit', function (evento) {
    evento.preventDefault();

    var valido = form.checkValidity();
    Array.prototype.forEach.call(form.elements, function (campo) {
      if (campo.tagName === 'BUTTON') return;
      mostrarError(campo);
    });

    if (!valido) {
      var primerInvalido = form.querySelector(':invalid');
      if (primerInvalido) primerInvalido.focus();
      if (successBox) successBox.classList.remove('is-visible');
      return;
    }

    // Simulación de envío (no hay backend en GitHub Pages)
    if (successBox) {
      successBox.textContent = '¡Gracias! Tu mensaje quedó registrado. Nuestro equipo te contactará pronto.';
      successBox.classList.add('is-visible');
    }
    form.reset();
  });
});
