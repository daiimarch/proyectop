document.addEventListener("DOMContentLoaded", () => {
  const botones = document.querySelectorAll(".btn-receta");

  botones.forEach(boton => {
    boton.addEventListener("click", () => {
      const receta = boton.nextElementSibling;

      if (!receta) return;

      receta.classList.toggle("oculto");

      if (receta.classList.contains("oculto")) {
        boton.textContent = "Ver receta";
      } else {
        boton.textContent = "Ocultar receta";
      }
    });
  });
});