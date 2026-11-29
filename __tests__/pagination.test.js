import {
  calcularPaginaAnterior,
  calcularPaginaSiguiente,
  hayPaginaAnterior,
  hayPaginaSiguiente,
} from "../js/pagination.js";

describe("calculer les pages", () => {
  test("doit retourner la page précédente", () => {
    const resultat = calcularPaginaAnterior(3);

    expect(resultat).toBe(2);
  });

  test("ne doit pas retourner une page inférieure à 1", () => {
    const resultat = calcularPaginaAnterior(1);

    expect(resultat).toBe(1);
  });

  test("doit retourner la page suivante", () => {
    const resultat = calcularPaginaSiguiente(2, 5);

    expect(resultat).toBe(3);
  });

  test("ne doit pas dépasser le nombre total de pages", () => {
    const resultat = calcularPaginaSiguiente(5, 5);

    expect(resultat).toBe(5);
  });

  test("doit retourner true lorsqu'une page précédente existe", () => {
    const resultat = hayPaginaAnterior(2);

    expect(resultat).toBe(true);
  });

  test("doit retourner false lorsqu'il n'existe pas de page précédente", () => {
    const resultat = hayPaginaAnterior(1);

    expect(resultat).toBe(false);
  });

  
  test("doit retourner true lorsqu'une page suivante existe", () => {
    const resultat = hayPaginaSiguiente(2, 5);

    expect(resultat).toBe(true);
  });

  test("doit retourner false lorsqu'il n'existe pas de page suivante", () => {
    const resultat = hayPaginaSiguiente(5, 5);

    expect(resultat).toBe(false);
  });
});
