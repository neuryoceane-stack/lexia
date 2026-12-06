/**
 * Pack 7 — Vie quotidienne (langue pol).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "dom", definition: "bâtiment où l'on habite, ou foyer familial (m.)", type: "" },
  { terme: "mieszkanie", definition: "logement dans un immeuble, appartement (n.)", type: "" },
  { terme: "pokój", definition: "pièce d'un logement, et aussi la paix (m.)", type: "" },
  { terme: "kuchnia", definition: "pièce où l'on prépare les repas (ż.)", type: "" },
  { terme: "łazienka", definition: "pièce avec lavabo et douche ou baignoire (ż.)", type: "" },
  { terme: "sypialnia", definition: "pièce réservée au sommeil, chambre à coucher (ż.)", type: "" },
  { terme: "salon", definition: "pièce de séjour où l'on reçoit (m.)", type: "" },
  { terme: "przedpokój", definition: "petite pièce d'entrée, vestibule (m.)", type: "" },
  { terme: "balkon", definition: "plate-forme en saillie au-dehors d'un étage (m.)", type: "" },
  { terme: "schody", definition: "marches qui relient les étages (pl.)", type: "" },
  { terme: "drzwi", definition: "panneau qui ferme une entrée (pl.)", type: "" },
  { terme: "okno", definition: "ouverture vitrée dans un mur (n.)", type: "" },
  { terme: "klucz", definition: "objet qui sert à ouvrir une serrure (m.)", type: "" },
  { terme: "ściana", definition: "paroi verticale d'une pièce (ż.)", type: "" },
  { terme: "podłoga", definition: "surface sur laquelle on marche à l'intérieur (ż.)", type: "" },
  { terme: "piętro", definition: "niveau d'un immeuble au-dessus du rez-de-chaussée (n.)", type: "" },
  { terme: "winda", definition: "cabine qui monte et descend entre les étages, ascenseur (ż.)", type: "" },
  { terme: "sąsiad", definition: "personne qui habite à côté de chez soi (m.)", type: "" },
  { terme: "czynsz", definition: "somme payée chaque mois pour louer son logement, loyer (m.)", type: "" },
  { terme: "meble", definition: "objets qui garnissent une pièce, comme tables et armoires (pl.)", type: "" },
  { terme: "stół", definition: "meuble plat sur lequel on mange ou travaille (m.)", type: "" },
  { terme: "krzesło", definition: "siège à dossier pour une personne (n.)", type: "" },
  { terme: "łóżko", definition: "meuble sur lequel on dort (n.)", type: "" },
  { terme: "szafa", definition: "grand meuble pour ranger les vêtements, armoire (ż.)", type: "" },
  { terme: "półka", definition: "planche fixée au mur pour poser des objets (ż.)", type: "" },
  { terme: "lodówka", definition: "appareil qui conserve les aliments au froid, frigo (ż.)", type: "" },
  { terme: "kuchenka", definition: "appareil de cuisson à gaz ou à plaques, cuisinière (ż.)", type: "" },
  { terme: "pralka", definition: "machine à laver le linge (ż.)", type: "" },
  { terme: "odkurzacz", definition: "appareil qui aspire la poussière, aspirateur (m.)", type: "" },
  { terme: "zlew", definition: "bac de cuisine pour laver la vaisselle, évier (m.)", type: "" },
  { terme: "prysznic", definition: "jet d'eau sous lequel on se lave, douche (m.)", type: "" },
  { terme: "ręcznik", definition: "tissu épais qui sert à se sécher (m.)", type: "" },
  { terme: "mydło", definition: "pain ou liquide pour se laver les mains (n.)", type: "" },
  { terme: "poduszka", definition: "coussin sur lequel on pose la tête pour dormir, oreiller (ż.)", type: "" },
  { terme: "koc", definition: "couverture épaisse pour avoir chaud (m.)", type: "" },
  { terme: "śniadanie", definition: "premier repas de la journée (n.)", type: "" },
  { terme: "obiad", definition: "repas chaud pris à midi ou en début d'après-midi, déjeuner (m.)", type: "" },
  { terme: "kolacja", definition: "repas du soir, dîner (ż.)", type: "" },
  { terme: "zupa", definition: "plat liquide chaud, potage (ż.)", type: "" },
  { terme: "chleb", definition: "aliment de base cuit au four à partir de farine (m.)", type: "" },
  { terme: "masło", definition: "matière grasse tirée de la crème que l'on tartine (n.)", type: "" },
  { terme: "ser", definition: "produit laitier affiné ou frais, fromage (m.)", type: "" },
  { terme: "mleko", definition: "liquide blanc que donne la vache (n.)", type: "" },
  { terme: "jajko", definition: "œuf de poule (n.)", type: "" },
  { terme: "ziemniak", definition: "tubercule que l'on cuit en purée ou en frites, pomme de terre (m.)", type: "" },
  { terme: "makaron", definition: "pâtes alimentaires (m.)", type: "" },
  { terme: "ryż", definition: "céréale blanche qui accompagne de nombreux plats (m.)", type: "" },
  { terme: "cukier", definition: "poudre sucrée pour adoucir les boissons (m.)", type: "" },
  { terme: "sól", definition: "poudre blanche qui assaisonne les plats (ż.)", type: "" },
  { terme: "herbata", definition: "boisson chaude préparée avec des feuilles infusées (ż.)", type: "" },
  { terme: "kawa", definition: "boisson noire faite de graines torréfiées (ż.)", type: "" },
  { terme: "zakupy", definition: "achats de produits de première nécessité (pl.)", type: "" },
  { terme: "sklep", definition: "local où l'on vend des marchandises, et non une maladie (m.)", type: "" },
  { terme: "supermarket", definition: "grand magasin en libre-service (m.)", type: "" },
  { terme: "targ", definition: "marché en plein air où l'on vend fruits et légumes (m.)", type: "" },
  { terme: "koszyk", definition: "panier que l'on porte pour ses courses (m.)", type: "" },
  { terme: "paragon", definition: "ticket de caisse remis après un achat (m.)", type: "" },
  { terme: "kolejka", definition: "file de personnes qui attendent leur tour (ż.)", type: "" },
  { terme: "budzik", definition: "petite horloge qui sonne pour réveiller (m.)", type: "" },
  { terme: "pranie", definition: "linge à laver ou fait de le laver (n.)", type: "" },
  { terme: "sprzątanie", definition: "nettoyage et rangement de la maison (n.)", type: "" },
  { terme: "naczynia", definition: "assiettes, verres et casseroles utilisés pour manger ou cuisiner (pl.)", type: "" },
  { terme: "talerz", definition: "récipient plat dans lequel on mange, assiette (m.)", type: "" },
  { terme: "kubek", definition: "grand récipient à anse pour les boissons chaudes, tasse (m.)", type: "" },
  { terme: "nóż", definition: "couvert tranchant pour couper les aliments, couteau (m.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "wstawać", definition: "quitter son lit, se lever (dokonany : wstać)", type: "" },
  { terme: "budzić się", definition: "sortir du sommeil, se réveiller (dokonany : obudzić się)", type: "" },
  { terme: "myć się", definition: "nettoyer son corps, se laver (dokonany : umyć się)", type: "" },
  { terme: "ubierać się", definition: "mettre ses vêtements, s'habiller (dokonany : ubrać się)", type: "" },
  { terme: "gotować", definition: "préparer un plat en le chauffant (dokonany : ugotować)", type: "" },
  { terme: "smażyć", definition: "cuire à la poêle dans de la graisse (dokonany : usmażyć)", type: "" },
  { terme: "zmywać", definition: "nettoyer la vaisselle (dokonany : pozmywać)", type: "" },
  { terme: "prać", definition: "laver du linge (dokonany : wyprać)", type: "" },
  { terme: "sprzątać", definition: "ranger et nettoyer une pièce (dokonany : posprzątać)", type: "" },
  { terme: "robić zakupy", definition: "aller acheter ce qu'il faut pour la maison (dokonany : zrobić zakupy)", type: "" },
  { terme: "płacić", definition: "donner de l'argent en échange d'un achat (dokonany : zapłacić)", type: "" },
  { terme: "zasypiać", definition: "sombrer dans le sommeil (dokonany : zasnąć)", type: "" },
  { terme: "mieszkać", definition: "habiter à un endroit (dokonany : zamieszkać)", type: "" },
  { terme: "jeść", definition: "absorber de la nourriture (dokonany : zjeść)", type: "" },
  { terme: "kłaść się spać", definition: "s'allonger pour dormir (dokonany : położyć się spać)", type: "" },
  // —— 20 expressions ——
  { terme: "apetyt rośnie w miarę jedzenia", definition: "plus on a, plus on veut avoir (litt. l'appétit grandit en mangeant)", type: "expression" },
  { terme: "darowanemu koniowi w zęby się nie zagląda", definition: "on ne critique pas un cadeau (litt. on ne regarde pas les dents d'un cheval offert)", type: "expression" },
  { terme: "wszędzie dobrze, ale w domu najlepiej", definition: "rien ne vaut son chez-soi (litt. partout c'est bien, mais chez soi c'est le mieux)", type: "expression" },
  { terme: "gość w dom, Bóg w dom", definition: "un invité mérite le meilleur accueil (litt. un hôte dans la maison, Dieu dans la maison)", type: "expression" },
  { terme: "każdy sobie rzepkę skrobie", definition: "chacun s'occupe de ses propres intérêts (litt. chacun gratte son propre navet)", type: "expression" },
  { terme: "chleb powszedni", definition: "ce qui revient tous les jours, habituel (litt. pain quotidien)", type: "expression" },
  { terme: "mieć dach nad głową", definition: "avoir un logement où vivre (litt. avoir un toit sur la tête)", type: "expression" },
  { terme: "jeść za dwóch", definition: "manger énormément (litt. manger pour deux)", type: "expression" },
  { terme: "kłaść się z kurami", definition: "aller dormir de bonne heure (litt. se coucher avec les poules)", type: "expression" },
  { terme: "wstawać z kurami", definition: "se lever très tôt le matin (litt. se lever avec les poules)", type: "expression" },
  { terme: "spać jak suseł", definition: "dormir d'un sommeil profond (litt. dormir comme un loir)", type: "expression" },
  { terme: "żyć jak pączek w maśle", definition: "mener une vie confortable et sans souci (litt. vivre comme un beignet dans le beurre)", type: "expression" },
  { terme: "pierwsze koty za płoty", definition: "le plus difficile du début est fait (litt. les premiers chats derrière la clôture)", type: "expression" },
  { terme: "jak z bicza strzelił", definition: "en un clin d'œil, tout de suite (litt. comme un coup de fouet)", type: "expression" },
  { terme: "kupować kota w worku", definition: "acheter sans avoir vu la marchandise (litt. acheter un chat dans un sac)", type: "expression" },
  { terme: "tanie mięso psy jedzą", definition: "ce qui est bon marché est souvent de mauvaise qualité (litt. la viande bon marché, ce sont les chiens qui la mangent)", type: "expression" },
  { terme: "nie wszystko złoto, co się świeci", definition: "l'apparence est trompeuse (litt. tout ce qui brille n'est pas or)", type: "expression" },
  { terme: "mieć muchy w nosie", definition: "être de mauvaise humeur et capricieux (litt. avoir des mouches dans le nez)", type: "expression" },
  { terme: "od ręki", definition: "sur-le-champ, sans attendre (litt. de la main)", type: "expression" },
  { terme: "mieć coś pod ręką", definition: "avoir quelque chose à portée de main (litt. l'avoir sous la main)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-07-vie-quotidienne.xlsx"));
