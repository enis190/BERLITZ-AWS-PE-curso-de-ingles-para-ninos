// Agrega .is_visible a los elementos .reveal cuando entran en pantalla
document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is_visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is_visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -8% 0px"
    }
  );

  items.forEach((el) => {
    // Los del banner se muestran al cargar, sin esperar el scroll
    if (el.classList.contains("reveal_on_load")) {
      requestAnimationFrame(() => el.classList.add("is_visible"));
    } else {
      io.observe(el);
    }
  });
});

// Boton "subir": oculto mientras el banner principal esta en pantalla
document.addEventListener("DOMContentLoaded", () => {
  const boton = document.querySelector(".c-subir");
  const banner = document.querySelector(".banner_ninos");
  if (!boton) return;

  // Al terminar la columna del formulario, el boton pasa al borde derecho
  const columna = document.querySelector(".layout_form");
  if (columna) {
    const ubicar = () => {
      const fin = columna.getBoundingClientRect().bottom;
      boton.classList.toggle("al_borde", fin <= boton.offsetTop);
    };
    window.addEventListener("scroll", ubicar, { passive: true });
    window.addEventListener("resize", ubicar);
    ubicar();
  }

  if (!banner || !("IntersectionObserver" in window)) {
    boton.classList.add("active");
    return;
  }

  new IntersectionObserver(([entry]) => {
    boton.classList.toggle("active", !entry.isIntersecting);
  }).observe(banner);
});
