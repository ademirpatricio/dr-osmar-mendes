// Animação de entrada: o elemento surge com uma subida curta, uma vez só.
// Para animar algo, coloque data-entrada nele. Em listas, data-entrada="itens" anima cada item.
// O visual da animação fica no global.css.
const alvos = document.querySelectorAll('[data-entrada]:not([data-entrada="itens"]), [data-entrada="itens"] > *');
const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;

const observador = new IntersectionObserver((entradas) => {
  // Quem aparece junto entra em sequência, com um intervalo pequeno
  entradas
    .filter((entrada) => entrada.isIntersecting)
    .forEach(({ target }, ordem) => {
      target.style.animationDelay = `${ordem * 90}ms`;
      target.classList.replace('entrada-espera', 'entrada');
      observador.unobserve(target);
    });
}, { rootMargin: '0px 0px -10%' });

if (!menosMovimento) {
  alvos.forEach((alvo) => {
    // Só esconde o que ainda está abaixo da tela. O que já aparece fica como está.
    if (alvo.getBoundingClientRect().top < innerHeight) return;
    alvo.classList.add('entrada-espera');
    observador.observe(alvo);
  });
}
