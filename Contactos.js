// Animación al aparecer
const elementos = document.querySelectorAll(".fade-in");

function mostrar() {
  elementos.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", mostrar);
mostrar();
