document.addEventListener('DOMContentLoaded', () => {
  
  // ===== 1. ANIMACIÓN REVEAL AL HACER SCROLL (IntersectionObserver) =====
  const revealElements = document.querySelectorAll('[data-reveal]');

  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // Anima solo una vez al aparecer
      }
    });
  }, {
    threshold: 0.15, // Se activa cuando el 15% del elemento es visible
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealOnScroll.observe(el));


  // ===== 2. MENÚ RESPONSIVE (MENÚ HAMBURGUESA) =====
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.querySelector('.main-nav');
  const headerActions = document.querySelector('.header-actions');

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const isExpanded = mainNav.style.display === 'flex';
      
      if (isExpanded) {
        mainNav.style.display = '';
        if (headerActions) headerActions.style.display = '';
      } else {
        mainNav.style.display = 'flex';
        mainNav.style.flexDirection = 'column';
        mainNav.style.position = 'absolute';
        mainNav.style.top = '100%';
        mainNav.style.left = '0';
        mainNav.style.width = '100%';
        mainNav.style.background = 'rgba(255, 255, 255, 0.98)';
        mainNav.style.backdropFilter = 'blur(16px)';
        mainNav.style.padding = '24px';
        mainNav.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
        
        if (headerActions) {
          headerActions.style.display = 'flex';
          headerActions.style.justifyContent = 'center';
          headerActions.style.paddingBottom = '20px';
        }
      }
    });
  }


  // ===== 3. AUTORRELLENADO DEL LOGO MARQUEE =====
  const logosRow = document.getElementById('logosRow');
  if (logosRow) {
    const serviciosList = [
      "Automatización RPA", "Módulos de Facturación", "Puentes API", 
      "Dashboards Ejecutivos", "Rastreador Marítimo", "Chatbots 24/7", 
      "Sincronización Aduanal", "Auditoría Digital", "Firma Digital"
    ];

    // Duplicamos la lista para crear un loop infinito continuo
    const doubleList = [...serviciosList, ...serviciosList];
    
    logosRow.innerHTML = doubleList
      .map(item => `<span>${item}</span>`)
      .join('');
  }


  // ===== 4. NAVEGACIÓN SUAVE AL HACER CLIC EN ENLACES (SMOOTH SCROLL) =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        
        // Cerrar menú móvil si está abierto
        if (window.innerWidth <= 992 && mainNav.style.display === 'flex') {
          mainNav.style.display = '';
          if (headerActions) headerActions.style.display = '';
        }

        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

});