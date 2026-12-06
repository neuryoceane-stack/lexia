/**
 * Pack 11 — Sport & loisirs (langue pol).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "sport", definition: "activité physique pratiquée pour la santé ou la compétition (m.)", type: "" },
  { terme: "zawodnik", definition: "personne qui participe à une compétition sportive (m.)", type: "" },
  { terme: "trener", definition: "personne qui entraîne un sportif ou une équipe (m.)", type: "" },
  { terme: "drużyna", definition: "groupe de joueurs qui jouent ensemble (ż.)", type: "" },
  { terme: "kapitan", definition: "joueur qui dirige son équipe sur le terrain (m.)", type: "" },
  { terme: "kibic", definition: "supporter qui encourage son équipe (m.)", type: "" },
  { terme: "mecz", definition: "rencontre sportive entre deux équipes (m.)", type: "" },
  { terme: "turniej", definition: "compétition où plusieurs équipes s'affrontent (m.)", type: "" },
  { terme: "mistrzostwa", definition: "grande compétition qui désigne un champion (pl.)", type: "" },
  { terme: "puchar", definition: "coupe remise au vainqueur (m.)", type: "" },
  { terme: "medal", definition: "récompense en métal donnée aux meilleurs (m.)", type: "" },
  { terme: "zwycięstwo", definition: "victoire remportée sur l'adversaire (n.)", type: "" },
  { terme: "porażka", definition: "défaite subie face à l'adversaire (ż.)", type: "" },
  { terme: "remis", definition: "match nul où personne ne gagne (m.)", type: "" },
  { terme: "bramka", definition: "cage dans laquelle on marque (ż.)", type: "" },
  { terme: "gol", definition: "but marqué dans la cage adverse (m.)", type: "" },
  { terme: "bramkarz", definition: "joueur qui garde les buts (m.)", type: "" },
  { terme: "piłka", definition: "ballon utilisé dans de nombreux jeux (ż.)", type: "" },
  { terme: "boisko", definition: "terrain de jeu aménagé pour un sport (n.)", type: "" },
  { terme: "stadion", definition: "grande enceinte où se déroulent les matchs (m.)", type: "" },
  { terme: "gwizdek", definition: "petit instrument qui siffle pour arrêter ou lancer le jeu (m.)", type: "" },
  { terme: "rzut karny", definition: "tir de pénalité face au gardien (m.)", type: "" },
  { terme: "spalony", definition: "hors-jeu, position interdite à un attaquant (m.)", type: "" },
  { terme: "obrońca", definition: "joueur chargé de protéger ses buts (m.)", type: "" },
  { terme: "napastnik", definition: "joueur chargé de marquer des buts (m.)", type: "" },
  { terme: "siatkówka", definition: "sport où l'on envoie un ballon par-dessus un filet avec les mains (ż.)", type: "" },
  { terme: "koszykówka", definition: "sport où l'on lance le ballon dans un panier (ż.)", type: "" },
  { terme: "piłka nożna", definition: "football, sport joué avec les pieds (ż.)", type: "" },
  { terme: "tenis", definition: "sport de raquette joué de part et d'autre d'un filet (m.)", type: "" },
  { terme: "pływanie", definition: "sport ou activité qui consiste à nager (n.)", type: "" },
  { terme: "basen", definition: "piscine où l'on nage ; pas un bassin décoratif (m.)", type: "" },
  { terme: "bieganie", definition: "activité qui consiste à courir (n.)", type: "" },
  { terme: "maraton", definition: "course à pied de plus de quarante kilomètres (m.)", type: "" },
  { terme: "rower", definition: "vélo à deux roues (m.)", type: "" },
  { terme: "kolarstwo", definition: "sport pratiqué à vélo (n.)", type: "" },
  { terme: "narty", definition: "skis pour glisser sur la neige (pl.)", type: "" },
  { terme: "snowboard", definition: "planche sur laquelle on glisse sur la neige (m.)", type: "" },
  { terme: "łyżwy", definition: "patins à lame pour glisser sur la glace (pl.)", type: "" },
  { terme: "lodowisko", definition: "piste de glace aménagée pour patiner (n.)", type: "" },
  { terme: "siłownia", definition: "salle équipée pour la musculation (ż.)", type: "" },
  { terme: "trening", definition: "séance d'exercices qui prépare à la compétition (m.)", type: "" },
  { terme: "rozgrzewka", definition: "exercices légers avant l'effort (ż.)", type: "" },
  { terme: "gimnastyka", definition: "exercices qui assouplissent et renforcent le corps (ż.)", type: "" },
  { terme: "joga", definition: "pratique de postures et de respiration pour se détendre (ż.)", type: "" },
  { terme: "wspinaczka", definition: "escalade d'une paroi ou d'une montagne (ż.)", type: "" },
  { terme: "szachy", definition: "jeu de stratégie à trente-deux pièces sur un échiquier (pl.)", type: "" },
  { terme: "gra planszowa", definition: "jeu que l'on dispute sur un plateau (ż.)", type: "" },
  { terme: "karty", definition: "cartes à jouer (pl.)", type: "" },
  { terme: "hobby", definition: "activité qu'on pratique par plaisir pendant son temps libre (n.)", type: "" },
  { terme: "wakacje", definition: "période de congés d'été (pl.)", type: "" },
  { terme: "weekend", definition: "samedi et dimanche, fin de semaine (m.)", type: "" },
  { terme: "spacer", definition: "promenade à pied sans but précis (m.)", type: "" },
  { terme: "wędrówka", definition: "longue marche à travers la campagne ou la montagne (ż.)", type: "" },
  { terme: "namiot", definition: "abri de toile que l'on dresse pour camper (m.)", type: "" },
  { terme: "ognisko", definition: "feu allumé en plein air autour duquel on se réunit (n.)", type: "" },
  { terme: "kemping", definition: "terrain aménagé pour camper (m.)", type: "" },
  { terme: "wędkarstwo", definition: "loisir qui consiste à pêcher à la ligne (n.)", type: "" },
  { terme: "plaża", definition: "bande de sable au bord de la mer (ż.)", type: "" },
  { terme: "impreza", definition: "fête ou soirée entre amis (ż.)", type: "" },
  { terme: "zabawa", definition: "moment de jeu et de divertissement (ż.)", type: "" },
  { terme: "kolekcja", definition: "objets rassemblés par passion (ż.)", type: "" },
  { terme: "meta", definition: "ligne d'arrivée d'une course (ż.)", type: "" },
  { terme: "rekord", definition: "meilleure performance jamais réalisée (m.)", type: "" },
  { terme: "rywal", definition: "adversaire qui dispute la victoire (m.)", type: "" },
  { terme: "start", definition: "départ d'une course ou d'une compétition (m.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "trenować", definition: "s'entraîner régulièrement ou entraîner un sportif (dokonany : potrenować)", type: "" },
  { terme: "biegać", definition: "courir pour le plaisir ou l'entraînement (dokonany : pobiegać)", type: "" },
  { terme: "pływać", definition: "nager ou naviguer sur l'eau (dokonany : popływać)", type: "" },
  { terme: "wygrywać", definition: "remporter une victoire (dokonany : wygrać)", type: "" },
  { terme: "przegrywać", definition: "subir une défaite (dokonany : przegrać)", type: "" },
  { terme: "remisować", definition: "faire match nul (dokonany : zremisować)", type: "" },
  { terme: "strzelać", definition: "tirer au but ou marquer (dokonany : strzelić)", type: "" },
  { terme: "kibicować", definition: "encourager son équipe depuis les tribunes", type: "" },
  { terme: "pokonywać", definition: "battre un adversaire ou franchir un obstacle (dokonany : pokonać)", type: "" },
  { terme: "rozgrzewać się", definition: "préparer ses muscles avant l'effort (dokonany : rozgrzać się)", type: "" },
  { terme: "wspinać się", definition: "grimper le long d'une paroi ou d'une pente (dokonany : wspiąć się)", type: "" },
  { terme: "odpoczywać", definition: "se reposer après l'effort (dokonany : odpocząć)", type: "" },
  { terme: "ćwiczyć", definition: "faire des exercices pour progresser (dokonany : poćwiczyć)", type: "" },
  { terme: "spacerować", definition: "se promener tranquillement à pied (dokonany : pospacerować)", type: "" },
  { terme: "uprawiać sport", definition: "pratiquer un sport régulièrement", type: "" },
  // —— 20 expressions ——
  { terme: "trafić w dziesiątkę", definition: "réussir exactement ce qu'il fallait (litt. toucher en plein dans le dix)", type: "expression" },
  { terme: "grać na zwłokę", definition: "gagner du temps en retardant volontairement (litt. jouer sur le retard)", type: "expression" },
  { terme: "grać w otwarte karty", definition: "agir en toute franchise, sans rien cacher (litt. jouer cartes sur table)", type: "expression" },
  { terme: "grać va banque", definition: "tout risquer sur un coup unique (litt. jouer va banque)", type: "expression" },
  { terme: "rzucić rękawicę", definition: "lancer un défi à un adversaire (litt. jeter le gant)", type: "expression" },
  { terme: "rzucić ręcznik na ring", definition: "renoncer face à une situation sans issue (litt. jeter la serviette sur le ring)", type: "expression" },
  { terme: "złapać drugi oddech", definition: "retrouver de l'énergie après un moment de fatigue (litt. attraper son second souffle)", type: "expression" },
  { terme: "zacząć od zera", definition: "repartir sans rien de ce qui existait avant (litt. commencer à zéro)", type: "expression" },
  { terme: "pobić kogoś na głowę", definition: "surpasser nettement un concurrent (litt. battre quelqu'un d'une tête)", type: "expression" },
  { terme: "o mały włos", definition: "de très peu, à un cheveu près (litt. d'un petit cheveu)", type: "expression" },
  { terme: "walczyć do upadłego", definition: "se battre jusqu'à l'épuisement (litt. lutter jusqu'à la chute)", type: "expression" },
  { terme: "dać z siebie wszystko", definition: "faire tous les efforts possibles (litt. donner tout de soi)", type: "expression" },
  { terme: "mieć asa w rękawie", definition: "garder un atout caché pour le bon moment (litt. avoir un as dans la manche)", type: "expression" },
  { terme: "karty zostały rozdane", definition: "les jeux sont faits, tout est décidé (litt. les cartes ont été distribuées)", type: "expression" },
  { terme: "kopać leżącego", definition: "accabler quelqu'un qui est déjà à terre (litt. donner des coups à un homme couché)", type: "expression" },
  { terme: "utrzeć komuś nosa", definition: "humilier quelqu'un de trop sûr de lui par un succès (litt. essuyer le nez de quelqu'un)", type: "expression" },
  { terme: "wziąć się w garść", definition: "se ressaisir et retrouver sa discipline (litt. se prendre en main)", type: "expression" },
  { terme: "zabijać czas", definition: "s'occuper pour passer le temps (litt. tuer le temps)", type: "expression" },
  { terme: "nudzić się jak mops", definition: "s'ennuyer terriblement (litt. s'ennuyer comme un carlin)", type: "expression" },
  { terme: "złapać bakcyla", definition: "se prendre de passion pour une activité (litt. attraper le bacille)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-11-sport-loisirs.xlsx"));
