const people = [
  {"id":"h8q6m","name":"Alice","joke":"Même un double espresso ne sauvera pas cette réponse.","video":""},
  {"id": "m7z4q", "slug": "capucine", "name": "Capucine", "joke": "Patte de velours, verdict sans appel.", "description": "Le chat lève la patte devant une empreinte.", "video": ""},
  {"id": "x5t9p", "slug": "cassandra", "name": "Cassandra", "joke": "Même le café ne sauvera pas cette réponse.", "description": "La tasse tremble et le café déborde.", "video": ""},
  {"id": "f3w8n", "slug": "gabriel", "name": "Gabriel", "joke": "Erreur 404. Bon prénom introuvable.", "description": "Un message d’erreur bondit au-dessus de l’ordinateur.", "video": ""},
  {"id": "v8j3k", "slug": "gaelle", "name": "Gaëlle", "joke": "Expérience ratée. Le laboratoire nie toute responsabilité.", "description": "Des bulles s’échappent de l’expérience du savant fou.", "video": ""},
  {"id": "t6q4z", "slug": "johan", "name": "Johan", "joke": "Ce prénom vient de passer au coupe-bordure.", "description": "Le jardinier sursaute pendant que les brins d’herbe volent.", "video": ""},
  {"id": "p8m2x", "slug": "laetitia", "name": "Laetitia", "joke": "Oups, on a perdu le fil.", "description": "La tricoteuse se balance pendant qu’une pelote se déroule.", "video": ""},
  {"id": "g4v9s", "slug": "lilou", "name": "Lilou", "joke": "Game over. Même pas de point de sauvegarde.", "description": "Un écran en pixels annonce la fin de la partie.", "video": ""},
  {"id": "r2f7b", "slug": "louise", "name": "Louise", "joke": "La naine recule. Ce prénom lui paraît louche.", "description": "La naine recule et tire un sourcil en voyant un point d’interrogation.", "video": ""},
  {"id": "k9c5h", "slug": "madeline", "name": "Madeline", "joke": "La fleur a perdu tous ses pétales en attendant la bonne réponse.", "description": "Les pétales tombent autour du nain fleuri.", "video": ""},
  {"id": "w7s2d", "slug": "mamie-gigi", "name": "Mamie Gigi", "joke": "Même la tortue a eu le temps de trouver.", "description": "La tortue traverse tranquillement l’écran avec son nain.", "video": ""},
  {"id": "n4h8y", "slug": "mewen", "name": "Mewen", "joke": "Clic. Le raté est dans l’album.", "description": "Un cadre photo se referme autour du nain photographe.", "video": ""},
  {"id": "s6y3v", "slug": "papy-bernard", "name": "Papy Bernard", "joke": "Papy a mesuré. On est à côté de la plaque.", "description": "Une règle glisse à côté du nain bricoleur.", "video": ""},
  {"id": "d9k2f", "slug": "seb", "name": "Seb", "joke": "Même la télécommande a perdu le contrôle.", "description": "Le nain à la télécommande zigzague et perd le signal.", "video": ""},
  {"id": "y5b7r", "slug": "thierry-merdi", "name": "Thierry Merdi", "joke": "Gros riff, fausse note.", "description": "Des notes de musique rebondissent autour du nain punk.", "video": ""},
  {"id": "b3r6m", "slug": "thierry-dubois", "name": "Thierry Dubois", "joke": "Le bonnet penche. Le verdict est sans appel.", "description": "Le nain secoue la tête sous son grand bonnet.", "video": ""}
];

const salonCanardRoyale = "https://canard-royale-production.up.railway.app/";

const question = document.querySelector("#question");
const form = document.querySelector("#jeu");
const select = document.querySelector("#prenom");
const failure = document.querySelector("#echec");
const success = document.querySelector("#succes");
const gif = document.querySelector("#gif");
const video = document.querySelector("#video");
const pending = document.querySelector("#attente");
const current = people.find((person) => person.id === document.documentElement.dataset.nain);

function shuffle(choices) {
  for (let index = choices.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [choices[index], choices[other]] = [choices[other], choices[index]];
  }
  return choices;
}

function show(outcome) {
  question.hidden = true;
  outcome.hidden = false;
  outcome.querySelector("h1").focus();
}

if (current) {
  const choices = shuffle([...people]);
  for (const { id, name } of choices) {
    select.add(new Option(name, id));
  }
  form.hidden = false;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!select.value) return;

    if (select.value !== current.id) {
      document.querySelector("#blague").textContent = current.joke;
      gif.alt = "Un homme en costume réagit avec surprise.";
      gif.hidden = false;
      gif.width = 480;
      gif.height = 480;
      const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
      gif.src = reducedMotion ? "assets/gifs/wow.jpg" : "assets/gifs/wow.gif";
      show(failure);
      return;
    }

    document.querySelector("#bravo").textContent = `Bravo, ${current.name} !`;
    show(success);
    // La bonne réponse ouvre le même salon, sans transmettre le prénom.
    // Le lien reste disponible si la navigation automatique est interrompue.
    video.hidden = true;
    pending.hidden = false;
    const lien = document.createElement("a");
    lien.href = salonCanardRoyale;
    lien.textContent = "Rejoindre Canard Royale";
    pending.replaceChildren(document.createTextNode("Direction le salon ! "), lien);
    window.location.assign(salonCanardRoyale);
  });

  document.querySelector("#reessayer").addEventListener("click", () => {
    failure.hidden = true;
    gif.hidden = true;
    gif.removeAttribute("src");
    question.hidden = false;
    form.reset();
    select.focus();
  });
}
