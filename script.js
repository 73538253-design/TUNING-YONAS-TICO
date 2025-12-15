document.addEventListener("DOMContentLoaded", () => {
  const heroBtn = document.getElementById("hero-btn");
  const enviarBtn = document.getElementById("enviar-btn");
  const estadoEnvio = document.getElementById("estado-envio");
  const navLinks = document.querySelectorAll('.main-nav a');

  // Navegación suave
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }

      // Actualiza clase activa en el menú
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Scroll suave para botón hero
  heroBtn.addEventListener('click', () => {
    document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
  });

  // Manejo del formulario
  enviarBtn.addEventListener('click', e => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();

    if (!nombre || !mensaje) {
      estadoEnvio.style.color = 'red';
      estadoEnvio.textContent = "Por favor, completa todos los campos antes de enviar.";
      return;
    }

    // Simula envío
    enviarBtn.disabled = true;
    enviarBtn.textContent = "Enviando...";

    setTimeout(() => {
      estadoEnvio.style.color = 'green';
      estadoEnvio.textContent = "✅ Solicitud de cotización enviada con éxito. Nos pondremos en contacto contigo pronto.";
      enviarBtn.disabled = false;
      enviarBtn.textContent = "Enviar Solicitud";
      document.getElementById('contacto-form').reset();
    }, 2000);
  });

  // Para que al hacer scroll el menú actualice la sección activa
  window.addEventListener('scroll', () => {
    let fromTop = window.scrollY + 100;

    navLinks.forEach(link => {
      const section = document.querySelector(link.hash);
      if (
        section.offsetTop <= fromTop &&
        section.offsetTop + section.offsetHeight > fromTop
      ) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  });
}); 