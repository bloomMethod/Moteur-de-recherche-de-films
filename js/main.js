import { buscarPeliculasAPI } from "./api.js";

import { obtenerPeliculas, calcularTotalPaginas } from "./movies.js";

import {
  calcularPaginaAnterior,
  calcularPaginaSiguiente,
  hayPaginaAnterior,
  hayPaginaSiguiente,
} from "./pagination.js";

//  DOM ELEMENTS

const input = document.getElementById("buscar");
const buscar = document.getElementById("btn-buscar");
const resultados = document.getElementById("lista-peliculas");
const paginacion = document.getElementById("paginacion");
const explorar = document.getElementById("explorar");
const totalResults = document.getElementById("total-results");

// APP STATE

let peliculas = [];
let paginaActual = 1;
let totalPaginas = 1;
let terminoBusqueda = "";

const resultadosPorPagina = 10;

async function buscadorDePeliculas(pelicula, pagina = 1) {
  try {
    resultados.classList.remove("catalog__list--active");
    resultados.innerHTML = "";
    explorar.innerText = 'Résultats pour "' + terminoBusqueda + '"';
    paginacion.innerHTML = "";
    totalResults.innerText = "";
    totalResults.classList.add("catalog__total--hidden");

    const data = await buscarPeliculasAPI(pelicula, pagina);

    peliculas = obtenerPeliculas(data);

    if (peliculas.length === 0) {
      mostrarMensajeVacio(
        "Nous n'avons trouvé aucun film portant ce titre. Essayez une autre recherche.",
      );
      return;
    }

    paginaActual = pagina;

    totalPaginas = calcularTotalPaginas(data.totalResults, resultadosPorPagina);

    totalResults.classList.remove("catalog__total--hidden");
    totalResults.innerText = `${data.totalResults} résultats`;

    mostrarPeliculas(peliculas);
    crearPaginacion();
  } catch (error) {
    console.error("Erreur lors de la recherche :", error);

    mostrarMensajeVacio("Impossible de trouver le film.");
  }
}

function mostrarMensajeVacio(mensaje) {
  const div = document.createElement("div");
  const p = document.createElement("p");

  div.classList.add("catalog__empty");

  p.innerText = mensaje;

  div.appendChild(p);
  resultados.appendChild(div);

  totalResults.classList.add("catalog__total--hidden");
}

function mostrarPeliculas(lista) {
  resultados.innerHTML = "";
  resultados.classList.add("catalog__list--active");

  for (let i = 0; i < lista.length; i++) {
    let pelicula = lista[i];

    const div = document.createElement("div");
    const divImg = document.createElement("div");
    const titulo = document.createElement("h2");
    const año = document.createElement("p");
    const poster = document.createElement("img");

    titulo.innerText = pelicula.Title;
    año.innerText = pelicula.Year;

    poster.src = pelicula.Poster;
    poster.setAttribute("alt", "Poster non disponible");

    div.classList.add("movie-card");
    divImg.classList.add("movie-card__poster");
    poster.classList.add("movie-card__image");
    titulo.classList.add("movie-card__title");
    año.classList.add("movie-card__year");

    divImg.appendChild(poster);
    div.appendChild(divImg);
    div.appendChild(titulo);
    div.appendChild(año);

    resultados.appendChild(div);

    poster.addEventListener("error", function () {
      const texto = document.createElement("span");

      texto.textContent = poster.alt;
      texto.classList.add("movie-card__image-error");

      poster.replaceWith(texto);
    });
  }
}

function crearPaginacion() {
  paginacion.innerHTML = "";

  if (totalPaginas <= 1) {
    return;
  }

  const anterior = document.createElement("button");
  const siguiente = document.createElement("button");
  const numeroPagina = document.createElement("span");

  anterior.innerText = "← Précédent";
  siguiente.innerText = "Suivant →";

  numeroPagina.innerText = "Page " + paginaActual + " de " + totalPaginas;

  anterior.disabled = !hayPaginaAnterior(paginaActual);
  siguiente.disabled = !hayPaginaSiguiente(paginaActual, totalPaginas);

  anterior.classList.add("pagination__button");
  siguiente.classList.add("pagination__button");
  numeroPagina.classList.add("pagination__status");

  anterior.addEventListener("click", function () {
    buscadorDePeliculas(terminoBusqueda, calcularPaginaAnterior(paginaActual));
  });

  siguiente.addEventListener("click", function () {
    buscadorDePeliculas(
      terminoBusqueda,
      calcularPaginaSiguiente(paginaActual, totalPaginas),
    );
  });

  paginacion.appendChild(anterior);
  paginacion.appendChild(numeroPagina);
  paginacion.appendChild(siguiente);
}

input.addEventListener("keyup", function (e) {
  if (e.key === "Enter") {
    buscar.click();
  }
});

buscar.addEventListener("click", function () {
  terminoBusqueda = input.value.trim();

  if (terminoBusqueda === "") {
    return;
  }

  paginaActual = 1;

  buscadorDePeliculas(terminoBusqueda, paginaActual);
});
