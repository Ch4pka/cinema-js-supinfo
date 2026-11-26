import { chargerFilm } from "./api.js";
import { afficherMessage } from "./affichage.js";

const zone = document.getElementById("film");
const id = new URLSearchParams(location.search).get("id");

function texte(valeur) {
  if (!valeur || valeur === "N/A") {
    return "Non renseigné";
  }
  return valeur;
}

function formaterDate(date) {
  if (!date || date === "N/A") {
    return "Non renseignée";
  }
  const mois = { Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06", Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12" };
  const morceaux = date.split(" ");
  return morceaux[0].padStart(2, "0") + "/" + mois[morceaux[1]] + "/" + morceaux[2];
}

async function afficherFilm() {
  if (!id) {
    afficherMessage("Aucun film sélectionné");
    return;
  }

  try {
    const film = await chargerFilm(id, "full");

    if (film.Response === "False") {
      afficherMessage("Film introuvable : " + film.Error);
      return;
    }

    let image = film.Poster;
    if (image === "N/A") {
      image = "img/pas-d-affiche.svg";
    }

    let genres = "";
    if (film.Genre !== "N/A") {
      for (const genre of film.Genre.split(", ")) {
        genres += "<li>" + genre + "</li>";
      }
    }

    let notes = "";
    for (const note of film.Ratings) {
      notes += "<dt>" + note.Source + "</dt><dd>" + note.Value + "</dd>";
    }

    document.title = film.Title + " – Stream MOViE";
    zone.innerHTML = `
      <img class="fiche__affiche" src="${image}" alt="Affiche de ${film.Title.replaceAll('"', "&quot;")}" width="300" height="450" onerror="this.onerror=null;this.src='img/pas-d-affiche.svg'">
      <div>
        <h1 class="fiche__titre">${film.Title} <span class="fiche__annee">(${texte(film.Year)})</span></h1>
        <ul class="etiquettes" aria-label="Genres">${genres}</ul>
        <h2 class="fiche__rubrique">Résumé</h2>
        <p class="fiche__resume">${texte(film.Plot)}</p>
        <dl class="infos">
          <dt>Acteurs</dt><dd>${texte(film.Actors)}</dd>
          <dt>Sortie DVD</dt><dd>${formaterDate(film.DVD)}</dd>
          ${notes}
        </dl>
      </div>`;
    afficherMessage("");
  } catch (erreur) {
    afficherMessage("Impossible de charger le film");
  }
}

afficherFilm();
