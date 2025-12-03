/* -----------------------------------------------------------
   ANIMACIÓN DE ENTRADA (fade + slide)
----------------------------------------------------------- */

const elementos = document.querySelectorAll(
 "section, .card-h, .year-icon, .experience-card, .interaction-card, .presence-card, .hero-text"

);

function mostrarElementos() {
  const altura = window.innerHeight;

  elementos.forEach((el) => {
    const top = el.getBoundingClientRect().top;

    if (top < altura - 100) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", mostrarElementos);
window.addEventListener("load", mostrarElementos);

/* -----------------------------------------------------------
   SCROLL SUAVE PARA EL MENÚ
----------------------------------------------------------- */
const linksMenu = document.querySelectorAll("nav .nav-links a");

linksMenu.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const destino = document.querySelector(link.getAttribute("href"));
    if (!destino) return;

    window.scrollTo({
      top: destino.offsetTop - 90,
      behavior: "smooth",
    });
  });
});

/* -----------------------------------------------------------
   MENÚ HAMBURGUESA (abrir/cerrar)
----------------------------------------------------------- */
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("open");
  });
});
