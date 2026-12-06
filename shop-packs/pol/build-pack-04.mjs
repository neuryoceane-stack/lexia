/**
 * Pack 4 — Médias & réseaux sociaux (langue pol).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "media", definition: "moyens de communication de masse (pl.)", type: "" },
  { terme: "prasa", definition: "ensemble des journaux et des périodiques (ż.)", type: "" },
  { terme: "gazeta", definition: "journal quotidien imprimé (ż.)", type: "" },
  { terme: "czasopismo", definition: "publication qui paraît à intervalles réguliers (n.)", type: "" },
  { terme: "magazyn", definition: "revue illustrée, et non un magasin (m.)", type: "" },
  { terme: "wiadomości", definition: "informations du jour à la télévision ou en ligne (pl.)", type: "" },
  { terme: "informacja", definition: "renseignement porté à la connaissance du public (ż.)", type: "" },
  { terme: "artykuł", definition: "texte publié dans un journal ou sur un site (m.)", type: "" },
  { terme: "nagłówek", definition: "titre placé en tête d'un article (m.)", type: "" },
  { terme: "dziennikarz", definition: "professionnel qui recueille et rédige l'actualité (m.)", type: "" },
  { terme: "redakcja", definition: "équipe qui prépare un journal ou une émission (ż.)", type: "" },
  { terme: "reportaż", definition: "récit d'un événement vu sur le terrain (m.)", type: "" },
  { terme: "wywiad", definition: "entretien accordé à un journaliste (m.)", type: "" },
  { terme: "felieton", definition: "chronique personnelle et ironique dans un journal (m.)", type: "" },
  { terme: "reklama", definition: "publicité pour vendre un produit, et non une réclamation (ż.)", type: "" },
  { terme: "telewizja", definition: "diffusion d'images à domicile par écran (ż.)", type: "" },
  { terme: "program", definition: "émission diffusée à la télévision ou à la radio (m.)", type: "" },
  { terme: "audycja", definition: "émission de radio (ż.)", type: "" },
  { terme: "radio", definition: "poste ou station qui diffuse des sons (n.)", type: "" },
  { terme: "podcast", definition: "émission audio à écouter quand on veut (m.)", type: "" },
  { terme: "kanał", definition: "chaîne de télévision ou de vidéos en ligne (m.)", type: "" },
  { terme: "film", definition: "œuvre projetée sur un écran, ou vidéo (m.)", type: "" },
  { terme: "nagranie", definition: "enregistrement de sons ou d'images (n.)", type: "" },
  { terme: "transmisja na żywo", definition: "diffusion d'un événement en direct (ż.)", type: "" },
  { terme: "widz", definition: "personne qui regarde un programme (m.)", type: "" },
  { terme: "słuchacz", definition: "personne qui écoute la radio ou un podcast (m.)", type: "" },
  { terme: "czytelnik", definition: "personne qui lit un journal ou un site (m.)", type: "" },
  { terme: "odbiorca", definition: "public visé par un message ou un contenu (m.)", type: "" },
  { terme: "internauta", definition: "personne qui navigue sur Internet (m.)", type: "" },
  { terme: "użytkownik", definition: "personne qui se sert d'un réseau ou d'une application (m.)", type: "" },
  { terme: "konto", definition: "espace personnel créé sur une plateforme (n.)", type: "" },
  { terme: "profil", definition: "page de présentation d'un utilisateur (m.)", type: "" },
  { terme: "wpis", definition: "message publié sur un réseau social (m.)", type: "" },
  { terme: "komentarz", definition: "réaction écrite sous une publication (m.)", type: "" },
  { terme: "polubienie", definition: "pouce levé qui signale que l'on aime (n.)", type: "" },
  { terme: "udostępnienie", definition: "republication d'un contenu pour ses abonnés (n.)", type: "" },
  { terme: "obserwujący", definition: "personne abonnée à un compte (m.)", type: "" },
  { terme: "zasięg", definition: "nombre de personnes touchées par une publication (m.)", type: "" },
  { terme: "hasztag", definition: "mot-clé précédé d'un dièse pour classer un message (m.)", type: "" },
  { terme: "wiadomość prywatna", definition: "message envoyé à une seule personne en ligne (ż.)", type: "" },
  { terme: "czat", definition: "conversation écrite en temps réel (m.)", type: "" },
  { terme: "zdjęcie", definition: "image prise par un appareil photo (n.)", type: "" },
  { terme: "relacja", definition: "récit d'un événement, ou courte vidéo éphémère en ligne (ż.)", type: "" },
  { terme: "influencer", definition: "personne dont les avis pèsent sur les réseaux (m.)", type: "" },
  { terme: "blog", definition: "site personnel où l'on publie des textes (m.)", type: "" },
  { terme: "serwis informacyjny", definition: "site ou bulletin qui diffuse l'actualité (m.)", type: "" },
  { terme: "portal", definition: "grand site web qui regroupe plusieurs services (m.)", type: "" },
  { terme: "aplikacja", definition: "programme installé sur un téléphone (ż.)", type: "" },
  { terme: "powiadomienie", definition: "alerte qui s'affiche sur un écran (n.)", type: "" },
  { terme: "hasło", definition: "code secret qui protège un compte (n.)", type: "" },
  { terme: "prywatność", definition: "protection de la vie personnelle (ż.)", type: "" },
  { terme: "cenzura", definition: "contrôle qui interdit certains contenus (ż.)", type: "" },
  { terme: "dezinformacja", definition: "diffusion volontaire de fausses nouvelles (ż.)", type: "" },
  { terme: "fałszywa wiadomość", definition: "information inventée qui se fait passer pour vraie (ż.)", type: "" },
  { terme: "plotka", definition: "bruit qui circule sans preuve (ż.)", type: "" },
  { terme: "sensacja", definition: "nouvelle choc qui fait beaucoup de bruit (ż.)", type: "" },
  { terme: "sondaż", definition: "enquête qui mesure l'opinion d'un échantillon (m.)", type: "" },
  { terme: "opinia publiczna", definition: "avis général de la population sur un sujet (ż.)", type: "" },
  { terme: "wolność prasy", definition: "droit des journaux de publier sans contrainte (ż.)", type: "" },
  { terme: "źródło", definition: "origine d'une information (n.)", type: "" },
  { terme: "sprostowanie", definition: "correction publique d'une erreur publiée (n.)", type: "" },
  { terme: "algorytm", definition: "suite de règles qui trie les contenus affichés (m.)", type: "" },
  { terme: "subskrypcja", definition: "abonnement payant à un contenu (ż.)", type: "" },
  { terme: "trend", definition: "sujet ou mode très suivi du moment (m.)", type: "" },
  { terme: "hejt", definition: "flot de commentaires haineux en ligne (m.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "publikować", definition: "mettre un contenu en ligne ou dans la presse (dokonany : opublikować)", type: "" },
  { terme: "komentować", definition: "donner son avis sous une publication (dokonany : skomentować)", type: "" },
  { terme: "udostępniać", definition: "partager un contenu avec ses contacts (dokonany : udostępnić)", type: "" },
  { terme: "obserwować", definition: "s'abonner à un compte pour suivre ses posts (dokonany : zaobserwować)", type: "" },
  { terme: "relacjonować", definition: "raconter un événement au public (dokonany : zrelacjonować)", type: "" },
  { terme: "informować", definition: "porter une nouvelle à la connaissance de quelqu'un (dokonany : poinformować)", type: "" },
  { terme: "przesyłać", definition: "envoyer un fichier ou un message (dokonany : przesłać)", type: "" },
  { terme: "pobierać", definition: "télécharger un fichier sur son appareil (dokonany : pobrać)", type: "" },
  { terme: "przewijać", definition: "faire défiler le contenu d'un écran (dokonany : przewinąć)", type: "" },
  { terme: "nagrywać", definition: "enregistrer un son ou une vidéo (dokonany : nagrać)", type: "" },
  { terme: "blokować", definition: "empêcher un utilisateur de nous contacter (dokonany : zablokować)", type: "" },
  { terme: "logować się", definition: "ouvrir sa session avec son identifiant (dokonany : zalogować się)", type: "" },
  { terme: "weryfikować", definition: "vérifier qu'une information est exacte (dokonany : zweryfikować)", type: "" },
  { terme: "dementować", definition: "démentir publiquement une nouvelle (dokonany : zdementować)", type: "" },
  { terme: "oglądać", definition: "regarder un film ou une vidéo (dokonany : obejrzeć)", type: "" },
  // —— 20 expressions ——
  { terme: "słowo wyleci wróblem, a wróci wołem", definition: "une parole lâchée peut revenir très amplifiée (litt. le mot s'envole moineau et revient bœuf)", type: "expression" },
  { terme: "mowa jest srebrem, a milczenie złotem", definition: "il vaut souvent mieux se taire que parler (litt. la parole est d'argent, le silence d'or)", type: "expression" },
  { terme: "rzucać słowa na wiatr", definition: "parler sans tenir ses promesses (litt. jeter ses mots au vent)", type: "expression" },
  { terme: "obcierać się o czyjeś uszy", definition: "parvenir jusqu'à quelqu'un, se faire entendre (litt. se frotter aux oreilles de quelqu'un)", type: "expression" },
  { terme: "z pierwszej ręki", definition: "directement de la source, sans intermédiaire (litt. de première main)", type: "expression" },
  { terme: "ściany mają uszy", definition: "on peut nous écouter, il faut se méfier (litt. les murs ont des oreilles)", type: "expression" },
  { terme: "wyjść na jaw", definition: "être découvert alors que c'était caché (litt. sortir au jour)", type: "expression" },
  { terme: "wywlec na światło dzienne", definition: "révéler publiquement un secret (litt. traîner à la lumière du jour)", type: "expression" },
  { terme: "grać pierwsze skrzypce", definition: "tenir le rôle principal dans une affaire (litt. jouer le premier violon)", type: "expression" },
  { terme: "być na ustach wszystkich", definition: "faire parler de soi partout (litt. être sur les lèvres de tous)", type: "expression" },
  { terme: "ani pary z ust", definition: "ne rien révéler, garder le silence (litt. pas de vapeur de la bouche)", type: "expression" },
  { terme: "kłamstwo ma krótkie nogi", definition: "un mensonge finit toujours par être découvert (litt. le mensonge a de courtes jambes)", type: "expression" },
  { terme: "nie wierzyć własnym oczom", definition: "être stupéfait par ce que l'on voit (litt. ne pas croire ses propres yeux)", type: "expression" },
  { terme: "wziąć pod lupę", definition: "examiner de très près (litt. mettre sous la loupe)", type: "expression" },
  { terme: "rzucić okiem", definition: "regarder rapidement (litt. jeter un œil)", type: "expression" },
  { terme: "mówić jednym głosem", definition: "exprimer ensemble la même position (litt. parler d'une seule voix)", type: "expression" },
  { terme: "stać w świetle reflektorów", definition: "être au centre de l'attention du public (litt. se tenir sous les projecteurs)", type: "expression" },
  { terme: "prawda w oczy kole", definition: "la vérité blesse celui qui l'entend (litt. la vérité pique les yeux)", type: "expression" },
  { terme: "owijać w bawełnę", definition: "tourner autour du pot sans dire les choses clairement (litt. envelopper dans du coton)", type: "expression" },
  { terme: "mieć na końcu języka", definition: "être sur le point de retrouver un mot (litt. l'avoir au bout de la langue)", type: "expression" },
];

function validate(data) {
  if (data.length !== 100) throw new Error(`Expected 100 rows, got ${data.length}`);
  const terms = new Set();
  for (const row of data) {
    if (!row.terme?.trim() || !row.definition?.trim()) throw new Error(`Empty: ${JSON.stringify(row)}`);
    const key = row.terme.trim().toLowerCase();
    if (terms.has(key)) throw new Error(`Duplicate: ${row.terme}`);
    terms.add(key);
  }
  const words = data.filter((r) => r.type !== "expression").length;
  const expressions = data.filter((r) => r.type === "expression").length;
  if (words !== 80 || expressions !== 20) throw new Error(`words=${words} expressions=${expressions}`);
}

validate(rows);
const ws = XLSX.utils.json_to_sheet(rows, { header: ["terme", "definition", "type"] });
const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
XLSX.writeFile(wb, join(__dirname, "pack-04-medias-reseaux.xlsx"));
