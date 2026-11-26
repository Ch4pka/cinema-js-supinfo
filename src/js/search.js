import { chercherFilms } from "./api.js";
import { afficherCartes, afficherMessage } from "./affichage.js";

const champ = document.getElementById("recherche");
const liste = document.getElementById("liste-films");
const bouton = document.getElementById("bouton-plus");
let recherche = "";
let page = 1;
let nombreFilms = 0;
let minuteur;

async function chargerResultats() {
  const titre = recherche;
  afficherMessage("Recherche…");

  try {
    const data = await chercherFilms(titre, page);

    if (titre !== recherche) {
      return;
    }

    if (data.Response === "False") {
      if (data.Error === "Movie not found!" || data.Error === "Too many results.") {
        afficherMessage("Aucun film trouvé pour « " + titre + " »");
      } else {
        afficherMessage("Erreur : " + data.Error);
      }
      return;
    }

    afficherCartes(liste, data.Search);
    nombreFilms += data.Search.length;
    page += 1;
    bouton.hidden = nombreFilms >= Number(data.totalResults);
    afficherMessage(data.totalResults + " résultat(s) pour « " + titre + " »");
  } catch (erreur) {
    afficherMessage("Impossible de faire la recherche");
  }
}

function nouvelleRecherche() {
  recherche = champ.value.trim();
  page = 1;
  nombreFilms = 0;
  liste.innerHTML = "";
  bouton.hidden = true;

  if (recherche.length < 2) {
    if (recherche === "") {
      afficherMessage("");
    } else {
      afficherMessage("Tapez au moins 2 lettres");
    }
    return;
  }

  chargerResultats();
}

champ.addEventListener("input", function () {
  clearTimeout(minuteur);
  minuteur = setTimeout(nouvelleRecherche, 400);
});

bouton.addEventListener("click", chargerResultats);
