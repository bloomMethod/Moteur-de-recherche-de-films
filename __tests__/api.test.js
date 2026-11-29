import { jest } from "@jest/globals";
import { buscarPeliculasAPI } from "../js/api.js";

const fetchOriginal = globalThis.fetch;
const fetchMock = jest.fn();

beforeEach(() => {
  globalThis.fetch = fetchMock;
  fetchMock.mockReset();
});

afterAll(() => {
  globalThis.fetch = fetchOriginal;
});

describe("buscarPeliculasAPI", () => {
  test("doit retourner les données lorsque la requête réussit", async () => {
    const donnees = {
      Response: "True",
      Search: [
        { Title: "Interstellar", Year: "2014" },
        { Title: "Inception", Year: "2010" },
      ],
    };

    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => donnees,
    });

    const resultat = await buscarPeliculasAPI("Batman");

    expect(resultat).toEqual(donnees);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
  test("doit lancer une erreur lorsque la réponse HTTP échoue", async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 500,
    });

    await expect(buscarPeliculasAPI("Batman")).rejects.toThrow(
      "Error HTTP: 500",
    );
  });
  test("doit construire correctement l'URL avec les paramètres de recherche", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ Response: "True", Search: [] }),
    });

    await buscarPeliculasAPI("Batman", 2);

    const url = new URL(fetchMock.mock.calls[0][0]);

    expect(url.searchParams.get("s")).toBe("Batman");
    expect(url.searchParams.get("page")).toBe("2");
    expect(url.searchParams.has("apikey")).toBe(true);
    expect(url.origin).toBe("https://www.omdbapi.com");
  });
});
