/**
 * Pack 16 — Ville & orientation (langue pol).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "miasto", definition: "grande agglomération d'habitants, ville (n.)", type: "" },
  { terme: "wieś", definition: "zone rurale peu peuplée, village ou campagne (ż.)", type: "" },
  { terme: "stolica", definition: "ville où siège le gouvernement d'un pays, capitale (ż.)", type: "" },
  { terme: "centrum", definition: "partie centrale d'une ville (n.)", type: "" },
  { terme: "dzielnica", definition: "partie d'une ville avec son caractère propre, quartier (ż.)", type: "" },
  { terme: "osiedle", definition: "groupe d'immeubles résidentiels construits ensemble (n.)", type: "" },
  { terme: "przedmieście", definition: "zone d'habitation en périphérie d'une ville, banlieue (n.)", type: "" },
  { terme: "okolica", definition: "espace qui entoure un lieu, alentours (ż.)", type: "" },
  { terme: "ulica", definition: "voie bordée de maisons dans une ville, rue (ż.)", type: "" },
  { terme: "aleja", definition: "large rue bordée d'arbres, avenue (ż.)", type: "" },
  { terme: "plac", definition: "espace dégagé entouré de bâtiments, place (m.)", type: "" },
  { terme: "uliczka", definition: "petite rue étroite, ruelle (ż.)", type: "" },
  { terme: "zaułek", definition: "passage étroit entre des bâtiments, souvent sans issue (m.)", type: "" },
  { terme: "droga", definition: "voie de circulation entre deux lieux, ou chemin à suivre (ż.)", type: "" },
  { terme: "rondo", definition: "carrefour circulaire, rond-point (n.)", type: "" },
  { terme: "skrzyżowanie", definition: "endroit où plusieurs routes se croisent, carrefour (n.)", type: "" },
  { terme: "zakręt", definition: "endroit où la route change de direction, virage (m.)", type: "" },
  { terme: "chodnik", definition: "bord de la rue réservé aux piétons, trottoir (m.)", type: "" },
  { terme: "jezdnia", definition: "partie de la rue réservée aux véhicules, chaussée (ż.)", type: "" },
  { terme: "przejście dla pieszych", definition: "passage marqué au sol pour traverser la rue (n.)", type: "" },
  { terme: "sygnalizacja świetlna", definition: "feux qui régulent la circulation (ż.)", type: "" },
  { terme: "znak drogowy", definition: "panneau qui donne une information ou une règle aux conducteurs (m.)", type: "" },
  { terme: "drogowskaz", definition: "panneau qui indique la direction d'un lieu (m.)", type: "" },
  { terme: "most", definition: "ouvrage qui permet de franchir une rivière ou une route, pont (m.)", type: "" },
  { terme: "tunel", definition: "passage creusé sous une montagne ou sous la ville (m.)", type: "" },
  { terme: "przejście podziemne", definition: "passage souterrain pour traverser une rue ou une voie (n.)", type: "" },
  { terme: "parking", definition: "emplacement où l'on gare les voitures (m.)", type: "" },
  { terme: "ścieżka rowerowa", definition: "voie réservée aux cyclistes, piste cyclable (ż.)", type: "" },
  { terme: "pieszy", definition: "personne qui se déplace à pied (m.)", type: "" },
  { terme: "przechodzień", definition: "personne qui passe à pied dans la rue, passant (m.)", type: "" },
  { terme: "hulajnoga", definition: "engin à deux roues sur lequel on se tient debout, trottinette (ż.)", type: "" },
  { terme: "obwodnica", definition: "route qui contourne une ville, rocade (ż.)", type: "" },
  { terme: "latarnia", definition: "grand lampadaire qui éclaire la rue (ż.)", type: "" },
  { terme: "fontanna", definition: "jet d'eau décoratif sur une place (ż.)", type: "" },
  { terme: "starówka", definition: "quartier ancien d'une ville, vieille ville (ż.)", type: "" },
  { terme: "ratusz", definition: "bâtiment où siègent les autorités de la ville, hôtel de ville (m.)", type: "" },
  { terme: "kościół", definition: "bâtiment où les chrétiens se réunissent pour prier, église (m.)", type: "" },
  { terme: "katedra", definition: "grande église où siège un évêque, cathédrale (ż.)", type: "" },
  { terme: "zamek", definition: "château fort, mais aussi serrure ou fermeture éclair (m.)", type: "" },
  { terme: "park", definition: "grand jardin public planté d'arbres (m.)", type: "" },
  { terme: "skwer", definition: "petit espace vert aménagé entre des rues, square (m.)", type: "" },
  { terme: "cmentarz", definition: "lieu où reposent les défunts (m.)", type: "" },
  { terme: "urząd", definition: "service public où l'on fait ses démarches officielles (m.)", type: "" },
  { terme: "poczta", definition: "bureau où l'on envoie lettres et colis (ż.)", type: "" },
  { terme: "komisariat", definition: "poste de police d'un quartier (m.)", type: "" },
  { terme: "straż pożarna", definition: "service qui éteint les incendies, pompiers (ż.)", type: "" },
  { terme: "kiosk", definition: "petite boutique sur le trottoir où l'on vend journaux et petits articles (m.)", type: "" },
  { terme: "kamienica", definition: "immeuble ancien de plusieurs étages en ville (ż.)", type: "" },
  { terme: "blok", definition: "grand immeuble d'habitation, souvent de l'époque communiste (m.)", type: "" },
  { terme: "wieżowiec", definition: "immeuble très haut, gratte-ciel (m.)", type: "" },
  { terme: "adres", definition: "indication précise de l'endroit où l'on habite (m.)", type: "" },
  { terme: "numer domu", definition: "chiffre qui identifie un bâtiment dans une rue (m.)", type: "" },
  { terme: "kod pocztowy", definition: "suite de chiffres qui désigne un secteur postal (m.)", type: "" },
  { terme: "słup ogłoszeniowy", definition: "colonne ronde où l'on colle des affiches, colonne Morris (m.)", type: "" },
  { terme: "brama", definition: "grande porte d'entrée d'une cour ou d'une ville (ż.)", type: "" },
  { terme: "podwórko", definition: "cour intérieure entre des immeubles (n.)", type: "" },
  { terme: "trasa", definition: "itinéraire suivi d'un point à un autre (ż.)", type: "" },
  { terme: "północ", definition: "direction du nord, ou minuit (ż.)", type: "" },
  { terme: "południe", definition: "direction du sud, ou midi (n.)", type: "" },
  { terme: "wschód", definition: "direction où se lève le soleil, est (m.)", type: "" },
  { terme: "zachód", definition: "direction où se couche le soleil, ouest (m.)", type: "" },
  { terme: "odległość", definition: "espace qui sépare deux points (ż.)", type: "" },
  { terme: "róg", definition: "endroit où deux rues se rejoignent, coin (m.)", type: "" },
  { terme: "plan miasta", definition: "dessin d'une ville qui montre ses rues (m.)", type: "" },
  { terme: "mieszkaniec", definition: "personne qui habite dans un lieu donné, habitant (m.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "iść", definition: "se déplacer à pied (dokonany : pójść)", type: "" },
  { terme: "jechać", definition: "se déplacer en véhicule (dokonany : pojechać)", type: "" },
  { terme: "skręcać", definition: "changer de direction vers la droite ou la gauche (dokonany : skręcić)", type: "" },
  { terme: "zawracać", definition: "faire demi-tour (dokonany : zawrócić)", type: "" },
  { terme: "przechodzić", definition: "traverser un endroit à pied (dokonany : przejść)", type: "" },
  { terme: "mijać", definition: "passer à côté de quelqu'un ou de quelque chose sans s'arrêter (dokonany : minąć)", type: "" },
  { terme: "trafiać", definition: "arriver à l'endroit voulu (dokonany : trafić)", type: "" },
  { terme: "parkować", definition: "garer un véhicule (dokonany : zaparkować)", type: "" },
  { terme: "orientować się", definition: "savoir où l'on se trouve (dokonany : zorientować się)", type: "" },
  { terme: "wskazywać", definition: "montrer du doigt ou indiquer une direction (dokonany : wskazać)", type: "" },
  { terme: "dojeżdżać", definition: "arriver en véhicule à un endroit, ou faire un trajet régulier (dokonany : dojechać)", type: "" },
  { terme: "dochodzić", definition: "arriver à pied jusqu'à un endroit (dokonany : dojść)", type: "" },
  { terme: "przechadzać się", definition: "se promener tranquillement (dokonany : przejść się)", type: "" },
  { terme: "rozglądać się", definition: "regarder autour de soi pour se repérer (dokonany : rozejrzeć się)", type: "" },
  { terme: "pytać o drogę", definition: "demander son chemin à quelqu'un (dokonany : zapytać o drogę)", type: "" },
  // —— 20 expressions ——
  { terme: "ślepy zaułek", definition: "situation sans issue (litt. ruelle aveugle)", type: "expression" },
  { terme: "zabłądzić w trzech sosnach", definition: "se perdre dans un endroit très simple (litt. s'égarer entre trois pins)", type: "expression" },
  { terme: "język do Kijowa doprowadzi", definition: "en demandant son chemin, on finit par arriver (litt. la langue mène jusqu'à Kiev)", type: "expression" },
  { terme: "na wyciągnięcie ręki", definition: "tout près (litt. à bout de bras)", type: "expression" },
  { terme: "rzut beretem", definition: "très près (litt. un jet de béret)", type: "expression" },
  { terme: "betonowa dżungla", definition: "grande ville dense et anonyme (litt. jungle de béton)", type: "expression" },
  { terme: "iść na skróty", definition: "prendre le chemin le plus court (litt. aller par les raccourcis)", type: "expression" },
  { terme: "nadkładać drogi", definition: "faire un détour plus long que nécessaire (litt. ajouter du chemin)", type: "expression" },
  { terme: "dobrymi chęciami jest piekło wybrukowane", definition: "les bonnes intentions mènent parfois au pire (litt. l'enfer est pavé de bonnes intentions)", type: "expression" },
  { terme: "jak dziecko we mgle", definition: "être complètement perdu, sans repères (litt. comme un enfant dans le brouillard)", type: "expression" },
  { terme: "być po drodze", definition: "se trouver sur le chemin sans faire de détour (litt. être sur la route)", type: "expression" },
  { terme: "okrężną drogą", definition: "par un chemin détourné (litt. par la route en rond)", type: "expression" },
  { terme: "iść w czyjeś ślady", definition: "suivre l'exemple de quelqu'un (litt. marcher dans les traces de quelqu'un)", type: "expression" },
  { terme: "nie zostawić kamienia na kamieniu", definition: "tout détruire (litt. ne pas laisser pierre sur pierre)", type: "expression" },
  { terme: "jak okiem sięgnąć", definition: "à perte de vue (litt. aussi loin que l'œil porte)", type: "expression" },
  { terme: "na każdym kroku", definition: "partout, sans cesse (litt. à chaque pas)", type: "expression" },
  { terme: "chodzić w kółko", definition: "tourner en rond (litt. marcher en cercle)", type: "expression" },
  { terme: "tuż za rogiem", definition: "très proche, imminent (litt. juste au coin de la rue)", type: "expression" },
  { terme: "pod latarnią najciemniej", definition: "on ne voit pas ce qui est sous son nez (litt. sous le lampadaire, c'est le plus sombre)", type: "expression" },
  { terme: "rozejść się każdy w swoją stronę", definition: "se séparer, chacun suivant son chemin (litt. se disperser chacun de son côté)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-16-ville-orientation.xlsx"));
