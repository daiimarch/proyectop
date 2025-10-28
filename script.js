document.addEventListener("DOMContentLoaded", () => {

  const saludos = ["Visita nuestro catálogo para ver nuestras recomendaciones para una alimentación sana o lee el por qué de la importancia de cuidar nuestra salud en la parte inferior de la pagina.", "Tenemos diferentes categorías para cada comida del día."];
  let indiceSaludo = 0;
  const pSaludo = document.getElementById("saludo");

  document.getElementById("btn-cambiar").addEventListener("click", () => {
    indiceSaludo = (indiceSaludo + 1) % saludos.length;
    pSaludo.textContent = saludos[indiceSaludo];
  });
})

const inputBuscar = document.getElementById('buscador');
const btnBuscar = document.getElementById('btn-buscar');
const listaCategorias = document.getElementById('lista-categorias');
const btnOrdenar = document.getElementById('btn-ordenar');

let ordenAscendente = true;

const categorias = {
  "desayunos": "desayunos.html",
  "almuerzos": "almuerzos.html",
  "cenas": "cenas.html",
  "meriendas": "meriendas.html",
  "postres": "postres.html",
  "bebidas": "bebidas.html"
};

inputBuscar.addEventListener('focus', () => {
  listaCategorias.classList.remove('oculto');
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('#catalogo')) {
    listaCategorias.classList.add('oculto');
  }
});

inputBuscar.addEventListener('input', () => {
  const filtro = inputBuscar.value.toLowerCase();
  const items = listaCategorias.querySelectorAll('li');

  items.forEach(item => {
    const texto = item.textContent.toLowerCase();
    item.style.display = texto.includes(filtro) ? 'block' : 'none';
  });
});

function buscarCategoria() {
  const texto = inputBuscar.value.trim().toLowerCase();

  if (categorias[texto]) {
    window.location.href = categorias[texto];
  } else {
    alert("No se encontró esa categoría. Intenta escribir: Desayunos, Almuerzos, Cenas o Bebidas.");
  }
}

btnBuscar.addEventListener('click', buscarCategoria);
inputBuscar.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') buscarCategoria();
});

listaCategorias.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    const url = e.target.getAttribute('data-url');
    window.location.href = url;
  }
});

btnOrdenar.addEventListener('click', () => {
  const items = Array.from(listaCategorias.querySelectorAll('li'));
  items.sort((a, b) => {
    const textoA = a.textContent.toLowerCase();
    const textoB = b.textContent.toLowerCase();
    return ordenAscendente ? textoA.localeCompare(textoB) : textoB.localeCompare(textoA);
  });

  listaCategorias.innerHTML = "";
  items.forEach(item => listaCategorias.appendChild(item));

  ordenAscendente = !ordenAscendente;
  btnOrdenar.textContent = ordenAscendente ? "Ordenar A-Z" : "Ordenar Z-A";
});


btnBuscar.addEventListener('click', buscarCategoria);
inputBuscar.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') buscarCategoria();
});


const form = document.getElementById("form-contacto");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("🌿 Tu mensaje se envió correctamente. ¡Gracias por contactarte con Galería Saludable!");
    form.reset();
  });
}
