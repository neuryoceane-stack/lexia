/**
 * Pack 10 — Culture & arts (langue nld).
 * Néerlandais NL, articles de/het, verbes séparables signalés.
 * Orthographe officielle (Woordenlijst), pas de belgicismes.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "de cultuur", definition: "culture, ensemble des arts et des savoirs d'une société", type: "" },
  { terme: "de kunst", definition: "art", type: "" },
  { terme: "de kunstenaar", definition: "artiste", type: "" },
  { terme: "het kunstwerk", definition: "œuvre d'art", type: "" },
  { terme: "het museum", definition: "musée", type: "" },
  { terme: "de tentoonstelling", definition: "exposition d'œuvres", type: "" },
  { terme: "de galerie", definition: "galerie d'art", type: "" },
  { terme: "de schilderkunst", definition: "peinture, art de peindre", type: "" },
  { terme: "de schilder", definition: "peintre", type: "" },
  { terme: "het doek", definition: "toile sur laquelle peint l'artiste", type: "" },
  { terme: "de verfkwast", definition: "pinceau", type: "" },
  { terme: "het schilderij", definition: "tableau, toile peinte", type: "" },
  { terme: "het beeldhouwwerk", definition: "sculpture", type: "" },
  { terme: "het standbeeld", definition: "statue", type: "" },
  { terme: "het portret", definition: "portrait", type: "" },
  { terme: "het landschap", definition: "paysage, en peinture comme dans la nature", type: "" },
  { terme: "de tekening", definition: "dessin", type: "" },
  { terme: "de fotografie", definition: "photographie, l'art ou la photo", type: "" },
  { terme: "de fotograaf", definition: "photographe", type: "" },
  { terme: "het erfgoed", definition: "patrimoine culturel ou historique", type: "" },
  { terme: "het monument", definition: "monument", type: "" },
  { terme: "de architectuur", definition: "architecture", type: "" },
  { terme: "de film", definition: "film, long métrage", type: "" },
  { terme: "de bioscoop", definition: "cinéma, salle de projection", type: "" },
  { terme: "de regisseur", definition: "réalisateur de cinéma ou de théâtre", type: "" },
  { terme: "de acteur", definition: "acteur", type: "" },
  { terme: "de actrice", definition: "actrice", type: "" },
  { terme: "het scenario", definition: "scénario d'un film ou d'une pièce", type: "" },
  { terme: "de première", definition: "première d'un film ou d'un spectacle", type: "" },
  { terme: "de voorstelling", definition: "représentation théâtrale ou spectacle", type: "" },
  { terme: "het theater", definition: "théâtre", type: "" },
  { terme: "het toneelstuk", definition: "pièce de théâtre", type: "" },
  { terme: "het podium", definition: "scène où jouent les artistes", type: "" },
  { terme: "het publiek", definition: "public, spectateurs", type: "" },
  { terme: "het applaus", definition: "applaudissements", type: "" },
  { terme: "het personage", definition: "personnage d'une œuvre", type: "" },
  { terme: "de repetitie", definition: "répétition d'un spectacle", type: "" },
  { terme: "de muziek", definition: "musique ; aussi un morceau", type: "" },
  { terme: "de muzikant", definition: "musicien", type: "" },
  { terme: "de zanger", definition: "chanteur", type: "" },
  { terme: "de zangeres", definition: "chanteuse", type: "" },
  { terme: "het lied", definition: "chanson", type: "" },
  { terme: "de songtekst", definition: "paroles d'une chanson", type: "" },
  { terme: "het concert", definition: "concert", type: "" },
  { terme: "de band", definition: "groupe de musique", type: "" },
  { terme: "het orkest", definition: "orchestre", type: "" },
  { terme: "het muziekinstrument", definition: "instrument de musique", type: "" },
  { terme: "de gitaar", definition: "guitare", type: "" },
  { terme: "het koor", definition: "chœur", type: "" },
  { terme: "de opera", definition: "opéra", type: "" },
  { terme: "het ballet", definition: "ballet", type: "" },
  { terme: "de komedie", definition: "comédie", type: "" },
  { terme: "het drama", definition: "drame", type: "" },
  { terme: "de tragedie", definition: "tragédie", type: "" },
  { terme: "de literatuur", definition: "littérature", type: "" },
  { terme: "de schrijver", definition: "écrivain", type: "" },
  { terme: "de roman", definition: "roman ; faux ami : une histoire d'amour se dit liefdesverhaal", type: "" },
  { terme: "het verhaal", definition: "conte, nouvelle ou récit court", type: "" },
  { terme: "het gedicht", definition: "poème", type: "" },
  { terme: "de dichter", definition: "poète", type: "" },
  { terme: "het meesterwerk", definition: "chef-d'œuvre", type: "" },
  { terme: "de dans", definition: "danse", type: "" },
  { terme: "de stijl", definition: "style artistique", type: "" },
  { terme: "de inspiratie", definition: "inspiration", type: "" },
  { terme: "de criticus", definition: "critique qui juge les œuvres", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "schilderen", definition: "peindre", type: "" },
  { terme: "tekenen", definition: "dessiner", type: "" },
  { terme: "beeldhouwen", definition: "sculpter", type: "" },
  { terme: "fotograferen", definition: "photographier", type: "" },
  { terme: "spelen", definition: "jouer un rôle sur scène ; aussi jouer à un jeu", type: "" },
  { terme: "repeteren", definition: "répéter un spectacle", type: "" },
  { terme: "zingen", definition: "chanter", type: "" },
  { terme: "een instrument bespelen", definition: "jouer d'un instrument de musique", type: "" },
  { terme: "dansen", definition: "danser", type: "" },
  { terme: "klappen", definition: "applaudir", type: "" },
  { terme: "componeren", definition: "composer une œuvre musicale", type: "" },
  { terme: "regisseren", definition: "mettre en scène un film ou une pièce", type: "" },
  { terme: "in première gaan", definition: "sortir pour la première fois au public", type: "" },
  { terme: "tentoonstellen", definition: "exposer une œuvre au public ; verbe séparable : tentoon + stellen", type: "" },
  { terme: "zich laten inspireren", definition: "s'inspirer de quelque chose", type: "" },
  // —— 20 expressions ——
  { terme: "een scène maken", definition: "faire une scène, se donner en spectacle", type: "expression" },
  { terme: "het toneel opgaan", definition: "intervenir, faire son apparition (litt. monter sur scène)", type: "expression" },
  { terme: "van het toneel verdwijnen", definition: "se retirer, ne plus se montrer (litt. disparaître de la scène)", type: "expression" },
  { terme: "naar de muziek dansen", definition: "s'adapter aux circonstances (litt. danser selon la musique)", type: "expression" },
  { terme: "muziek voor de oren zijn", definition: "être très agréable à entendre (litt. être de la musique pour les oreilles)", type: "expression" },
  { terme: "bij gehoor spelen", definition: "jouer d'oreille ; au figuré, improviser sans préparation", type: "expression" },
  { terme: "er een film van maken", definition: "en faire tout un drame, exagérer (litt. en faire un film)", type: "expression" },
  { terme: "een werk van lange adem", definition: "travail qui n'en finit jamais (litt. une œuvre de longue haleine)", type: "expression" },
  { terme: "de bloemetjes buiten zetten", definition: "faire la fête sans retenue (litt. mettre les fleurettes dehors)", type: "expression" },
  { terme: "voor geen geld ter wereld", definition: "ne le faire pour rien au monde, quelle que soit la récompense", type: "expression" },
  { terme: "het boegbeeld zijn", definition: "être la vedette d'un événement (litt. être la figure de proue)", type: "expression" },
  { terme: "de geschiedenis ingaan", definition: "rester dans les mémoires, entrer dans l'histoire", type: "expression" },
  { terme: "met de hakken over het slot gaan", definition: "réussir au dernier moment (litt. passer la ligne talons en avant)", type: "expression" },
  { terme: "wie zingt zijn zorgen vliegen op", definition: "chanter chasse les soucis (litt. qui chante voit ses soucis s'envoler)", type: "expression" },
  { terme: "achter de schermen", definition: "en coulisses, en secret", type: "expression" },
  { terme: "tussen de regels lezen", definition: "lire entre les lignes, comprendre le sous-entendu", type: "expression" },
  { terme: "een bladzijde omslaan", definition: "tourner la page, passer à autre chose", type: "expression" },
  { terme: "over je grens gaan", definition: "dépasser ses limites, aller trop loin (litt. franchir sa frontière)", type: "expression" },
  { terme: "over smaak valt niet te twisten", definition: "des goûts et des couleurs, on ne discute pas", type: "expression" },
  { terme: "altijd op dezelfde snaar zagen", definition: "revenir sans cesse sur le même sujet (litt. toujours gratter sur la même corde)", type: "expression" },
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