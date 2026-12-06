/**
 * Pack 10 — Culture & arts (langue pol).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "kultura", definition: "ensemble des savoirs, des arts et des coutumes d'un peuple (ż.)", type: "" },
  { terme: "sztuka", definition: "art ; aussi pièce de théâtre ou unité d'un objet (ż.)", type: "" },
  { terme: "artysta", definition: "personne qui crée des œuvres d'art (m.)", type: "" },
  { terme: "muzeum", definition: "lieu où l'on expose des collections au public (n.)", type: "" },
  { terme: "galeria", definition: "salle d'exposition ; faux ami partiel : désigne aussi un centre commercial (ż.)", type: "" },
  { terme: "wystawa", definition: "présentation d'œuvres ou d'objets au public (ż.)", type: "" },
  { terme: "obraz", definition: "tableau peint ou image (m.)", type: "" },
  { terme: "malarz", definition: "artiste qui peint des tableaux (m.)", type: "" },
  { terme: "rzeźba", definition: "œuvre taillée ou modelée en volume (ż.)", type: "" },
  { terme: "rzeźbiarz", definition: "artiste qui sculpte (m.)", type: "" },
  { terme: "pędzel", definition: "outil à poils pour étaler la peinture (m.)", type: "" },
  { terme: "farba", definition: "peinture colorée qu'on étale sur une surface (ż.)", type: "" },
  { terme: "płótno", definition: "toile tendue sur laquelle on peint (n.)", type: "" },
  { terme: "szkic", definition: "dessin rapide, première ébauche d'une œuvre (m.)", type: "" },
  { terme: "rysunek", definition: "image tracée au crayon ou à l'encre (m.)", type: "" },
  { terme: "portret", definition: "représentation du visage d'une personne (m.)", type: "" },
  { terme: "pejzaż", definition: "tableau qui représente un paysage (m.)", type: "" },
  { terme: "fotografia", definition: "art ou technique de la photo (ż.)", type: "" },
  { terme: "architektura", definition: "art de concevoir les bâtiments (ż.)", type: "" },
  { terme: "zabytek", definition: "monument ancien protégé pour sa valeur historique (m.)", type: "" },
  { terme: "pomnik", definition: "statue ou monument érigé en souvenir (m.)", type: "" },
  { terme: "teatr", definition: "lieu ou art de jouer des pièces devant un public (m.)", type: "" },
  { terme: "scena", definition: "plateau où se produisent les artistes (ż.)", type: "" },
  { terme: "kurtyna", definition: "rideau qui cache la scène avant le spectacle (ż.)", type: "" },
  { terme: "aktor", definition: "homme qui joue un rôle au théâtre ou au cinéma (m.)", type: "" },
  { terme: "aktorka", definition: "femme qui joue un rôle au théâtre ou au cinéma (ż.)", type: "" },
  { terme: "rola", definition: "personnage qu'un comédien interprète (ż.)", type: "" },
  { terme: "spektakl", definition: "représentation donnée devant un public (m.)", type: "" },
  { terme: "przedstawienie", definition: "pièce jouée sur scène par des acteurs (n.)", type: "" },
  { terme: "widownia", definition: "partie de la salle où s'assoit le public (ż.)", type: "" },
  { terme: "kino", definition: "salle ou art du film projeté sur grand écran (n.)", type: "" },
  { terme: "reżyser", definition: "personne qui dirige un film ou une pièce (m.)", type: "" },
  { terme: "scenariusz", definition: "texte qui décrit l'histoire et les dialogues d'un film (m.)", type: "" },
  { terme: "bohater", definition: "personnage principal d'une histoire (m.)", type: "" },
  { terme: "fabuła", definition: "enchaînement des événements d'une histoire, intrigue (ż.)", type: "" },
  { terme: "komedia", definition: "œuvre qui cherche à faire rire (ż.)", type: "" },
  { terme: "dramat", definition: "œuvre sérieuse ou tragique ; aussi pièce de théâtre (m.)", type: "" },
  { terme: "horror", definition: "film conçu pour faire peur (m.)", type: "" },
  { terme: "serial", definition: "histoire filmée découpée en épisodes (m.)", type: "" },
  { terme: "napisy", definition: "texte traduit affiché au bas d'un film (pl.)", type: "" },
  { terme: "muzyka", definition: "art des sons et des mélodies (ż.)", type: "" },
  { terme: "piosenka", definition: "courte chanson avec des paroles (ż.)", type: "" },
  { terme: "piosenkarz", definition: "chanteur qui interprète des chansons (m.)", type: "" },
  { terme: "orkiestra", definition: "grand groupe de musiciens qui jouent ensemble (ż.)", type: "" },
  { terme: "chór", definition: "groupe de personnes qui chantent ensemble (m.)", type: "" },
  { terme: "koncert", definition: "séance où des musiciens jouent en public (m.)", type: "" },
  { terme: "festiwal", definition: "série de spectacles ou de projections sur plusieurs jours (m.)", type: "" },
  { terme: "gitara", definition: "instrument à cordes que l'on pince ou gratte (ż.)", type: "" },
  { terme: "pianino", definition: "piano droit à clavier (n.)", type: "" },
  { terme: "skrzypce", definition: "violon, instrument à cordes frottées (pl.)", type: "" },
  { terme: "perkusja", definition: "batterie et autres instruments frappés (ż.)", type: "" },
  { terme: "melodia", definition: "suite de notes qui forme un air (ż.)", type: "" },
  { terme: "rytm", definition: "cadence régulière d'une musique (m.)", type: "" },
  { terme: "kompozytor", definition: "personne qui écrit de la musique (m.)", type: "" },
  { terme: "dyrygent", definition: "chef qui dirige un orchestre (m.)", type: "" },
  { terme: "opera", definition: "drame entièrement chanté avec orchestre (ż.)", type: "" },
  { terme: "balet", definition: "spectacle de danse classique (m.)", type: "" },
  { terme: "taniec", definition: "suite de mouvements du corps en musique (m.)", type: "" },
  { terme: "literatura", definition: "ensemble des œuvres écrites (ż.)", type: "" },
  { terme: "powieść", definition: "long récit en prose, roman (ż.)", type: "" },
  { terme: "wiersz", definition: "texte en vers, poème (m.)", type: "" },
  { terme: "poeta", definition: "auteur de poèmes (m.)", type: "" },
  { terme: "pisarz", definition: "auteur de livres (m.)", type: "" },
  { terme: "autor", definition: "personne qui a créé une œuvre (m.)", type: "" },
  { terme: "bajka", definition: "conte pour enfants ; faux ami : ce n'est pas une fable (ż.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "malować", definition: "peindre un tableau ou un mur (dokonany : namalować)", type: "" },
  { terme: "rysować", definition: "tracer une image au crayon (dokonany : narysować)", type: "" },
  { terme: "rzeźbić", definition: "tailler ou modeler une sculpture (dokonany : wyrzeźbić)", type: "" },
  { terme: "śpiewać", definition: "chanter avec la voix (dokonany : zaśpiewać)", type: "" },
  { terme: "grać", definition: "jouer un rôle ou un instrument (dokonany : zagrać)", type: "" },
  { terme: "tańczyć", definition: "danser sur de la musique (dokonany : zatańczyć)", type: "" },
  { terme: "komponować", definition: "écrire une œuvre musicale (dokonany : skomponować)", type: "" },
  { terme: "występować", definition: "se produire devant un public (dokonany : wystąpić)", type: "" },
  { terme: "reżyserować", definition: "mettre en scène un film ou une pièce (dokonany : wyreżyserować)", type: "" },
  { terme: "recenzować", definition: "écrire la critique d'une œuvre (dokonany : zrecenzować)", type: "" },
  { terme: "zachwycać się", definition: "être ravi par une œuvre ou un spectacle (dokonany : zachwycić się)", type: "" },
  { terme: "klaskać", definition: "applaudir en frappant dans ses mains (dokonany : klasnąć)", type: "" },
  { terme: "tworzyć", definition: "donner naissance à une œuvre (dokonany : stworzyć)", type: "" },
  { terme: "wystawiać", definition: "présenter une œuvre ou monter une pièce (dokonany : wystawić)", type: "" },
  { terme: "wzruszać się", definition: "être ému jusqu'aux larmes (dokonany : wzruszyć się)", type: "" },
  // —— 20 expressions ——
  { terme: "zejść z afisza", definition: "cesser d'être joué, pour une pièce ou un film (litt. descendre de l'affiche)", type: "expression" },
  { terme: "grać drugie skrzypce", definition: "occuper un rôle secondaire (litt. jouer le deuxième violon)", type: "expression" },
  { terme: "to nie moja bajka", definition: "ce n'est pas mon domaine ni ma passion (litt. ce n'est pas mon conte)", type: "expression" },
  { terme: "jak z obrazka", definition: "d'une beauté parfaite et soignée (litt. comme sorti d'une image)", type: "expression" },
  { terme: "biały kruk", definition: "chose ou personne extrêmement rare (litt. corbeau blanc)", type: "expression" },
  { terme: "łabędzi śpiew", definition: "dernière œuvre ou dernier exploit avant la fin (litt. chant du cygne)", type: "expression" },
  { terme: "odstawiać szopkę", definition: "faire une scène théâtrale et exagérée (litt. jouer une crèche)", type: "expression" },
  { terme: "tańczyć, jak ktoś zagra", definition: "obéir docilement à quelqu'un (litt. danser comme il joue)", type: "expression" },
  { terme: "grać komuś na nerwach", definition: "agacer quelqu'un sans répit (litt. jouer sur les nerfs de quelqu'un)", type: "expression" },
  { terme: "wszystko gra", definition: "tout va bien, tout est en ordre (litt. tout joue)", type: "expression" },
  { terme: "kropka w kropkę", definition: "exactement identique (litt. point pour point)", type: "expression" },
  { terme: "z przymrużeniem oka", definition: "sur un ton léger, sans trop prendre au sérieux (litt. l'œil mi-clos)", type: "expression" },
  { terme: "grać pod publiczkę", definition: "chercher à plaire au public par facilité (litt. jouer pour la galerie)", type: "expression" },
  { terme: "bajki o żelaznym wilku", definition: "histoires invraisemblables qu'on raconte pour tromper (litt. contes du loup de fer)", type: "expression" },
  { terme: "wejść w czyjąś skórę", definition: "se mettre à la place de quelqu'un pour le comprendre (litt. entrer dans la peau de quelqu'un)", type: "expression" },
  { terme: "śpiewać jak słowik", definition: "chanter à ravir, avec une voix très pure (litt. chanter comme un rossignol)", type: "expression" },
  { terme: "niedźwiedzia przysługa", definition: "aide maladroite qui nuit au lieu de servir (litt. service d'ours)", type: "expression" },
  { terme: "robić z igły widły", definition: "grossir un détail jusqu'à en faire un drame (litt. faire d'une aiguille une fourche)", type: "expression" },
  { terme: "ani w ząb", definition: "pas du tout, pour un savoir ou une compréhension (litt. pas même d'une dent)", type: "expression" },
  { terme: "widzieć wszystko w czarnych barwach", definition: "tout voir de manière pessimiste (litt. tout voir en couleurs noires)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-10-culture-arts.xlsx"));
