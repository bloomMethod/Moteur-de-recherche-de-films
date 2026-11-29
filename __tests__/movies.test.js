import { 
    obtenerPeliculas,
    calcularTotalPaginas,
 } from "../js/movies.js";

describe("obtenerPeliculas", () => {
  test("doit retourner la liste des films lorsque l'API répond correctement", () => {
    const data = {
      Response: "True",
      Search: [
        { Title: "Interstellar", Year: "2014" },
        { Title: "Inception", Year: "2010" },
      ],
    };

    const resultat = obtenerPeliculas(data);

    expect(resultat).toEqual(data.Search);
  });
  test("doit retourner un tableau vide lorsque l'API ne trouve aucun film", () => {
    const data = {
      Response: "False",
      Error: "Movie not found!",
    };

    const resultat = obtenerPeliculas(data);

    expect(resultat).toEqual([]);
  });
});

describe("calcularTotalPaginas", () => {
  test("doit calculer le nombre de pages nécessaires", () => {
    const resultat = calcularTotalPaginas(100, 10);

    expect(resultat).toBe(10);
  });

  test("doit arrondir au nombre supérieur lorsqu'il reste des films", () => {
    const resultat = calcularTotalPaginas(23, 10);

    expect(resultat).toBe(3);
  });
});