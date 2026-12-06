/**
 * Pack 9 — Technologie & sciences (langue pol).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "komputer", definition: "ordinateur (m.)", type: "" },
  { terme: "laptop", definition: "ordinateur portable (m.)", type: "" },
  { terme: "smartfon", definition: "téléphone intelligent doté d'un écran tactile (m.)", type: "" },
  { terme: "telefon komórkowy", definition: "téléphone mobile que l'on porte sur soi (m.)", type: "" },
  { terme: "tablet", definition: "tablette tactile à grand écran (m.)", type: "" },
  { terme: "ekran", definition: "surface sur laquelle s'affichent les images (m.)", type: "" },
  { terme: "klawiatura", definition: "clavier servant à saisir du texte (ż.)", type: "" },
  { terme: "myszka", definition: "souris qui déplace le curseur à l'écran (ż.)", type: "" },
  { terme: "drukarka", definition: "imprimante qui met un document sur papier (ż.)", type: "" },
  { terme: "kamera", definition: "caméra qui filme des images (ż.)", type: "" },
  { terme: "słuchawki", definition: "casque ou écouteurs pour écouter du son (pl.)", type: "" },
  { terme: "ładowarka", definition: "chargeur qui redonne de l'énergie à un appareil (ż.)", type: "" },
  { terme: "bateria", definition: "pile ou batterie qui alimente un appareil (ż.)", type: "" },
  { terme: "kabel", definition: "câble qui relie deux appareils (m.)", type: "" },
  { terme: "internet", definition: "réseau mondial qui relie les ordinateurs (m.)", type: "" },
  { terme: "sieć", definition: "réseau qui relie des machines entre elles (ż.)", type: "" },
  { terme: "oprogramowanie", definition: "ensemble des programmes d'un ordinateur, logiciel (n.)", type: "" },
  { terme: "system operacyjny", definition: "logiciel de base qui fait tourner l'ordinateur (m.)", type: "" },
  { terme: "plik", definition: "fichier enregistré dans la mémoire d'un appareil (m.)", type: "" },
  { terme: "folder", definition: "dossier qui range des fichiers ; faux ami partiel : désigne aussi une brochure (m.)", type: "" },
  { terme: "dysk", definition: "disque où sont stockées les données (m.)", type: "" },
  { terme: "wirus", definition: "programme malveillant qui infecte un ordinateur (m.)", type: "" },
  { terme: "haker", definition: "pirate informatique qui s'introduit dans un système (m.)", type: "" },
  { terme: "kopia zapasowa", definition: "sauvegarde de secours des données (ż.)", type: "" },
  { terme: "aktualizacja", definition: "mise à jour d'un logiciel (ż.)", type: "" },
  { terme: "wyszukiwarka", definition: "moteur de recherche sur internet (ż.)", type: "" },
  { terme: "strona internetowa", definition: "page ou site que l'on ouvre dans un navigateur (ż.)", type: "" },
  { terme: "adres e-mail", definition: "adresse de messagerie électronique (m.)", type: "" },
  { terme: "skrzynka pocztowa", definition: "boîte où arrivent les courriels reçus (ż.)", type: "" },
  { terme: "załącznik", definition: "pièce jointe envoyée avec un message (m.)", type: "" },
  { terme: "robot", definition: "machine programmée pour exécuter des tâches (m.)", type: "" },
  { terme: "sztuczna inteligencja", definition: "programmes capables d'imiter certaines capacités humaines (ż.)", type: "" },
  { terme: "dane", definition: "informations stockées ou traitées par un ordinateur (pl.)", type: "" },
  { terme: "technologia", definition: "ensemble des techniques et des machines modernes (ż.)", type: "" },
  { terme: "wynalazek", definition: "objet ou procédé nouveau créé par un inventeur (m.)", type: "" },
  { terme: "wynalazca", definition: "personne qui crée une invention (m.)", type: "" },
  { terme: "odkrycie", definition: "fait nouveau mis au jour par la recherche (n.)", type: "" },
  { terme: "naukowiec", definition: "scientifique qui mène des recherches (m.)", type: "" },
  { terme: "laboratorium", definition: "lieu équipé pour mener des expériences (n.)", type: "" },
  { terme: "eksperyment", definition: "essai réalisé pour vérifier une idée (m.)", type: "" },
  { terme: "hipoteza", definition: "explication proposée avant d'être vérifiée (ż.)", type: "" },
  { terme: "teoria", definition: "ensemble d'idées qui explique des faits (ż.)", type: "" },
  { terme: "dowód", definition: "preuve qui établit qu'un fait est vrai (m.)", type: "" },
  { terme: "wzór", definition: "formule scientifique ; aussi modèle ou motif (m.)", type: "" },
  { terme: "pomiar", definition: "mesure d'une grandeur avec un instrument (m.)", type: "" },
  { terme: "mikroskop", definition: "instrument qui grossit les très petits objets (m.)", type: "" },
  { terme: "teleskop", definition: "instrument qui rapproche les astres lointains (m.)", type: "" },
  { terme: "probówka", definition: "petit tube de verre utilisé en laboratoire (ż.)", type: "" },
  { terme: "atom", definition: "particule minuscule dont la matière est faite (m.)", type: "" },
  { terme: "cząsteczka", definition: "groupe d'atomes liés entre eux, molécule (ż.)", type: "" },
  { terme: "energia", definition: "capacité à produire un travail ou de la chaleur (ż.)", type: "" },
  { terme: "prąd", definition: "courant électrique qui circule dans un fil (m.)", type: "" },
  { terme: "magnes", definition: "aimant qui attire le fer (m.)", type: "" },
  { terme: "grawitacja", definition: "force qui attire les corps vers le sol, gravité (ż.)", type: "" },
  { terme: "światło", definition: "lumière qui rend les choses visibles (n.)", type: "" },
  { terme: "dźwięk", definition: "son perçu par l'oreille (m.)", type: "" },
  { terme: "temperatura", definition: "degré de chaleur ou de froid (ż.)", type: "" },
  { terme: "prędkość", definition: "vitesse à laquelle un objet se déplace (ż.)", type: "" },
  { terme: "fizyka", definition: "science qui étudie la matière et les forces (ż.)", type: "" },
  { terme: "chemia", definition: "science qui étudie les corps et leurs réactions (ż.)", type: "" },
  { terme: "biologia", definition: "science du vivant (ż.)", type: "" },
  { terme: "matematyka", definition: "science des nombres et des figures (ż.)", type: "" },
  { terme: "kosmos", definition: "espace situé au-delà de l'atmosphère de la Terre (m.)", type: "" },
  { terme: "planeta", definition: "astre qui tourne autour d'une étoile (ż.)", type: "" },
  { terme: "rakieta", definition: "engin propulsé vers l'espace (ż.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "programować", definition: "écrire du code pour un ordinateur (dokonany : zaprogramować)", type: "" },
  { terme: "instalować", definition: "mettre un logiciel en place sur un appareil (dokonany : zainstalować)", type: "" },
  { terme: "klikać", definition: "appuyer sur le bouton de la souris (dokonany : kliknąć)", type: "" },
  { terme: "drukować", definition: "imprimer un texte ou une image (dokonany : wydrukować)", type: "" },
  { terme: "ładować", definition: "recharger la batterie d'un appareil (dokonany : naładować)", type: "" },
  { terme: "włączać", definition: "mettre en marche un appareil (dokonany : włączyć)", type: "" },
  { terme: "wyłączać", definition: "arrêter un appareil (dokonany : wyłączyć)", type: "" },
  { terme: "uruchamiać", definition: "lancer un programme ou une machine (dokonany : uruchomić)", type: "" },
  { terme: "aktualizować", definition: "mettre à jour un logiciel ou une donnée (dokonany : zaktualizować)", type: "" },
  { terme: "kopiować", definition: "reproduire un fichier à l'identique (dokonany : skopiować)", type: "" },
  { terme: "usuwać", definition: "effacer un fichier ou un message (dokonany : usunąć)", type: "" },
  { terme: "łączyć się", definition: "se brancher à un réseau ou à un appareil (dokonany : połączyć się)", type: "" },
  { terme: "obliczać", definition: "trouver un résultat par le calcul (dokonany : obliczyć)", type: "" },
  { terme: "wynajdować", definition: "inventer un procédé nouveau (dokonany : wynaleźć)", type: "" },
  { terme: "naprawiać", definition: "remettre en état ce qui est cassé (dokonany : naprawić)", type: "" },
  // —— 20 expressions ——
  { terme: "siedem razy mierz, raz odetnij", definition: "réfléchir longuement avant d'agir pour ne pas se tromper (litt. mesure sept fois, coupe une fois)", type: "expression" },
  { terme: "odkrywać Amerykę", definition: "annoncer comme une nouveauté ce que tout le monde sait (litt. découvrir l'Amérique)", type: "expression" },
  { terme: "iść z duchem czasu", definition: "suivre l'évolution de son époque (litt. marcher avec l'esprit du temps)", type: "expression" },
  { terme: "ząb czasu", definition: "usure causée par les années (litt. la dent du temps)", type: "expression" },
  { terme: "pójść jak po maśle", definition: "se dérouler sans la moindre difficulté (litt. aller comme sur du beurre)", type: "expression" },
  { terme: "wpaść na trop", definition: "découvrir un indice qui met sur la voie (litt. tomber sur la piste)", type: "expression" },
  { terme: "trafić jak kulą w płot", definition: "se tromper complètement dans sa prévision ou son choix (litt. toucher comme une balle dans la clôture)", type: "expression" },
  { terme: "prysnąć jak bańka mydlana", definition: "s'évanouir brusquement, pour un espoir ou un projet (litt. éclater comme une bulle de savon)", type: "expression" },
  { terme: "w mgnieniu oka", definition: "en une fraction de seconde (litt. dans un battement d'œil)", type: "expression" },
  { terme: "obiecywać gruszki na wierzbie", definition: "faire des promesses irréalisables (litt. promettre des poires sur un saule)", type: "expression" },
  { terme: "zamknąć na cztery spusty", definition: "verrouiller soigneusement pour que rien ne sorte ni n'entre (litt. fermer à quatre verrous)", type: "expression" },
  { terme: "wziąć na warsztat", definition: "se mettre à étudier ou à travailler un sujet en profondeur (litt. le prendre à l'atelier)", type: "expression" },
  { terme: "dać zielone światło", definition: "autoriser le début d'un projet (litt. donner le feu vert)", type: "expression" },
  { terme: "być w kropce", definition: "ne plus savoir comment s'en sortir (litt. être dans le point)", type: "expression" },
  { terme: "pójść po rozum do głowy", definition: "se raviser et agir enfin raisonnablement (litt. aller chercher la raison dans sa tête)", type: "expression" },
  { terme: "utknąć w martwym punkcie", definition: "ne plus avancer du tout dans une affaire (litt. rester coincé au point mort)", type: "expression" },
  { terme: "ostatni krzyk mody", definition: "ce qu'il y a de plus récent et de plus en vogue (litt. le dernier cri de la mode)", type: "expression" },
  { terme: "mieć coś w małym palcu", definition: "maîtriser un sujet à la perfection (litt. l'avoir dans le petit doigt)", type: "expression" },
  { terme: "bez ładu i składu", definition: "de façon désordonnée et sans cohérence (litt. sans ordre ni agencement)", type: "expression" },
  { terme: "postawić wszystko na jedną kartę", definition: "risquer tout sur un seul pari (litt. tout miser sur une seule carte)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-09-technologie-sciences.xlsx"));
