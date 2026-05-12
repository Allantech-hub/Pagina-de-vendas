/**
 * js/animations.js
 * Scroll-triggered fade-up animations via IntersectionObserver
 * Equivalente funcional do Framer Motion para HTML estático.
 *
 * Como usar: adicione a classe `fade-up` a qualquer elemento.
 * O estilo inicial (.fade-up) e o estado ativo (.is-visible)
 * estão definidos em css/style.css.
 */

(function () {
  "use strict";

  /**
   * Registra um IntersectionObserver para todos os elementos `.fade-up`.
   * Quando o elemento entra na viewport (20% de visibilidade),
   * a classe `is-visible` é adicionada, disparando a transição CSS.
   */
  function initScrollAnimations() {
    // Respeita preferência de redução de movimento do sistema operacional
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const targets = document.querySelectorAll(".fade-up");

    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            // Desconecta após animar para liberar recursos
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,   // 12% do elemento visível dispara a animação
        rootMargin: "0px 0px -40px 0px", // antecipa ligeiramente o trigger
      }
    );

    targets.forEach((el) => observer.observe(el));
  }

  // Aguarda o DOM estar pronto
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initScrollAnimations);
  } else {
    initScrollAnimations();
  }
})();
