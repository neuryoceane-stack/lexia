/**
 * Pack 1 — Environnement & climat (langue pol).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "klimat", definition: "climat d'une région sur une longue durée (m.)", type: "" },
  { terme: "pogoda", definition: "temps qu'il fait à un moment donné (ż.)", type: "" },
  { terme: "środowisko", definition: "milieu naturel qui entoure les êtres vivants (n.)", type: "" },
  { terme: "ekologia", definition: "liens entre les êtres vivants et leur milieu (ż.)", type: "" },
  { terme: "zanieczyszczenie", definition: "pollution d'un air, d'une eau ou d'un sol (n.)", type: "" },
  { terme: "powietrze", definition: "air que l'on respire (n.)", type: "" },
  { terme: "atmosfera", definition: "enveloppe gazeuse autour de la Terre (ż.)", type: "" },
  { terme: "tlen", definition: "oxygène présent dans l'air (m.)", type: "" },
  { terme: "śmieci", definition: "ordures ménagères (pl.)", type: "" },
  { terme: "odpady", definition: "résidus qu'il faut traiter ou jeter (pl.)", type: "" },
  { terme: "wysypisko", definition: "décharge où s'entassent les déchets (n.)", type: "" },
  { terme: "kosz na śmieci", definition: "poubelle destinée aux ordures (m.)", type: "" },
  { terme: "segregacja", definition: "tri des déchets selon leur matière (ż.)", type: "" },
  { terme: "recykling", definition: "recyclage qui permet de réutiliser une matière (m.)", type: "" },
  { terme: "plastik", definition: "matière plastique (m.)", type: "" },
  { terme: "opakowanie", definition: "emballage d'un produit (n.)", type: "" },
  { terme: "jednorazowy", definition: "conçu pour ne servir qu'une fois", type: "" },
  { terme: "biodegradowalny", definition: "qui se décompose dans la nature", type: "" },
  { terme: "emisja", definition: "rejet d'un polluant dans l'air (ż.)", type: "" },
  { terme: "spaliny", definition: "gaz rejetés par un pot d'échappement (pl.)", type: "" },
  { terme: "smog", definition: "brume épaisse due à la pollution (m.)", type: "" },
  { terme: "dym", definition: "fumée qui se dégage d'un feu (m.)", type: "" },
  { terme: "efekt cieplarniany", definition: "effet de serre qui réchauffe la planète (m.)", type: "" },
  { terme: "dwutlenek węgla", definition: "dioxyde de carbone (m.)", type: "" },
  { terme: "ocieplenie", definition: "réchauffement du climat (n.)", type: "" },
  { terme: "ślad węglowy", definition: "empreinte carbone laissée par une activité (m.)", type: "" },
  { terme: "susza", definition: "longue période sans pluie (ż.)", type: "" },
  { terme: "powódź", definition: "inondation qui recouvre les terres (ż.)", type: "" },
  { terme: "pożar", definition: "incendie (m.)", type: "" },
  { terme: "huragan", definition: "vent d'une violence extrême (m.)", type: "" },
  { terme: "burza", definition: "orage, avec tonnerre et éclairs (ż.)", type: "" },
  { terme: "piorun", definition: "éclair qui frappe le sol, foudre (m.)", type: "" },
  { terme: "grzmot", definition: "tonnerre (m.)", type: "" },
  { terme: "ulewa", definition: "pluie soudaine et très forte (ż.)", type: "" },
  { terme: "śnieg", definition: "neige (m.)", type: "" },
  { terme: "grad", definition: "grêle (m.)", type: "" },
  { terme: "mgła", definition: "brouillard (ż.)", type: "" },
  { terme: "wiatr", definition: "vent (m.)", type: "" },
  { terme: "mróz", definition: "froid vif qui gèle (m.)", type: "" },
  { terme: "upał", definition: "chaleur lourde (m.)", type: "" },
  { terme: "wilgotność", definition: "humidité de l'air (ż.)", type: "" },
  { terme: "chmura", definition: "nuage (ż.)", type: "" },
  { terme: "słońce", definition: "soleil (n.)", type: "" },
  { terme: "pora roku", definition: "saison de l'année (ż.)", type: "" },
  { terme: "odwilż", definition: "redoux après une période de gel (ż.)", type: "" },
  { terme: "gołoledź", definition: "verglas sur la route (ż.)", type: "" },
  { terme: "zamieć", definition: "tempête de neige (ż.)", type: "" },
  { terme: "tęcza", definition: "arc-en-ciel (ż.)", type: "" },
  { terme: "gleba", definition: "couche de terre, sol (ż.)", type: "" },
  { terme: "erozja", definition: "usure du sol par l'eau ou le vent (ż.)", type: "" },
  { terme: "nawóz", definition: "engrais apporté à la terre (m.)", type: "" },
  { terme: "rezerwat", definition: "territoire où la nature est strictement protégée (m.)", type: "" },
  { terme: "wymieranie", definition: "disparition complète d'une espèce (n.)", type: "" },
  { terme: "węgiel", definition: "charbon utilisé comme combustible (m.)", type: "" },
  { terme: "ropa naftowa", definition: "pétrole brut (ż.)", type: "" },
  { terme: "elektrownia", definition: "centrale qui produit l'électricité (ż.)", type: "" },
  { terme: "zapora", definition: "barrage qui retient l'eau (ż.)", type: "" },
  { terme: "panel słoneczny", definition: "panneau qui capte l'énergie du soleil (m.)", type: "" },
  { terme: "turbina wiatrowa", definition: "éolienne qui transforme le vent en électricité (ż.)", type: "" },
  { terme: "lodowiec", definition: "énorme masse de glace en montagne ou aux pôles (m.)", type: "" },
  { terme: "poziom morza", definition: "hauteur de la mer, qui monte avec le réchauffement (m.)", type: "" },
  { terme: "energia odnawialna", definition: "énergie qui se renouvelle sans s'épuiser (ż.)", type: "" },
  { terme: "gatunek", definition: "espèce animale ou végétale (m.)", type: "" },
  { terme: "las deszczowy", definition: "forêt tropicale très arrosée (m.)", type: "" },
  { terme: "przyroda", definition: "ensemble des êtres vivants et des paysages naturels (ż.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "zanieczyszczać", definition: "polluer un milieu (dokonany : zanieczyścić)", type: "" },
  { terme: "segregować", definition: "répartir des déchets par catégorie (dokonany : posegregować)", type: "" },
  { terme: "wyrzucać", definition: "jeter ce dont on ne veut plus (dokonany : wyrzucić)", type: "" },
  { terme: "oszczędzać", definition: "réduire ce que l'on consomme (dokonany : oszczędzić)", type: "" },
  { terme: "topnieć", definition: "fondre, pour la neige ou la glace (dokonany : stopnieć)", type: "" },
  { terme: "oczyszczać", definition: "dépolluer un air ou une eau (dokonany : oczyścić)", type: "" },
  { terme: "chronić", definition: "préserver une ressource ou un milieu (dokonany : ochronić)", type: "" },
  { terme: "zużywać", definition: "consommer une réserve jusqu'à l'épuiser (dokonany : zużyć)", type: "" },
  { terme: "wymierać", definition: "disparaître en tant qu'espèce (dokonany : wymrzeć)", type: "" },
  { terme: "zalewać", definition: "recouvrir un terrain d'eau (dokonany : zalać)", type: "" },
  { terme: "przewidywać", definition: "annoncer le temps à venir (dokonany : przewidzieć)", type: "" },
  { terme: "ograniczać", definition: "diminuer des rejets ou une consommation (dokonany : ograniczyć)", type: "" },
  { terme: "sadzić", definition: "mettre des plantes en pleine terre (dokonany : posadzić)", type: "" },
  { terme: "gasić", definition: "éteindre un incendie (dokonany : ugasić)", type: "" },
  { terme: "ocieplać się", definition: "devenir plus chaud, pour le climat (dokonany : ocieplić się)", type: "" },
  // —— 20 expressions ——
  { terme: "jak grom z jasnego nieba", definition: "nouvelle qui tombe sans le moindre signe avant-coureur (litt. comme le tonnerre dans un ciel clair)", type: "expression" },
  { terme: "burza w szklance wody", definition: "beaucoup d'agitation pour une affaire minuscule (litt. tempête dans un verre d'eau)", type: "expression" },
  { terme: "bujać w obłokach", definition: "avoir la tête dans les rêves plutôt que dans les faits (litt. flotter dans les nuages)", type: "expression" },
  { terme: "dużo wody upłynęło w Wiśle", definition: "bien du temps a passé depuis (litt. beaucoup d'eau a coulé dans la Vistule)", type: "expression" },
  { terme: "kropla drąży skałę", definition: "un petit effort répété finit par venir à bout d'un obstacle (litt. la goutte creuse le rocher)", type: "expression" },
  { terme: "nie ma dymu bez ognia", definition: "une rumeur a toujours un fond de vrai (litt. pas de fumée sans feu)", type: "expression" },
  { terme: "bawić się ogniem", definition: "prendre un risque dont on connaît le danger (litt. jouer avec le feu)", type: "expression" },
  { terme: "dolewać oliwy do ognia", definition: "envenimer une dispute déjà vive (litt. verser de l'huile sur le feu)", type: "expression" },
  { terme: "łowić w mętnej wodzie", definition: "tirer avantage d'une situation confuse (litt. pêcher en eau trouble)", type: "expression" },
  { terme: "jak chorągiewka na wietrze", definition: "changer d'avis selon le vent qui souffle (litt. comme une girouette)", type: "expression" },
  { terme: "za drzewami nie widać lasu", definition: "s'arrêter aux détails et manquer l'ensemble (litt. derrière les arbres on ne voit pas la forêt)", type: "expression" },
  { terme: "zniknąć jak kamień w wodę", definition: "disparaître d'un coup, sans laisser de trace (litt. comme une pierre dans l'eau)", type: "expression" },
  { terme: "wiatr hula w kieszeniach", definition: "n'avoir pas un sou en poche (litt. le vent souffle dans les poches)", type: "expression" },
  { terme: "jedna jaskółka wiosny nie czyni", definition: "un seul signe ne suffit pas à prouver un changement (litt. une hirondelle ne fait pas le printemps)", type: "expression" },
  { terme: "wpaść z deszczu pod rynnę", definition: "échapper à un ennui pour tomber dans un pire (litt. passer de la pluie sous la gouttière)", type: "expression" },
  { terme: "lać jak z cebra", definition: "pleuvoir à verse (litt. pleuvoir comme d'un seau)", type: "expression" },
  { terme: "przełamać lody", definition: "rompre la gêne du début d'une rencontre (litt. briser la glace)", type: "expression" },
  { terme: "kto sieje wiatr, zbiera burzę", definition: "celui qui provoque le désordre en subira les violentes conséquences (litt. qui sème le vent récolte la tempête)", type: "expression" },
  { terme: "płynąć pod prąd", definition: "aller à contre-courant de l'avis général (litt. nager contre le courant)", type: "expression" },
  { terme: "pogoda pod psem", definition: "très mauvais temps, froid et pluvieux (litt. temps sous le chien)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-01-environnement.xlsx"));
