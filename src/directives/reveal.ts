import type { Directive } from 'vue';

/**
 * Revela o elemento quando ele entra na tela. O valor opcional é um atraso em ms, para escalonar listas.
 * O estilo fica em style.css (.reveal) e respeita "reduzir movimento" do sistema.
 */
const observer =
    typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
              (entries) => {
                  for (const entry of entries) {
                      if (entry.isIntersecting) {
                          entry.target.classList.add('is-visible');
                          observer?.unobserve(entry.target);
                      }
                  }
              },
              { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
          );

export const vReveal: Directive<HTMLElement, number | undefined> = {
    mounted(el, { value }) {
        el.classList.add('reveal');

        if (value) {
            el.style.setProperty('--reveal-delay', `${value}ms`);
        }

        if (observer) {
            observer.observe(el);
        } else {
            el.classList.add('is-visible');
        }
    },
    unmounted(el) {
        observer?.unobserve(el);
    },
};
