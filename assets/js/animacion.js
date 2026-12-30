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
