/**
 * Pack 6 — Société & débats (langue nld).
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
  { terme: "het recht", definition: "droit, au sens juridique", type: "" },
  { terme: "de plicht", definition: "obligation, devoir moral ou légal", type: "" },
  { terme: "de wet", definition: "loi votée par le législateur", type: "" },
  { terme: "de Grondwet", definition: "constitution nationale", type: "" },
  { terme: "de burger", definition: "citoyen d'un État", type: "" },
  { terme: "het burgerschap", definition: "citoyenneté, statut de citoyen", type: "" },
  { terme: "de stem", definition: "voix lors d'un scrutin ; pas une tige de fleur", type: "" },
  { terme: "de verkiezing", definition: "élection", type: "" },
  { terme: "de kandidaat", definition: "candidat à une élection", type: "" },
  { terme: "de campagne", definition: "campagne électorale", type: "" },
  { terme: "de politieke partij", definition: "parti politique", type: "" },
  { terme: "de meerderheid", definition: "majorité au parlement ou au vote", type: "" },
  { terme: "de oppositie", definition: "opposition politique", type: "" },
  { terme: "het parlement", definition: "assemblée législative, chambres du Parlement", type: "" },
  { terme: "de regering", definition: "gouvernement au pouvoir", type: "" },
  { terme: "de minister-president", definition: "chef du gouvernement néerlandais", type: "" },
  { terme: "de burgemeester", definition: "maire d'une commune", type: "" },
  { terme: "de gemeente", definition: "commune, collectivité municipale", type: "" },
  { terme: "de provincie", definition: "province, division administrative des Pays-Bas", type: "" },
  { terme: "het referendum", definition: "scrutin où le peuple tranche directement une question", type: "" },
  { terme: "het stembiljet", definition: "bulletin de vote", type: "" },
  { terme: "de onthouding", definition: "abstention lors d'un vote", type: "" },
  { terme: "de peiling", definition: "sondage d'opinion", type: "" },
  { terme: "de mening", definition: "opinion personnelle sur un sujet", type: "" },
  { terme: "het debat", definition: "débat contradictoire", type: "" },
  { terme: "het onderwerp", definition: "sujet abordé, pas une dispute", type: "" },
  { terme: "het standpunt", definition: "point de vue défendu publiquement", type: "" },
  { terme: "de consensus", definition: "accord large entre les parties", type: "" },
  { terme: "het meningsverschil", definition: "désaccord d'opinion", type: "" },
  { terme: "het protest", definition: "protestation contre une décision", type: "" },
  { terme: "de betoging", definition: "manifestation de rue", type: "" },
  { terme: "het spandoek", definition: "banderole portée en manifestation", type: "" },
  { terme: "de optocht", definition: "défilé, cortège dans la rue", type: "" },
  { terme: "de petitie", definition: "pétition signée pour une cause", type: "" },
  { terme: "de mensenrechten", definition: "droits fondamentaux de la personne", type: "" },
  { terme: "de vrijheid van meningsuiting", definition: "liberté de s'exprimer publiquement", type: "" },
  { terme: "de gelijkheid", definition: "égalité devant la loi et dans la société", type: "" },
  { terme: "de discriminatie", definition: "traitement inégal fondé sur un préjugé", type: "" },
  { terme: "het vooroordeel", definition: "préjugé, jugement hâtif", type: "" },
  { terme: "het stereotype", definition: "image figée d'un groupe social", type: "" },
  { terme: "de minderheid", definition: "minorité au sein d'une population", type: "" },
  { terme: "de integratie", definition: "intégration dans la société d'accueil", type: "" },
  { terme: "het racisme", definition: "discrimination fondée sur la race ou l'origine", type: "" },
  { terme: "de solidariteit", definition: "entraide entre membres d'une communauté", type: "" },
  { terme: "het vrijwilligerswerk", definition: "bénévolat, travail non rémunéré pour une cause", type: "" },
  { terme: "de vereniging", definition: "association à but non lucratif", type: "" },
  { terme: "de democratie", definition: "régime où le pouvoir émane du peuple", type: "" },
  { terme: "de dictatuur", definition: "régime autoritaire sans libertés politiques", type: "" },
  { terme: "de rechtvaardigheid", definition: "justice, idéal de ce qui est juste", type: "" },
  { terme: "de rechtbank", definition: "tribunal qui juge une affaire ; het gerecht désigne plutôt un plat ou le système judiciaire en général", type: "" },
  { terme: "de rechter", definition: "magistrat qui rend la justice", type: "" },
  { terme: "de advocaat", definition: "avocat qui défend un client", type: "" },
  { terme: "de straf", definition: "sanction prononcée par un tribunal", type: "" },
  { terme: "de boete", definition: "amende pécuniaire", type: "" },
  { terme: "het misdrijf", definition: "infraction punie par la loi pénale", type: "" },
  { terme: "het slachtoffer", definition: "victime d'un crime ou d'un accident", type: "" },
  { terme: "de getuige", definition: "témoin d'un fait ou d'un procès", type: "" },
  { terme: "het bewijs", definition: "élément de preuve devant un tribunal", type: "" },
  { terme: "het vermoeden van onschuld", definition: "présomption d'innocence jusqu'à condamnation", type: "" },
  { terme: "de macht", definition: "pouvoir politique ou autorité", type: "" },
  { terme: "de corruptie", definition: "corruption, abus de pouvoir pour un gain", type: "" },
  { terme: "het schandaal", definition: "scandale médiatique ou politique", type: "" },
  { terme: "de hervorming", definition: "réforme d'une loi ou d'une institution", type: "" },
  { terme: "het stembureau", definition: "bureau de vote le jour d'une élection", type: "" },
  { terme: "de opkomst", definition: "taux de participation à un scrutin", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "stemmen", definition: "voter lors d'une élection", type: "" },
  { terme: "verkiezen", definition: "élire un candidat ou un parti", type: "" },
  { terme: "zich kandidaat stellen", definition: "se porter candidat", type: "" },
  { terme: "zich onthouden", definition: "s'abstenir de voter", type: "" },
  { terme: "protesteren", definition: "manifester son désaccord publiquement", type: "" },
  { terme: "betogen", definition: "participer à une manifestation de rue", type: "" },
  { terme: "een petitie tekenen", definition: "signer une pétition", type: "" },
  { terme: "debatteren", definition: "débattre d'un sujet de société", type: "" },
  { terme: "overtuigen", definition: "convaincre quelqu'un de son argument", type: "" },
  { terme: "de wet respecteren", definition: "respecter la loi", type: "" },
  { terme: "overtreden", definition: "enfreindre une règle ou une loi", type: "" },
  { terme: "aangifte doen", definition: "porter plainte auprès de la police", type: "" },
  { terme: "getuigen", definition: "témoigner devant un tribunal", type: "" },
  { terme: "vrijspreken", definition: "acquitter un accusé", type: "" },
  { terme: "veroordelen", definition: "condamner par jugement", type: "" },
  // —— 20 expressions ——
  { terme: "het woord voeren", definition: "prendre la parole dans un débat ou une assemblée", type: "expression" },
  { terme: "twee maten en twee gewichten", definition: "appliquer deux poids deux mesures", type: "expression" },
  { terme: "zijn handen in onschuld wassen", definition: "refuser d'assumer une affaire (litt. se laver les mains en innocence)", type: "expression" },
  { terme: "een roepende in de woestijn", definition: "voix qui s'élève dans le désert, appel resté sans écho", type: "expression" },
  { terme: "het vuur aanwakkeren", definition: "attiser un conflit déjà vif", type: "expression" },
  { terme: "brood brood noemen en wijn wijn", definition: "appeler les choses par leur nom", type: "expression" },
  { terme: "de zondebok zijn", definition: "servir de bouc émissaire", type: "expression" },
  { terme: "een standpunt innemen", definition: "prendre position publiquement sur un sujet", type: "expression" },
  { terme: "van kamp veranderen", definition: "changer d'avis ou passer dans le camp adverse", type: "expression" },
  { terme: "voor de wet is iedereen gelijk", definition: "tous sont égaux devant la loi", type: "expression" },
  { terme: "wie zwijgt stemt toe", definition: "qui se tait consent (litt. qui se tait approuve)", type: "expression" },
  { terme: "de hand uitsteken", definition: "faire un geste de réconciliation", type: "expression" },
  { terme: "tot een vergelijk komen", definition: "aboutir à un compromis", type: "expression" },
  { terme: "de i's puntjes zetten", definition: "préciser les derniers détails sans ambiguïté", type: "expression" },
  { terme: "in hetzelfde schuitje zitten", definition: "partager la même situation difficile", type: "expression" },
  { terme: "alles bij het rechte eind houden", definition: "mener les choses de façon ordonnée et correcte", type: "expression" },
  { terme: "op de barricaden gaan", definition: "descendre dans la rue pour protester", type: "expression" },
  { terme: "een oogje dichtdoen", definition: "fermer les yeux sur une faute", type: "expression" },
  { terme: "zichzelf in de voet schieten", definition: "nuire à ses propres intérêts", type: "expression" },
  { terme: "alles over één kam scheren", definition: "tout mettre dans le même sac", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-06-societe-debats.xlsx"));