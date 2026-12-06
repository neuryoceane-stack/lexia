/**
 * Pack 3 — Travail & carrière (langue pol).
 * Noms : genre en fin de définition. Verbes à l'infinitif imperfectif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "praca", definition: "activité exercée pour gagner sa vie, ou emploi (ż.)", type: "" },
  { terme: "zawód", definition: "métier appris et exercé (m.)", type: "" },
  { terme: "kariera", definition: "évolution professionnelle au fil des années (ż.)", type: "" },
  { terme: "stanowisko", definition: "poste occupé dans une entreprise (n.)", type: "" },
  { terme: "oferta pracy", definition: "annonce proposant un emploi (ż.)", type: "" },
  { terme: "ogłoszenie", definition: "texte publié pour faire connaître une offre (n.)", type: "" },
  { terme: "życiorys", definition: "CV qui résume le parcours d'une personne (m.)", type: "" },
  { terme: "list motywacyjny", definition: "lettre qui explique pourquoi on postule (m.)", type: "" },
  { terme: "rozmowa kwalifikacyjna", definition: "entretien d'embauche (ż.)", type: "" },
  { terme: "kandydat", definition: "personne qui postule à un emploi (m.)", type: "" },
  { terme: "rekrutacja", definition: "recherche et choix de nouveaux salariés (ż.)", type: "" },
  { terme: "umowa o pracę", definition: "contrat de travail signé avec l'employeur (ż.)", type: "" },
  { terme: "etat", definition: "poste de travail à temps plein, et non l'État (m.)", type: "" },
  { terme: "pensja", definition: "salaire mensuel, et non une pension de retraite (ż.)", type: "" },
  { terme: "wynagrodzenie", definition: "somme versée en échange d'un travail (n.)", type: "" },
  { terme: "premia", definition: "somme ajoutée au salaire pour récompenser (ż.)", type: "" },
  { terme: "podwyżka", definition: "hausse du salaire (ż.)", type: "" },
  { terme: "urlop", definition: "congé payé pour se reposer (m.)", type: "" },
  { terme: "zwolnienie lekarskie", definition: "arrêt de travail pour maladie (n.)", type: "" },
  { terme: "wymówienie", definition: "avis de fin de contrat donné par l'une des parties (n.)", type: "" },
  { terme: "emerytura", definition: "pension perçue après la vie active (ż.)", type: "" },
  { terme: "bezrobocie", definition: "situation d'un pays où beaucoup n'ont pas d'emploi (n.)", type: "" },
  { terme: "bezrobotny", definition: "personne sans emploi qui en cherche un (m.)", type: "" },
  { terme: "pracodawca", definition: "personne ou société qui emploie des salariés (m.)", type: "" },
  { terme: "pracownik", definition: "personne qui travaille pour un employeur (m.)", type: "" },
  { terme: "współpracownik", definition: "personne avec qui l'on travaille, et non un simple copain (m.)", type: "" },
  { terme: "szef", definition: "personne qui dirige l'équipe ou l'entreprise (m.)", type: "" },
  { terme: "kierownik", definition: "responsable d'un service ou d'un chantier (m.)", type: "" },
  { terme: "dyrektor", definition: "personne placée à la tête d'une grande structure (m.)", type: "" },
  { terme: "zespół", definition: "groupe de personnes qui travaillent ensemble (m.)", type: "" },
  { terme: "dział", definition: "service spécialisé au sein d'une entreprise (m.)", type: "" },
  { terme: "firma", definition: "entreprise commerciale, et non une ferme (ż.)", type: "" },
  { terme: "przedsiębiorstwo", definition: "organisation économique qui produit ou vend (n.)", type: "" },
  { terme: "biuro", definition: "lieu de travail administratif (n.)", type: "" },
  { terme: "spotkanie", definition: "rendez-vous entre collègues ou partenaires (n.)", type: "" },
  { terme: "zebranie", definition: "réunion formelle de nombreux participants (n.)", type: "" },
  { terme: "termin", definition: "date limite fixée pour rendre un travail (m.)", type: "" },
  { terme: "projekt", definition: "ensemble de tâches menées vers un objectif précis (m.)", type: "" },
  { terme: "zadanie", definition: "mission confiée à exécuter (n.)", type: "" },
  { terme: "obowiązek", definition: "ce qu'un salarié doit faire dans son poste (m.)", type: "" },
  { terme: "doświadczenie", definition: "savoir acquis par la pratique d'un métier (n.)", type: "" },
  { terme: "umiejętność", definition: "capacité acquise à réaliser une tâche (ż.)", type: "" },
  { terme: "kwalifikacje", definition: "diplômes et compétences exigés pour un poste (pl.)", type: "" },
  { terme: "staż", definition: "période d'essai encadrée en entreprise (m.)", type: "" },
  { terme: "praktyka", definition: "stage scolaire en entreprise, ou pratique d'un métier (ż.)", type: "" },
  { terme: "szkolenie", definition: "formation suivie pour apprendre de nouvelles méthodes (n.)", type: "" },
  { terme: "awans", definition: "passage à un poste ou à un grade supérieur (m.)", type: "" },
  { terme: "konkurencja", definition: "rivalité entre entreprises sur un même marché (ż.)", type: "" },
  { terme: "związek zawodowy", definition: "syndicat qui défend les salariés (m.)", type: "" },
  { terme: "strajk", definition: "arrêt collectif du travail pour protester (m.)", type: "" },
  { terme: "nadgodziny", definition: "heures faites au-delà du temps de travail normal (pl.)", type: "" },
  { terme: "zmiana", definition: "équipe qui travaille à un horaire donné, ou changement (ż.)", type: "" },
  { terme: "praca zdalna", definition: "travail effectué depuis son domicile (ż.)", type: "" },
  { terme: "działalność gospodarcza", definition: "activité d'une personne qui travaille à son compte (ż.)", type: "" },
  { terme: "klient", definition: "personne qui achète un produit ou un service (m.)", type: "" },
  { terme: "sekretarka", definition: "employée chargée du courrier et des rendez-vous (ż.)", type: "" },
  { terme: "księgowy", definition: "spécialiste qui tient les comptes d'une entreprise (m.)", type: "" },
  { terme: "wspólnik", definition: "associé qui détient une part de la société (m.)", type: "" },
  { terme: "dymisja", definition: "départ d'un poste présenté par écrit ou imposé (ż.)", type: "" },
  { terme: "okres próbny", definition: "temps initial pour évaluer un nouvel employé (m.)", type: "" },
  { terme: "umowa zlecenie", definition: "contrat de service sans lien de subordination (ż.)", type: "" },
  { terme: "pracownik fizyczny", definition: "ouvrier qui effectue un travail manuel (m.)", type: "" },
  { terme: "pracoholik", definition: "personne qui travaille sans arrêt (m.)", type: "" },
  { terme: "wypalenie zawodowe", definition: "épuisement dû à un excès de stress au travail (n.)", type: "" },
  { terme: "ambicja", definition: "désir de réussir et d'évoluer dans sa carrière (ż.)", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "zatrudniać", definition: "engager un salarié (dokonany : zatrudnić)", type: "" },
  { terme: "zwalniać", definition: "mettre fin au contrat d'un salarié (dokonany : zwolnić)", type: "" },
  { terme: "rezygnować", definition: "quitter son poste de sa propre décision (dokonany : zrezygnować)", type: "" },
  { terme: "ubiegać się o pracę", definition: "poser sa candidature à un emploi", type: "" },
  { terme: "negocjować", definition: "discuter pour obtenir de meilleures conditions (dokonany : wynegocjować)", type: "" },
  { terme: "zarabiać", definition: "gagner de l'argent grâce à son travail (dokonany : zarobić)", type: "" },
  { terme: "współpracować", definition: "travailler en commun avec d'autres personnes", type: "" },
  { terme: "umawiać się na rozmowę", definition: "fixer un entretien avec un recruteur (dokonany : umówić się na rozmowę)", type: "" },
  { terme: "szkolić się", definition: "se former pour progresser dans son métier (dokonany : wyszkolić się)", type: "" },
  { terme: "przechodzić na emeryturę", definition: "cesser son activité à l'âge de la retraite (dokonany : przejść na emeryturę)", type: "" },
  { terme: "brać urlop", definition: "prendre ses jours de congé (dokonany : wziąć urlop)", type: "" },
  { terme: "wykonywać", definition: "accomplir une tâche ou un métier (dokonany : wykonać)", type: "" },
  { terme: "zarządzać", definition: "diriger une équipe ou une entreprise", type: "" },
  { terme: "dotrzymywać terminu", definition: "rendre le travail à la date promise (dokonany : dotrzymać terminu)", type: "" },
  { terme: "składać wymówienie", definition: "annoncer par écrit que l'on quitte son emploi (dokonany : złożyć wymówienie)", type: "" },
  // —— 20 expressions ——
  { terme: "kuć żelazo, póki gorące", definition: "agir sans attendre, tant que l'occasion est favorable (litt. battre le fer tant qu'il est chaud)", type: "expression" },
  { terme: "praca nie zając, nie ucieknie", definition: "le travail peut attendre un peu, il ne s'enfuira pas (litt. le travail n'est pas un lièvre)", type: "expression" },
  { terme: "bez pracy nie ma kołaczy", definition: "sans effort, pas de récompense (litt. sans travail, pas de gâteaux)", type: "expression" },
  { terme: "wziąć sprawy w swoje ręce", definition: "prendre une affaire en charge soi-même (litt. prendre les choses dans ses mains)", type: "expression" },
  { terme: "harować jak wół", definition: "travailler très dur, sans relâche (litt. trimer comme un bœuf)", type: "expression" },
  { terme: "pracować w pocie czoła", definition: "travailler en faisant de gros efforts (litt. à la sueur de son front)", type: "expression" },
  { terme: "znać coś od podszewki", definition: "connaître une chose dans ses moindres détails (litt. la connaître de la doublure)", type: "expression" },
  { terme: "mieć pełne ręce roboty", definition: "être débordé de travail (litt. avoir les mains pleines d'ouvrage)", type: "expression" },
  { terme: "trzymać rękę na pulsie", definition: "suivre de près l'évolution d'une affaire (litt. garder la main sur le pouls)", type: "expression" },
  { terme: "robić coś na pół gwizdka", definition: "travailler sans conviction, à moitié (litt. faire à demi-sifflet)", type: "expression" },
  { terme: "co dwie głowy, to nie jedna", definition: "à plusieurs on trouve de meilleures idées (litt. deux têtes valent mieux qu'une)", type: "expression" },
  { terme: "jak sobie pościelisz, tak się wyśpisz", definition: "chacun subit les conséquences de ses actes (litt. tel lit fait, tel sommeil)", type: "expression" },
  { terme: "nie święci garnki lepią", definition: "les tâches les plus dures sont faites par de simples gens (litt. ce ne sont pas les saints qui modèlent les pots)", type: "expression" },
  { terme: "gdzie kucharek sześć, tam nie ma co jeść", definition: "trop de monde à la tâche gâche le résultat (litt. avec six cuisinières, rien à manger)", type: "expression" },
  { terme: "kto rano wstaje, temu Pan Bóg daje", definition: "se lever tôt porte bonheur et profit", type: "expression" },
  { terme: "zakasać rękawy", definition: "se mettre au travail avec ardeur (litt. retrousser ses manches)", type: "expression" },
  { terme: "wyjść z opałów obronną ręką", definition: "se sortir d'une passe difficile sans dommage (litt. sortir des ennuis la main protectrice)", type: "expression" },
  { terme: "mieć dwie lewe ręce", definition: "être très maladroit de ses mains (litt. avoir deux mains gauches)", type: "expression" },
  { terme: "złota rączka", definition: "personne habile à tout réparer (litt. petite main en or)", type: "expression" },
  { terme: "załatwić coś po znajomości", definition: "obtenir un avantage grâce à ses relations (litt. régler quelque chose par connaissance)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-03-travail-carriere.xlsx"));
