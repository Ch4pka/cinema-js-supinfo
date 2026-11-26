import { API_KEY } from "./config.js";

const URL_API = "https://www.omdbapi.com/?apikey=" + API_KEY;

export async function chercherFilms(titre, page) {
  const reponse = await fetch(
    URL_API + "&type=movie&s=" + encodeURIComponent(titre) + "&page=" + page,
  );
  return await reponse.json();
}

export async function chargerFilm(id, plot) {
  const reponse = await fetch(URL_API + "&i=" + id + "&plot=" + plot);
  return await reponse.json();
}
