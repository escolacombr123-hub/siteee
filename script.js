// =========================================================
// Paróquia Sagrada Família — Lucélia/SP
// =========================================================

// Ano dinâmico no rodapé
if (document.getElementById('year')) {
  document.getElementById('year').textContent = new Date().getFullYear();
}

// ===== NAVBAR =====
(function () {
  const header  = document.getElementById('sjt-header');
  const burger  = document.getElementById('sjt-burger');
  const drawer  = document.getElementById('sjt-drawer');
  const overlay = document.getElementById('sjt-overlay');
  const closeBt = document.getElementById('sjt-close');
  const drawerNav = document.getElementById('sjt-drawer-nav');

  /* ---------- Estrutura do menu (fonte única) ---------- */
  const NAV = [
    { label: 'Home', href: 'index.html' },
    { label: 'Paróquia', href: '#', sub: [
      { label: 'História', href: 'historia.html' },
      { label: 'Padres', href: 'padres.html' },
      { label: 'Horários de Missa', href: 'horarios.html' },
    ]},
    { label: 'Pastorais', href: '#', sub: [
      { label: 'Nossas Pastorais', href: 'pastorais.html' },
      { label: 'Grupos e Movimentos', href: 'movimentos.html' },
      { label: 'Comunidades', href: 'comunidades.html' },
    ]},
    { label: 'Destaques', href: 'noticias.html' },
    { label: 'Contato', href: 'contato.html' },
    { label: 'Dízimo', href: 'dizimo.html' },
  ];

  const SOCIAL_SVG = {
    Instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    Facebook:  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.2c0-.9.3-1.5 1.6-1.5h1.7V5.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4v2H8v3h2.4v7h3.1z"/></svg>',
    Watssap:  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="currentColor"><path d="M16.01 3C8.83 3 3 8.74 3 15.82c0 2.5.73 4.84 1.98 6.82L3 29l6.58-1.92a13.1 13.1 0 0 0 6.43 1.67C23.2 28.75 29 23 29 15.92 29 8.74 23.2 3 16.01 3zm0 23.5c-2 0-3.94-.54-5.62-1.56l-.4-.24-3.9 1.14 1.17-3.78-.26-.39a10.4 10.4 0 0 1-1.6-5.55c0-5.83 4.8-10.58 10.7-10.58 2.86 0 5.54 1.1 7.56 3.1a10.45 10.45 0 0 1 3.14 7.48c0 5.84-4.8 10.58-10.79 10.58zm5.87-7.9c-.32-.16-1.9-.93-2.2-1.03-.3-.11-.52-.16-.74.16-.22.31-.85 1.02-1.05 1.22-.19.21-.38.23-.7.08-.32-.16-1.37-.5-2.6-1.6-.96-.84-1.6-1.88-1.79-2.2-.19-.31-.02-.48.14-.63.15-.15.32-.39.48-.58.16-.18.22-.31.33-.52.11-.2.05-.39-.03-.55-.08-.15-.74-1.77-1.01-2.43-.27-.64-.54-.55-.74-.56h-.63c-.2 0-.52.08-.8.39-.27.31-1.05 1.02-1.05 2.5s1.08 2.9 1.23 3.1c.16.2 2.13 3.3 5.26 4.5.74.3 1.32.47 1.77.6.74.23 1.42.2 1.95.12.6-.09 1.9-.78 2.17-1.54.27-.76.27-1.4.19-1.54-.08-.14-.3-.22-.63-.38z"/></svg>',
  };

  /* ---------- Renderiza drawer mobile ---------- */
  function renderDrawer() {
    // Detecta a página atual
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    const groups = NAV.map((item, i) => {
      const chev = item.sub
        ? '<svg class="sjt-chev" viewBox="0 0 12 12"><path d="M3 4.5l3 3 3-3" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>'
        : '';
      
      // Determina se o item ou algum sub-item está ativo
      let isActive = item.href === currentPage;
      let activeSubItem = '';
      if (item.sub) {
        for (const sub of item.sub) {
          if (sub.href === currentPage) {
            isActive = true;
            activeSubItem = sub.href;
            break;
          }
        }
      }
      
      const sub = item.sub
        ? `<div class="sjt-drawer__sub"><div>${item.sub.map(s => {
            const activeClass = s.href === currentPage ? ' class="sjt-drawer__active"' : '';
            return `<a href="${s.href}"${activeClass}>${s.label}</a>`;
          }).join('')}</div></div>`
        : '';
      
      const tag = item.sub ? 'button' : 'a';
      const attr = item.sub ? 'type="button"' : `href="${item.href}"`;
      const activeClass = isActive ? ' sjt-drawer__active' : '';
      
      return `
        <div class="sjt-drawer__group" style="animation-delay:${0.05 * i + 0.05}s">
          <${tag} class="sjt-drawer__link${activeClass}" ${attr} data-has-sub="${!!item.sub}">
            <span>${item.label}</span>${chev}
          </${tag}>
          ${sub}
        </div>`;
    }).join('');

    const social = Object.entries(SOCIAL_SVG)
      .map(([k, v]) => `<li><a href="#" aria-label="${k}">${v}</a></li>`).join('');

    drawerNav.innerHTML = groups
      + `<ul class="sjt-drawer__social" aria-label="Redes sociais">${social}</ul>`;

    // bindings dos sub-toggles e fechamento ao clicar em link
    drawerNav.querySelectorAll('.sjt-drawer__link').forEach(el => {
      if (el.dataset.hasSub === 'true') {
        el.addEventListener('click', () => {
          // Remove active de todos os links
          drawerNav.querySelectorAll('.sjt-drawer__link').forEach(link => {
            link.classList.remove('sjt-drawer__active');
          });
          // Adiciona active ao link clicado
          el.classList.add('sjt-drawer__active');
          
          const sub = el.parentElement.querySelector('.sjt-drawer__sub');
          const chev = el.querySelector('.sjt-chev');
          sub.classList.toggle('is-open');
          chev && chev.classList.toggle('rot');
        });
      } else {
        el.addEventListener('click', () => {
          // Remove active de todos os links
          drawerNav.querySelectorAll('.sjt-drawer__link').forEach(link => {
            link.classList.remove('sjt-drawer__active');
          });
          // Adiciona active ao link clicado
          el.classList.add('sjt-drawer__active');
          
          closeDrawer();
        });
      }
    });
    drawerNav.querySelectorAll('.sjt-drawer__sub a, .sjt-drawer__cta')
      .forEach(a => a.addEventListener('click', closeDrawer));
  }

  /* ---------- Drawer mobile ---------- */
  function openDrawer() {
    burger.classList.add('is-open');
    burger.setAttribute('aria-expanded', 'true');
    drawer.classList.add('is-open');
    overlay.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('is-open');
    overlay.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  burger.addEventListener('click', () => {
    drawer.classList.contains('is-open') ? closeDrawer() : openDrawer();
  });
  overlay.addEventListener('click', closeDrawer);
  closeBt.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDrawer();
  });

  /* ---------- Active link (scroll spy simples + click) ---------- */
  const links = document.querySelectorAll('.sjt-menu .sjt-item');
  
  // Função para definir o link ativo baseado na página atual
  function setActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    links.forEach(li => {
      li.classList.remove('is-active');
      const a = li.querySelector('.sjt-link');
      const href = a?.getAttribute('href');
      
      // Verifica se o link direto matches
      if (href === currentPage) {
        li.classList.add('is-active');
      } else if (href !== '#') {
        // Se não é um link, checar se tem subitens que matcham
        li.classList.remove('is-active');
      }
      
      // Verifica submenus
      const subMenu = li.querySelector('.sjt-dropdown');
      if (subMenu) {
        let hasActiveSubitem = false;
        subMenu.querySelectorAll('a').forEach(subLink => {
          subLink.classList.remove('sjt-dropdown__active');
          const subHref = subLink.getAttribute('href');
          if (subHref === currentPage) {
            hasActiveSubitem = true;
            subLink.classList.add('sjt-dropdown__active');
          }
        });
        if (hasActiveSubitem) {
          li.classList.add('is-active');
        }
      }
    });
  }
  
  // Chamar ao carregar a página
  setActiveLink();
  
  links.forEach(li => {
    const a = li.querySelector('.sjt-link');
    a && a.addEventListener('click', () => {
      links.forEach(x => x.classList.remove('is-active'));
      li.classList.add('is-active');
    });
  });
  
  /* ---------- Click + Hover para dropdown com ARIA ---------- */
  const dropdownLinks = document.querySelectorAll('.sjt-link[aria-haspopup="true"]');
  const dropdownStates = new Map(); // Rastreia se foi aberto por click
  
  // Inicializa os estados
  dropdownLinks.forEach(link => {
    dropdownStates.set(link, { openedByClick: false, closeTimeout: null });
  });
  
  dropdownLinks.forEach(link => {
    const item = link.parentElement;
    
    // CLICK: toggle abrir/fechar
    link.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      const isExpanded = link.getAttribute('aria-expanded') === 'true';
      
      // Limpa timeout se existir
      dropdownLinks.forEach(otherLink => {
        const state = dropdownStates.get(otherLink);
        if (state.closeTimeout) clearTimeout(state.closeTimeout);
        otherLink.setAttribute('aria-expanded', 'false');
        state.openedByClick = false;
      });
      
      // Toggle do dropdown atual
      if (!isExpanded) {
        link.setAttribute('aria-expanded', 'true');
        dropdownStates.get(link).openedByClick = true;
      }
    });
    
    // MOUSEENTER: abre no hover, MAS respeita se foi aberto por click
    item.addEventListener('mouseenter', () => {
      // Limpa timeout se existir (usuario voltou com o mouse)
      const state = dropdownStates.get(link);
      if (state.closeTimeout) {
        clearTimeout(state.closeTimeout);
        state.closeTimeout = null;
      }
      
      // Se algum foi aberto por click, não muda
      let anyOpenedByClick = false;
      dropdownLinks.forEach(l => {
        if (dropdownStates.get(l).openedByClick) anyOpenedByClick = true;
      });
      
      if (anyOpenedByClick) return;
      
      // Caso contrário, abre este no hover
      dropdownLinks.forEach(otherLink => {
        otherLink.setAttribute('aria-expanded', 'false');
        dropdownStates.get(otherLink).openedByClick = false;
      });
      link.setAttribute('aria-expanded', 'true');
    });
    
    // MOUSELEAVE: fecha APENAS se foi aberto por hover, ou agenda fecha após 1s se por click
    item.addEventListener('mouseleave', () => {
      const state = dropdownStates.get(link);
      
      if (!state.openedByClick) {
        // Se foi aberto por hover, fecha imediatamente
        link.setAttribute('aria-expanded', 'false');
      } else {
        // Se foi aberto por click, agenda fechamento após 1 segundo
        state.closeTimeout = setTimeout(() => {
          link.setAttribute('aria-expanded', 'false');
          state.openedByClick = false;
          state.closeTimeout = null;
        }, 1000);
      }
    });
  });
  
  // Fecha dropdown ao clicar em um link dentro dele
  document.addEventListener('click', (e) => {
    if (e.target.closest('.sjt-dropdown a')) {
      e.stopPropagation();
      dropdownLinks.forEach(link => {
        const state = dropdownStates.get(link);
        if (state.closeTimeout) clearTimeout(state.closeTimeout);
        link.setAttribute('aria-expanded', 'false');
        state.openedByClick = false;
      });
    }
  });
  
  // Fecha dropdown ao clicar fora do menu
  document.addEventListener('click', (e) => {
    const clickedOnMenu = e.target.closest('.sjt-menu');
    if (!clickedOnMenu) {
      dropdownLinks.forEach(link => {
        const state = dropdownStates.get(link);
        if (state.closeTimeout) clearTimeout(state.closeTimeout);
        link.setAttribute('aria-expanded', 'false');
        state.openedByClick = false;
      });
    }
  });

  renderDrawer();
})();

// ===== SCROLL EFFECTS =====
(function () {
  // Adiciona data-scroll-animate a elementos para ativar animações
  const elementsToAnimate = document.querySelectorAll(
    '.section, .schedule-card, .contact-card, .footer-col, h2, h3, p'
  );

  if ('IntersectionObserver' in window) {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('scroll-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    elementsToAnimate.forEach(el => {
      observer.observe(el);
    });
  } else {
    // Fallback para navegadores sem suporte
    elementsToAnimate.forEach(el => {
      el.classList.add('scroll-in');
    });
  }

  // Parallax suave no scroll
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  if (parallaxElements.length > 0) {
    window.addEventListener('scroll', () => {
      parallaxElements.forEach(el => {
        const scrollPosition = window.pageYOffset;
        const distance = el.getAttribute('data-parallax') || 0.5;
        el.style.transform = `translateY(${scrollPosition * distance}px)`;
      });
    }, { passive: true });
  }
})();
