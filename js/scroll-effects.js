// =========================================================
// Scroll Effects - Intersection Observer
// Lightweight animation trigger on scroll
// =========================================================

document.addEventListener('DOMContentLoaded', function() {
  // Configuração do Intersection Observer
  const observerOptions = {
    threshold: 0.15, // Ativa quando 15% do elemento está visível
    rootMargin: '0px 0px -50px 0px' // Dispara um pouco antes de chegar na tela
  };

  // Criar o observer
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Adiciona a classe quando entra na view
        entry.target.classList.add('in-view');
        // Opcional: deixa de observar depois que a animação rodou (melhor performance)
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Aplicar observer a todos os elementos com classe scroll-fade-in
  const elementsToAnimate = document.querySelectorAll('.scroll-fade-in');
  elementsToAnimate.forEach(element => {
    observer.observe(element);
  });

  // Adicionar scroll-fade-in automaticamente a certos elementos
  // para facilitar - você pode customizar os seletores abaixo
  const autoAnimateSelectors = [
    'section',
    'article',
    '.card',
    '.container-conteudo > div',
    'h2',
    'h3',
    'p:not(.intro)',
    '.horario-item',
    '.pastoral-card',
    '.movimento-card',
    '.noticia-card',
    '.sacerdote-card'
  ];

  // Adiciona classe aos elementos que não têm ainda
  autoAnimateSelectors.forEach(selector => {
    try {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => {
        // Não adiciona se já tem a classe ou é header/footer
        if (!el.classList.contains('scroll-fade-in') && 
            !el.closest('header') && 
            !el.closest('footer') &&
            el.offsetHeight > 0) {
          el.classList.add('scroll-fade-in');
          observer.observe(el);
        }
      });
    } catch(e) {
      // Ignora seletores inválidos
    }
  });
});
