const API_URL = "https://www.omdbapi.com/";
const API_KEY = "650d6450";

export async function buscarPeliculasAPI(termino, pagina = 1) {
  const params = new URLSearchParams({
    s: termino,
    apikey: API_KEY,
    page: pagina,
  });

  const response = await fetch(`${API_URL}?${params}`);

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  return await response.json();
}
