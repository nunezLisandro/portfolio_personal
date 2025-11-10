// Animación al hacer scroll
const secciones = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  secciones.forEach(sec => {
    const pos = sec.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      sec.classList.add("visible");
    }
  });
});

// Botón de Mis Proyectos
const btnProyectos = document.getElementById("btnProyectos");
btnProyectos.addEventListener("click", () => {
  alert("Todavía no tengo proyectos subidos, pero pronto los vas a ver acá 👨‍💻");
});
