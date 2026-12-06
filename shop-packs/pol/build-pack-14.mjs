/**
 * Pack 14 — Relations & émotions (langue pol).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "przyjaźń", definition: "lien d'affection entre deux personnes, sans lien amoureux ni familial (ż.)", type: "" },
  { terme: "przyjaciel", definition: "personne à qui l'on est très attaché (m.)", type: "" },
  { terme: "przyjaciółka", definition: "amie très proche (ż.)", type: "" },
  { terme: "znajomy", definition: "personne que l'on connaît sans être proche (m.)", type: "" },
  { terme: "rodzina", definition: "ensemble des parents et des proches liés par le sang ou le mariage (ż.)", type: "" },
  { terme: "rodzice", definition: "le père et la mère (pl.)", type: "" },
  { terme: "matka", definition: "femme qui a un enfant (ż.)", type: "" },
  { terme: "ojciec", definition: "homme qui a un enfant (m.)", type: "" },
  { terme: "mama", definition: "mot affectueux pour dire maman (ż.)", type: "" },
  { terme: "tata", definition: "mot affectueux pour dire papa (m.)", type: "" },
  { terme: "syn", definition: "enfant de sexe masculin par rapport à ses parents (m.)", type: "" },
  { terme: "córka", definition: "enfant de sexe féminin par rapport à ses parents (ż.)", type: "" },
  { terme: "brat", definition: "garçon qui a les mêmes parents qu'une autre personne, frère (m.)", type: "" },
  { terme: "siostra", definition: "fille qui a les mêmes parents qu'une autre personne, sœur (ż.)", type: "" },
  { terme: "rodzeństwo", definition: "frères et sœurs pris ensemble (n.)", type: "" },
  { terme: "dziadek", definition: "père du père ou de la mère, grand-père (m.)", type: "" },
  { terme: "babcia", definition: "mère du père ou de la mère, grand-mère (ż.)", type: "" },
  { terme: "wnuk", definition: "enfant de son fils ou de sa fille, petit-fils (m.)", type: "" },
  { terme: "wujek", definition: "frère de la mère, oncle (m.)", type: "" },
  { terme: "ciocia", definition: "sœur du père ou de la mère, tante (ż.)", type: "" },
  { terme: "kuzyn", definition: "fils de l'oncle ou de la tante, cousin (m.)", type: "" },
  { terme: "mąż", definition: "homme uni à une femme par le mariage (m.)", type: "" },
  { terme: "żona", definition: "femme unie à un homme par le mariage (ż.)", type: "" },
  { terme: "małżeństwo", definition: "union légale de deux personnes, ou couple marié (n.)", type: "" },
  { terme: "ślub", definition: "cérémonie du mariage (m.)", type: "" },
  { terme: "teściowa", definition: "mère de son conjoint, belle-mère (ż.)", type: "" },
  { terme: "narzeczony", definition: "homme fiancé à une femme (m.)", type: "" },
  { terme: "chłopak", definition: "garçon, ou petit ami dans le langage courant (m.)", type: "" },
  { terme: "dziewczyna", definition: "fille, ou petite amie dans le langage courant (ż.)", type: "" },
  { terme: "miłość", definition: "sentiment très fort d'attachement envers quelqu'un (ż.)", type: "" },
  { terme: "zauroczenie", definition: "attirance soudaine et passagère pour quelqu'un (n.)", type: "" },
  { terme: "związek", definition: "relation sentimentale durable entre deux personnes (m.)", type: "" },
  { terme: "randka", definition: "rendez-vous amoureux (ż.)", type: "" },
  { terme: "pocałunek", definition: "baiser donné avec les lèvres (m.)", type: "" },
  { terme: "uścisk", definition: "geste de serrer quelqu'un dans ses bras, étreinte (m.)", type: "" },
  { terme: "rozstanie", definition: "fait de se séparer, surtout pour un couple (n.)", type: "" },
  { terme: "rozwód", definition: "rupture légale d'un mariage (m.)", type: "" },
  { terme: "zazdrość", definition: "crainte de perdre l'affection de quelqu'un, ou envie de ce qu'il possède (ż.)", type: "" },
  { terme: "radość", definition: "sentiment vif de bonheur (ż.)", type: "" },
  { terme: "smutek", definition: "état d'abattement lié à un chagrin (m.)", type: "" },
  { terme: "szczęście", definition: "état de bonheur profond, ou chance (n.)", type: "" },
  { terme: "złość", definition: "colère passagère, agacement (ż.)", type: "" },
  { terme: "gniew", definition: "colère forte et durable (m.)", type: "" },
  { terme: "strach", definition: "peur ressentie devant un danger (m.)", type: "" },
  { terme: "lęk", definition: "angoisse diffuse, sans danger précis (m.)", type: "" },
  { terme: "wstyd", definition: "gêne ressentie après une faute ou devant les autres, honte (m.)", type: "" },
  { terme: "duma", definition: "satisfaction que l'on tire de soi ou d'un proche, fierté (ż.)", type: "" },
  { terme: "tęsknota", definition: "chagrin d'être loin de quelqu'un ou de quelque chose (ż.)", type: "" },
  { terme: "samotność", definition: "état de celui qui est seul (ż.)", type: "" },
  { terme: "nadzieja", definition: "confiance dans un avenir meilleur, espoir (ż.)", type: "" },
  { terme: "zaufanie", definition: "sentiment de pouvoir compter sur quelqu'un, confiance (n.)", type: "" },
  { terme: "szacunek", definition: "considération que l'on porte à quelqu'un, respect (m.)", type: "" },
  { terme: "współczucie", definition: "fait de partager la peine de quelqu'un, compassion (n.)", type: "" },
  { terme: "wdzięczność", definition: "reconnaissance envers celui qui nous a aidés (ż.)", type: "" },
  { terme: "wybaczenie", definition: "fait de ne plus en vouloir à quelqu'un, pardon (n.)", type: "" },
  { terme: "zdrada", definition: "trahison de la part d'une personne de confiance (ż.)", type: "" },
  { terme: "kłótnia", definition: "dispute violente entre deux personnes (ż.)", type: "" },
  { terme: "pojednanie", definition: "retour à de bonnes relations après un conflit, réconciliation (n.)", type: "" },
  { terme: "nastrój", definition: "état d'esprit du moment, humeur (m.)", type: "" },
  { terme: "uczucie", definition: "sentiment ou émotion que l'on éprouve (n.)", type: "" },
  { terme: "emocje", definition: "réactions intenses du cœur, agréables ou non (pl.)", type: "" },
  { terme: "uśmiech", definition: "expression joyeuse du visage (m.)", type: "" },
  { terme: "łza", definition: "goutte d'eau qui coule de l'œil (ż.)", type: "" },
  { terme: "sympatia", definition: "inclination amicale pour quelqu'un, ou petit ami dans la langue familière (ż.)", type: "" },
  { terme: "troska", definition: "souci que l'on a pour le bien de quelqu'un (ż.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "kochać", definition: "éprouver un amour profond pour quelqu'un (dokonany : pokochać)", type: "" },
  { terme: "lubić", definition: "trouver quelqu'un ou quelque chose agréable (dokonany : polubić)", type: "" },
  { terme: "zakochiwać się", definition: "tomber amoureux (dokonany : zakochać się)", type: "" },
  { terme: "przyjaźnić się", definition: "entretenir des liens d'amitié (dokonany : zaprzyjaźnić się)", type: "" },
  { terme: "całować", definition: "donner un baiser (dokonany : pocałować)", type: "" },
  { terme: "przytulać", definition: "serrer doucement contre soi (dokonany : przytulić)", type: "" },
  { terme: "tęsknić", definition: "souffrir de l'absence de quelqu'un ou de quelque chose (dokonany : zatęsknić)", type: "" },
  { terme: "cieszyć się", definition: "ressentir de la joie (dokonany : ucieszyć się)", type: "" },
  { terme: "złościć się", definition: "éprouver de la colère (dokonany : rozzłościć się)", type: "" },
  { terme: "kłócić się", definition: "se disputer violemment (dokonany : pokłócić się)", type: "" },
  { terme: "wybaczać", definition: "cesser de reprocher une faute à quelqu'un (dokonany : wybaczyć)", type: "" },
  { terme: "płakać", definition: "verser des larmes (dokonany : zapłakać)", type: "" },
  { terme: "śmiać się", definition: "rire (dokonany : zaśmiać się)", type: "" },
  { terme: "ufać", definition: "avoir confiance en quelqu'un (dokonany : zaufać)", type: "" },
  { terme: "martwić się", definition: "être inquiet pour quelqu'un ou quelque chose (dokonany : zmartwić się)", type: "" },
  // —— 20 expressions ——
  { terme: "miłość jest ślepa", definition: "l'amour empêche de voir les défauts de l'autre (proverbe)", type: "expression" },
  { terme: "stara miłość nie rdzewieje", definition: "un ancien amour peut toujours renaître (litt. le vieil amour ne rouille pas)", type: "expression" },
  { terme: "przyjaciel w potrzebie prawdziwy przyjaciel", definition: "c'est dans la difficulté qu'on reconnaît un vrai ami (proverbe)", type: "expression" },
  { terme: "rodzina najlepiej wychodzi na zdjęciu", definition: "les proches s'entendent mieux de loin que de près (litt. la famille sort mieux sur la photo)", type: "expression" },
  { terme: "niedaleko pada jabłko od jabłoni", definition: "les enfants ressemblent à leurs parents (litt. la pomme tombe près du pommier)", type: "expression" },
  { terme: "wpaść komuś w oko", definition: "plaire à quelqu'un au premier regard (litt. tomber dans l'œil de quelqu'un)", type: "expression" },
  { terme: "stracić głowę dla kogoś", definition: "être pris d'un amour fou (litt. perdre la tête pour quelqu'un)", type: "expression" },
  { terme: "zawrócić komuś w głowie", definition: "faire tourner la tête à quelqu'un, le séduire (litt. faire faire demi-tour à sa tête)", type: "expression" },
  { terme: "mieć motyle w brzuchu", definition: "ressentir l'excitation des premiers émois amoureux (litt. avoir des papillons dans le ventre)", type: "expression" },
  { terme: "zakochać się po uszy", definition: "tomber éperdument amoureux (litt. tomber amoureux jusqu'aux oreilles)", type: "expression" },
  { terme: "mieć coś na sercu", definition: "avoir quelque chose qui pèse et que l'on veut confier (litt. avoir quelque chose sur le cœur)", type: "expression" },
  { terme: "płakać krokodylimi łzami", definition: "verser de fausses larmes (litt. pleurer des larmes de crocodile)", type: "expression" },
  { terme: "pękać ze śmiechu", definition: "rire aux éclats (litt. éclater de rire)", type: "expression" },
  { terme: "pękać z dumy", definition: "être extrêmement fier (litt. éclater de fierté)", type: "expression" },
  { terme: "skakać z radości", definition: "manifester une grande joie (litt. sauter de joie)", type: "expression" },
  { terme: "kipieć ze złości", definition: "être furieux et avoir du mal à se contenir (litt. bouillir de colère)", type: "expression" },
  { terme: "strach ma wielkie oczy", definition: "la peur grossit le danger (proverbe)", type: "expression" },
  { terme: "żyć jak pies z kotem", definition: "se disputer sans cesse (litt. vivre comme chien et chat)", type: "expression" },
  { terme: "wziąć kogoś pod skrzydła", definition: "protéger et guider quelqu'un (litt. prendre quelqu'un sous ses ailes)", type: "expression" },
  { terme: "nosić kogoś na rękach", definition: "entourer quelqu'un de beaucoup d'attention (litt. porter quelqu'un dans ses bras)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-14-relations-emotions.xlsx"));
