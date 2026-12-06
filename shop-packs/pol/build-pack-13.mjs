/**
 * Pack 13 — Argent & économie (langue pol).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "pieniądze", definition: "moyen de paiement que l'on gagne et que l'on dépense (pl.)", type: "" },
  { terme: "moneta", definition: "pièce de métal servant de monnaie (ż.)", type: "" },
  { terme: "banknot", definition: "billet de papier servant de monnaie (m.)", type: "" },
  { terme: "gotówka", definition: "argent liquide, en pièces et en billets (ż.)", type: "" },
  { terme: "bank", definition: "établissement qui garde l'argent des clients et accorde des prêts (m.)", type: "" },
  { terme: "karta płatnicza", definition: "carte bancaire pour régler un achat (ż.)", type: "" },
  { terme: "portfel", definition: "petit étui où l'on range billets et cartes (m.)", type: "" },
  { terme: "bankomat", definition: "distributeur automatique de billets (m.)", type: "" },
  { terme: "przelew", definition: "ordre de virement d'un compte à un autre (m.)", type: "" },
  { terme: "saldo", definition: "somme qui reste sur un compte (n.)", type: "" },
  { terme: "kredyt", definition: "somme empruntée à une banque, à rembourser avec intérêts, prêt (m.)", type: "" },
  { terme: "pożyczka", definition: "somme prêtée par une personne ou un organisme, à rendre plus tard (ż.)", type: "" },
  { terme: "dług", definition: "somme que l'on doit encore à quelqu'un (m.)", type: "" },
  { terme: "odsetki", definition: "somme payée en plus de la somme empruntée, intérêts (pl.)", type: "" },
  { terme: "rata", definition: "part d'une somme remboursée à date fixe, mensualité (ż.)", type: "" },
  { terme: "lokata", definition: "somme placée en banque pour une durée fixée (ż.)", type: "" },
  { terme: "oszczędności", definition: "argent mis de côté (pl.)", type: "" },
  { terme: "budżet", definition: "état des recettes et des dépenses prévues (m.)", type: "" },
  { terme: "wydatek", definition: "somme dépensée pour un achat (m.)", type: "" },
  { terme: "dochód", definition: "somme qu'une personne reçoit régulièrement, revenu (m.)", type: "" },
  { terme: "przychód", definition: "total encaissé par une entreprise avant déduction des frais, recette (m.)", type: "" },
  { terme: "koszt", definition: "somme à payer pour obtenir ou produire quelque chose (m.)", type: "" },
  { terme: "cena", definition: "somme demandée pour un produit, prix (ż.)", type: "" },
  { terme: "wartość", definition: "importance ou prix réel d'un bien (ż.)", type: "" },
  { terme: "rabat", definition: "réduction accordée sur un prix, remise (m.)", type: "" },
  { terme: "wyprzedaż", definition: "vente à prix réduits en fin de saison, soldes (ż.)", type: "" },
  { terme: "promocja", definition: "offre à prix réduit pendant une durée limitée (ż.)", type: "" },
  { terme: "faktura", definition: "document qui réclame le paiement d'une vente, facture (ż.)", type: "" },
  { terme: "czek", definition: "ordre écrit de payer une somme à partir de son compte, chèque (m.)", type: "" },
  { terme: "reszta", definition: "argent rendu au client quand il paie trop, monnaie (ż.)", type: "" },
  { terme: "stawka", definition: "montant fixé par unité de temps ou de service, tarif (ż.)", type: "" },
  { terme: "gwarancja", definition: "engagement de réparer ou de remplacer un produit défectueux (ż.)", type: "" },
  { terme: "reklamacja", definition: "demande faite au vendeur pour un produit défectueux, et non une publicité (ż.)", type: "" },
  { terme: "zwrot", definition: "fait de rendre un achat ou de rembourser une somme (m.)", type: "" },
  { terme: "sprzedawca", definition: "personne dont le métier est de vendre des produits (m.)", type: "" },
  { terme: "nabywca", definition: "personne qui achète un bien, acquéreur (m.)", type: "" },
  { terme: "sprzedaż", definition: "action de vendre un produit contre de l'argent (ż.)", type: "" },
  { terme: "handel", definition: "activité qui consiste à acheter et à vendre des marchandises, commerce (m.)", type: "" },
  { terme: "rynek", definition: "ensemble des échanges entre vendeurs et acheteurs, marché économique (m.)", type: "" },
  { terme: "gospodarka", definition: "ensemble des activités de production et d'échange d'un pays, économie (ż.)", type: "" },
  { terme: "inflacja", definition: "hausse générale et durable des prix (ż.)", type: "" },
  { terme: "kryzys", definition: "période de graves difficultés économiques, crise (m.)", type: "" },
  { terme: "wzrost", definition: "augmentation d'une production ou d'une richesse, croissance (m.)", type: "" },
  { terme: "spadek", definition: "baisse d'un prix ou d'un niveau, mais aussi héritage (m.)", type: "" },
  { terme: "bogactwo", definition: "grande quantité d'argent ou de biens, richesse (n.)", type: "" },
  { terme: "majątek", definition: "ensemble des biens que possède une personne, fortune (m.)", type: "" },
  { terme: "bogacz", definition: "personne très fortunée, riche (m.)", type: "" },
  { terme: "bieda", definition: "situation de celui qui n'a presque pas d'argent, misère (ż.)", type: "" },
  { terme: "giełda", definition: "marché où s'échangent actions et devises, bourse (ż.)", type: "" },
  { terme: "akcja", definition: "titre qui représente une part du capital d'une société, action boursière (ż.)", type: "" },
  { terme: "inwestycja", definition: "argent placé dans l'espoir d'un gain futur (ż.)", type: "" },
  { terme: "inwestor", definition: "personne qui place son argent pour en gagner davantage (m.)", type: "" },
  { terme: "zysk", definition: "gain obtenu après déduction des dépenses, bénéfice (m.)", type: "" },
  { terme: "strata", definition: "somme d'argent perdue, perte (ż.)", type: "" },
  { terme: "waluta", definition: "monnaie officielle d'un pays (ż.)", type: "" },
  { terme: "kantor", definition: "bureau où l'on change des devises (m.)", type: "" },
  { terme: "złoty", definition: "monnaie de la Pologne (m.)", type: "" },
  { terme: "grosz", definition: "centième partie d'un złoty (m.)", type: "" },
  { terme: "euro", definition: "monnaie commune à de nombreux pays européens (n.)", type: "" },
  { terme: "cennik", definition: "liste qui indique les prix des produits ou des services (m.)", type: "" },
  { terme: "opłata", definition: "somme à payer pour un service ou un droit, frais (ż.)", type: "" },
  { terme: "dopłata", definition: "somme à payer en plus du prix de base, supplément (ż.)", type: "" },
  { terme: "zaliczka", definition: "somme versée à l'avance sur un paiement, acompte (ż.)", type: "" },
  { terme: "skarbonka", definition: "petite boîte où l'on glisse ses pièces, tirelire (ż.)", type: "" },
  { terme: "kasjer", definition: "personne qui encaisse les paiements dans un magasin, caissier (m.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "wydawać", definition: "dépenser de l'argent pour acheter (dokonany : wydać)", type: "" },
  { terme: "pożyczać", definition: "prêter ou emprunter de l'argent selon le contexte (dokonany : pożyczyć)", type: "" },
  { terme: "kupować", definition: "acquérir contre de l'argent (dokonany : kupić)", type: "" },
  { terme: "sprzedawać", definition: "céder contre de l'argent (dokonany : sprzedać)", type: "" },
  { terme: "targować się", definition: "discuter pour obtenir un prix plus bas, marchander (dokonany : potargować się)", type: "" },
  { terme: "wpłacać", definition: "verser de l'argent sur un compte (dokonany : wpłacić)", type: "" },
  { terme: "wypłacać", definition: "retirer de l'argent d'un compte (dokonany : wypłacić)", type: "" },
  { terme: "zwracać", definition: "rendre un achat ou rembourser une somme (dokonany : zwrócić)", type: "" },
  { terme: "dopłacać", definition: "payer un supplément en plus du prix de base (dokonany : dopłacić)", type: "" },
  { terme: "inwestować", definition: "placer de l'argent pour en tirer un gain (dokonany : zainwestować)", type: "" },
  { terme: "zadłużać się", definition: "contracter des dettes (dokonany : zadłużyć się)", type: "" },
  { terme: "opłacać", definition: "régler une somme due, comme une facture (dokonany : opłacić)", type: "" },
  { terme: "bankrutować", definition: "ne plus pouvoir payer ses dettes, faire faillite (dokonany : zbankrutować)", type: "" },
  { terme: "tracić", definition: "perdre de l'argent ou un bien (dokonany : stracić)", type: "" },
  { terme: "wzbogacać się", definition: "devenir riche (dokonany : wzbogacić się)", type: "" },
  // —— 20 expressions ——
  { terme: "pieniądze nie śmierdzą", definition: "peu importe l'origine de l'argent (litt. l'argent n'a pas d'odeur)", type: "expression" },
  { terme: "pieniądze szczęścia nie dają", definition: "la richesse ne suffit pas pour être heureux (proverbe)", type: "expression" },
  { terme: "czas to pieniądz", definition: "chaque instant perdu a un coût (proverbe)", type: "expression" },
  { terme: "pieniądze leżą na ulicy", definition: "gagner de l'argent est facile pour qui saisit l'occasion (litt. l'argent traîne dans la rue)", type: "expression" },
  { terme: "nie mieć grosza przy duszy", definition: "être complètement sans le sou (litt. ne pas avoir un grosz sur son âme)", type: "expression" },
  { terme: "liczyć każdy grosz", definition: "dépenser avec une grande prudence (litt. compter chaque grosz)", type: "expression" },
  { terme: "być spłukanym", definition: "n'avoir plus d'argent du tout (litt. être rincé)", type: "expression" },
  { terme: "żyć ponad stan", definition: "dépenser plus que ce que l'on gagne (litt. vivre au-dessus de son état)", type: "expression" },
  { terme: "wiązać koniec z końcem", definition: "arriver tout juste à payer ses dépenses (litt. nouer un bout avec l'autre)", type: "expression" },
  { terme: "opływać w dostatki", definition: "vivre dans l'abondance (litt. nager dans l'aisance)", type: "expression" },
  { terme: "grosz do grosza, a będzie kokosza", definition: "en économisant peu à peu, on finit par avoir une belle somme (litt. grosz après grosz et il y aura une poule)", type: "expression" },
  { terme: "wyrzucać pieniądze w błoto", definition: "gaspiller de l'argent pour rien (litt. jeter l'argent dans la boue)", type: "expression" },
  { terme: "sypać groszem", definition: "dépenser sans compter (litt. semer des groszy)", type: "expression" },
  { terme: "słono zapłacić", definition: "payer très cher (litt. payer salé)", type: "expression" },
  { terme: "kosztować krocie", definition: "coûter une fortune (litt. coûter des centaines de milliers)", type: "expression" },
  { terme: "tonąć w długach", definition: "être accablé de dettes (litt. se noyer dans les dettes)", type: "expression" },
  { terme: "uderzyć po kieszeni", definition: "coûter cher à quelqu'un et peser sur son budget (litt. frapper à la poche)", type: "expression" },
  { terme: "za bezcen", definition: "à un prix dérisoire (litt. pour une absence de prix)", type: "expression" },
  { terme: "pieniądz robi pieniądz", definition: "l'argent attire l'argent (proverbe)", type: "expression" },
  { terme: "wyjść na swoje", definition: "rentrer dans ses frais, ne pas y perdre (litt. sortir sur le sien)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-13-argent-economie.xlsx"));
