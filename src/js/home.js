import { chercherFilms, chargerFilm } from "./api.js";
import { afficherCartes, afficherMessage } from "./affichage.js";

const liste = document.getElementById("liste-films");
const bouton = document.getElementById("bouton-plus");
const flecheGauche = document.getElementById("fleche-gauche");
const flecheDroite = document.getElementById("fleche-droite");
let page = 1;
let nombreFilms = 0;

function defiler(sens) {
  liste.scrollBy({ left: sens * liste.clientWidth * 0.8, behavior: "smooth" });
}

function majFleches() {
  flecheGauche.disabled = liste.scrollLeft <= 0;
  flecheDroite.disabled = liste.scrollLeft + liste.clientWidth >= liste.scrollWidth - 1;
}

async function chargerPlus() {
  afficherMessage("Chargement…");
  bouton.disabled = true;

  try {
    const data = await chercherFilms("marvel", page);
    if (data.Response === "False") {
      afficherMessage("Erreur : " + data.Error);
      bouton.hidden = false;
      bouton.disabled = false;
      return;
    }

    const resumes = {};
    await Promise.all(
      data.Search.map(async function (film) {
        const detail = await chargerFilm(film.imdbID, "short");
        resumes[film.imdbID] = detail.Plot;
      })
    );

    const premierChargement = page === 1;
    afficherCartes(liste, data.Search, resumes);
    nombreFilms += data.Search.length;
    page += 1;
    if (!premierChargement) {
      defiler(1);
    }
    majFleches();
    bouton.hidden = nombreFilms >= Number(data.totalResults);
    afficherMessage("");
  } catch (erreur) {
    afficherMessage("Impossible de charger les films");
    bouton.hidden = false;
  }

  bouton.disabled = false;
}

bouton.addEventListener("click", chargerPlus);
flecheGauche.addEventListener("click", function () { defiler(-1); });
flecheDroite.addEventListener("click", function () { defiler(1); });
liste.addEventListener("scroll", majFleches);
majFleches();
chargerPlus();
