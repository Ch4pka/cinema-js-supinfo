export function afficherMessage(texte) {
  document.getElementById("message").textContent = texte;
}

export function afficherCartes(liste, films, resumes) {
  let html = "";

  for (const film of films) {
    let image = film.Poster;
    if (image === "N/A") {
      image = "img/pas-d-affiche.svg";
    }

    const titre = film.Title.replaceAll('"', "&quot;");

    let resume = "";
    if (resumes && resumes[film.imdbID] && resumes[film.imdbID] !== "N/A") {
      resume = '<p class="carte__resume">' + resumes[film.imdbID] + "</p>";
    }

    html += `
      <li>
        <article class="carte">
          <img class="carte__affiche" src="${image}" alt="Affiche de ${titre}" width="200" height="300" loading="lazy" onerror="this.onerror=null;this.src='img/pas-d-affiche.svg'">
          <div class="carte__corps">
            <h2 class="carte__titre">${film.Title}</h2>
            <p class="carte__annee">${film.Year}</p>
            ${resume}
            <a class="carte__lien" href="movie.html?id=${film.imdbID}" aria-label="En savoir plus sur ${titre}">En savoir plus</a>
          </div>
        </article>
      </li>`;
  }

  liste.insertAdjacentHTML("beforeend", html);
}
