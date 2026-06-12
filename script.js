/*
  script.js
  Interatividade: animação dos cards da linha do tempo usando IntersectionObserver
  Comentários em português para facilitar a compreensão.
*/

document.addEventListener('DOMContentLoaded', function () {
  // Seleciona todos os itens da linha do tempo
  const items = document.querySelectorAll('.timeline-item');

  // Opções do observer: quando 15% do card estiver visível, considerar 'visto'
  const options = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  // Callback do IntersectionObserver
  const observerCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Adiciona classe que dispara a animação via CSS
        entry.target.classList.add('in-view');
        // Opcional: deixar de observar após entrar em vista para melhorar performance
        observer.unobserve(entry.target);
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, options);

  // Observa cada item
  items.forEach(item => {
    // Define a variável CSS de delay a partir do atributo data-delay (em ms)
    const delay = item.getAttribute('data-delay') || '0';
    item.style.setProperty('--delay', delay + 'ms');
    observer.observe(item);

    // Permitir ativar a animação ao focar via teclado (acessibilidade)
    const content = item.querySelector('.timeline-content');
    if (content) {
      content.addEventListener('focus', () => {
        item.classList.add('in-view');
        observer.unobserve(item);
      });
    }
  });

});
