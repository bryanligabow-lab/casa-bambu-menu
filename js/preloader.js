// =====================================================
// PRELOADER CONTROLLER
// =====================================================
(function() {
  // Generar partículas doradas
  function spawnParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('span');
      p.className = 'particle';
      p.style.left = (Math.random() * 100) + '%';
      p.style.animationDuration = (4 + Math.random() * 6) + 's';
      p.style.animationDelay = (Math.random() * 5) + 's';
      const size = 2 + Math.random() * 3;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.opacity = 0.3 + Math.random() * 0.5;
      container.appendChild(p);
    }
  }

  // Animar letra por letra el "BIENVENIDOS"
  function animateText() {
    const text = document.getElementById('preloaderText');
    if (!text) return;
    const word = 'BIENVENIDOS';
    text.innerHTML = '';
    [...word].forEach((ch, i) => {
      const span = document.createElement('span');
      span.textContent = ch;
      span.style.animationDelay = (1.1 + i * 0.06) + 's';
      text.appendChild(span);
    });
  }

  // Ocultar preloader
  function hidePreloader() {
    const pre = document.getElementById('preloader');
    if (!pre) return;
    pre.classList.add('fade-out');
    setTimeout(() => pre.remove(), 1000);
    // Iniciar app
    if (window.MenuApp && window.MenuApp.init) window.MenuApp.init();
  }

  // Run
  spawnParticles();
  animateText();

  window.addEventListener('load', () => {
    setTimeout(hidePreloader, 3500);
  });

  // Fallback en caso de que load ya disparó
  setTimeout(hidePreloader, 4500);
})();
