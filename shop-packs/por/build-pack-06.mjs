/**
 * Pack 6 — Société & débats (langue por).
 * Portugais européen, Acordo Ortográfico. Noms avec l'article défini. Verbes à l'infinitif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "a sociedade", definition: "société, ensemble des personnes qui vivent ensemble", type: "" },
  { terme: "o cidadão", definition: "citoyen", type: "" },
  { terme: "a cidadania", definition: "citoyenneté", type: "" },
  { terme: "a democracia", definition: "démocratie", type: "" },
  { terme: "a ditadura", definition: "dictature", type: "" },
  { terme: "o 25 de Abril", definition: "révolution des Œillets de 1974, qui mit fin à la dictature au Portugal", type: "" },
  { terme: "a república", definition: "république", type: "" },
  { terme: "a Constituição", definition: "Constitution, texte fondamental d'un État", type: "" },
  { terme: "a lei", definition: "loi", type: "" },
  { terme: "o direito", definition: "droit, prérogative reconnue ; aussi la discipline juridique", type: "" },
  { terme: "os direitos humanos", definition: "droits de l'homme", type: "" },
  { terme: "o dever", definition: "devoir, obligation morale ou civique", type: "" },
  { terme: "a liberdade de expressão", definition: "liberté d'expression", type: "" },
  { terme: "a igualdade", definition: "égalité", type: "" },
  { terme: "a desigualdade", definition: "inégalité", type: "" },
  { terme: "a igualdade de género", definition: "égalité entre les femmes et les hommes", type: "" },
  { terme: "a discriminação", definition: "discrimination", type: "" },
  { terme: "o racismo", definition: "racisme", type: "" },
  { terme: "o preconceito", definition: "préjugé", type: "" },
  { terme: "o feminismo", definition: "féminisme", type: "" },
  { terme: "a pobreza", definition: "pauvreté", type: "" },
  { terme: "a imigração", definition: "immigration", type: "" },
  { terme: "o imigrante", definition: "immigré", type: "" },
  { terme: "o emigrante", definition: "émigré, personne qui a quitté son pays pour vivre ailleurs", type: "" },
  { terme: "o refugiado", definition: "réfugié", type: "" },
  { terme: "a integração", definition: "intégration dans la société", type: "" },
  { terme: "a eleição", definition: "élection", type: "" },
  { terme: "as eleições legislativas", definition: "élections législatives, qui désignent les députés", type: "" },
  { terme: "o voto", definition: "vote, suffrage", type: "" },
  { terme: "o eleitor", definition: "électeur", type: "" },
  { terme: "a abstenção", definition: "abstention", type: "" },
  { terme: "o boletim de voto", definition: "bulletin de vote", type: "" },
  { terme: "a urna", definition: "urne électorale", type: "" },
  { terme: "a campanha eleitoral", definition: "campagne électorale", type: "" },
  { terme: "o candidato", definition: "candidat à une élection", type: "" },
  { terme: "o partido político", definition: "parti politique", type: "" },
  { terme: "a esquerda", definition: "la gauche en politique ; aussi la main gauche", type: "" },
  { terme: "a direita", definition: "la droite en politique ; aussi la main droite", type: "" },
  { terme: "o governo", definition: "gouvernement", type: "" },
  { terme: "o primeiro-ministro", definition: "Premier ministre, chef du gouvernement", type: "" },
  { terme: "o Presidente da República", definition: "président de la République, chef de l'État", type: "" },
  { terme: "a Assembleia da República", definition: "Parlement portugais, à une seule chambre", type: "" },
  { terme: "o deputado", definition: "député", type: "" },
  { terme: "o ministro", definition: "ministre", type: "" },
  { terme: "a câmara municipal", definition: "mairie, conseil municipal ; câmara n'est pas une chambre à coucher (quarto)", type: "" },
  { terme: "o presidente da câmara", definition: "maire", type: "" },
  { terme: "o debate", definition: "débat", type: "" },
  { terme: "a opinião", definition: "opinion, avis", type: "" },
  { terme: "o ponto de vista", definition: "point de vue", type: "" },
  { terme: "o argumento", definition: "argument", type: "" },
  { terme: "a manifestação", definition: "manifestation dans la rue", type: "" },
  { terme: "o manifestante", definition: "manifestant", type: "" },
  { terme: "o protesto", definition: "protestation", type: "" },
  { terme: "a petição", definition: "pétition", type: "" },
  { terme: "o referendo", definition: "référendum", type: "" },
  { terme: "a justiça", definition: "justice", type: "" },
  { terme: "o tribunal", definition: "tribunal", type: "" },
  { terme: "o juiz", definition: "juge", type: "" },
  { terme: "a corrupção", definition: "corruption", type: "" },
  { terme: "os impostos", definition: "impôts", type: "" },
  { terme: "a segurança social", definition: "sécurité sociale", type: "" },
  { terme: "a violência doméstica", definition: "violences au sein du couple ou de la famille", type: "" },
  { terme: "a maioria", definition: "majorité", type: "" },
  { terme: "a minoria", definition: "minorité", type: "" },
  { terme: "o consenso", definition: "consensus, accord général", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "votar", definition: "voter", type: "" },
  { terme: "eleger", definition: "élire", type: "" },
  { terme: "debater", definition: "débattre", type: "" },
  { terme: "defender", definition: "défendre une idée ou une personne", type: "" },
  { terme: "argumentar", definition: "argumenter", type: "" },
  { terme: "concordar", definition: "être d'accord (concordar com)", type: "" },
  { terme: "discordar", definition: "ne pas être d'accord, être en désaccord", type: "" },
  { terme: "convencer", definition: "convaincre", type: "" },
  { terme: "manifestar-se", definition: "manifester, descendre dans la rue", type: "" },
  { terme: "reivindicar", definition: "revendiquer", type: "" },
  { terme: "governar", definition: "gouverner", type: "" },
  { terme: "aprovar uma lei", definition: "adopter une loi", type: "" },
  { terme: "abster-se", definition: "s'abstenir, ne pas voter", type: "" },
  { terme: "lutar por", definition: "se battre pour une cause", type: "" },
  { terme: "exigir", definition: "exiger", type: "" },
  // —— 20 expressions ——
  { terme: "não ter papas na língua", definition: "ne pas mâcher ses mots (litt. ne pas avoir de bouillie sur la langue)", type: "expression" },
  { terme: "dar o braço a torcer", definition: "reconnaître qu'on a tort, céder (litt. donner le bras à tordre)", type: "expression" },
  { terme: "olho por olho, dente por dente", definition: "œil pour œil, dent pour dent", type: "expression" },
  { terme: "cada cabeça, sua sentença", definition: "autant de têtes, autant d'avis", type: "expression" },
  { terme: "a união faz a força", definition: "l'union fait la force", type: "expression" },
  { terme: "a voz do povo é a voz de Deus", definition: "l'avis du peuple a toujours raison (litt. la voix du peuple est la voix de Dieu)", type: "expression" },
  { terme: "puxar a brasa à sua sardinha", definition: "tirer la couverture à soi (litt. tirer la braise vers sa sardine)", type: "expression" },
  { terme: "quem cala consente", definition: "qui ne dit mot consent", type: "expression" },
  { terme: "tapar o sol com a peneira", definition: "nier l'évidence (litt. cacher le soleil avec un tamis)", type: "expression" },
  { terme: "fazer vista grossa", definition: "fermer les yeux sur quelque chose (litt. faire la vue épaisse)", type: "expression" },
  { terme: "dar a volta ao texto", definition: "retourner la situation à son avantage", type: "expression" },
  { terme: "bater o pé", definition: "s'obstiner, tenir tête (litt. taper du pied)", type: "expression" },
  { terme: "ficar em cima do muro", definition: "ne pas prendre parti (litt. rester sur le mur)", type: "expression" },
  { terme: "ir contra a corrente", definition: "aller à contre-courant de l'opinion générale", type: "expression" },
  { terme: "pôr os pontos nos is", definition: "mettre les points sur les i", type: "expression" },
  { terme: "o fim justifica os meios", definition: "la fin justifie les moyens", type: "expression" },
  { terme: "nem oito nem oitenta", definition: "refuser les positions extrêmes (litt. ni huit ni quatre-vingts)", type: "expression" },
  { terme: "cortar o mal pela raiz", definition: "couper le mal à la racine", type: "expression" },
  { terme: "dar uma no cravo e outra na ferradura", definition: "ménager la chèvre et le chou (litt. un coup sur le clou, un autre sur le fer)", type: "expression" },
  { terme: "em Roma, sê romano", definition: "à Rome, fais comme les Romains", type: "expression" },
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
