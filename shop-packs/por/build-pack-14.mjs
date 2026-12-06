/**
 * Pack 14 — Relations & émotions (langue por).
 * Portugais européen, Acordo Ortográfico. Noms avec l'article défini. Verbes à l'infinitif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "a família", definition: "famille", type: "" },
  { terme: "os pais", definition: "les parents, le père et la mère ; faux ami : les autres membres de la famille se disent parentes", type: "" },
  { terme: "o pai", definition: "père", type: "" },
  { terme: "a mãe", definition: "mère", type: "" },
  { terme: "o filho", definition: "fils ; au pluriel, os filhos : les enfants d'un couple", type: "" },
  { terme: "a filha", definition: "fille, par rapport à ses parents", type: "" },
  { terme: "o irmão", definition: "frère", type: "" },
  { terme: "a irmã", definition: "sœur", type: "" },
  { terme: "os avós", definition: "grands-parents ; o avô : grand-père, a avó : grand-mère", type: "" },
  { terme: "o tio", definition: "oncle ; a tia : tante", type: "" },
  { terme: "o primo", definition: "cousin ; a prima : cousine", type: "" },
  { terme: "o sobrinho", definition: "neveu ; a sobrinha : nièce", type: "" },
  { terme: "os parentes", definition: "membres de la famille au sens large ; faux ami : pas le père et la mère (os pais)", type: "" },
  { terme: "o marido", definition: "mari", type: "" },
  { terme: "a mulher", definition: "femme ; aussi épouse", type: "" },
  { terme: "o namorado", definition: "petit ami, copain ; a namorada : petite amie", type: "" },
  { terme: "o casal", definition: "couple", type: "" },
  { terme: "o casamento", definition: "mariage, union et cérémonie", type: "" },
  { terme: "o divórcio", definition: "divorce", type: "" },
  { terme: "os sogros", definition: "beaux-parents, parents du conjoint", type: "" },
  { terme: "o padrinho", definition: "parrain ; a madrinha : marraine", type: "" },
  { terme: "o bebé", definition: "bébé (au Brésil, bebê)", type: "" },
  { terme: "o apelido", definition: "nom de famille ; faux ami : un surnom se dit alcunha", type: "" },
  { terme: "a alcunha", definition: "surnom, sobriquet", type: "" },
  { terme: "o amigo", definition: "ami", type: "" },
  { terme: "a amizade", definition: "amitié", type: "" },
  { terme: "o conhecido", definition: "connaissance, personne que l'on connaît sans être proche", type: "" },
  { terme: "o amor", definition: "amour", type: "" },
  { terme: "a paixão", definition: "passion amoureuse ; aussi grand enthousiasme", type: "" },
  { terme: "o ciúme", definition: "jalousie amoureuse ; on dit souvent os ciúmes", type: "" },
  { terme: "a inveja", definition: "envie, jalousie devant le bien d'autrui", type: "" },
  { terme: "a confiança", definition: "confiance", type: "" },
  { terme: "a traição", definition: "trahison ; aussi infidélité", type: "" },
  { terme: "a saudade", definition: "manque mêlé de nostalgie pour une personne, un lieu ou une époque", type: "" },
  { terme: "a alegria", definition: "joie", type: "" },
  { terme: "a felicidade", definition: "bonheur", type: "" },
  { terme: "a tristeza", definition: "tristesse", type: "" },
  { terme: "a raiva", definition: "rage, colère ; aussi la rage, maladie", type: "" },
  { terme: "o medo", definition: "peur", type: "" },
  { terme: "a vergonha", definition: "honte ; aussi timidité (ter vergonha : être timide)", type: "" },
  { terme: "o orgulho", definition: "fierté ; aussi orgueil", type: "" },
  { terme: "a solidão", definition: "solitude", type: "" },
  { terme: "a ansiedade", definition: "anxiété", type: "" },
  { terme: "o desgosto", definition: "chagrin, peine ; faux ami : le dégoût se dit nojo", type: "" },
  { terme: "o nojo", definition: "dégoût, répulsion", type: "" },
  { terme: "a esperança", definition: "espoir, espérance", type: "" },
  { terme: "a culpa", definition: "faute, culpabilité (a culpa é minha : c'est ma faute)", type: "" },
  { terme: "o carinho", definition: "tendresse, affection", type: "" },
  { terme: "o abraço", definition: "accolade, étreinte ; aussi formule pour finir un message amical", type: "" },
  { terme: "o beijo", definition: "bisou, baiser", type: "" },
  { terme: "a discussão", definition: "dispute, échange vif ; aussi discussion", type: "" },
  { terme: "a zanga", definition: "brouille, fâcherie", type: "" },
  { terme: "o perdão", definition: "pardon", type: "" },
  { terme: "o sentimento", definition: "sentiment", type: "" },
  { terme: "a emoção", definition: "émotion", type: "" },
  { terme: "o humor", definition: "humeur (estar de bom humor) ; aussi humour", type: "" },
  { terme: "a lágrima", definition: "larme", type: "" },
  { terme: "o sorriso", definition: "sourire", type: "" },
  { terme: "o feitio", definition: "caractère, tempérament (ter mau feitio : avoir mauvais caractère)", type: "" },
  { terme: "nervoso", definition: "nerveux, anxieux ; aussi énervé", type: "" },
  { terme: "envergonhado", definition: "gêné, honteux ; aussi timide", type: "" },
  { terme: "zangado", definition: "fâché, en colère", type: "" },
  { terme: "apaixonado", definition: "amoureux", type: "" },
  { terme: "ciumento", definition: "jaloux, en amour", type: "" },
  { terme: "simpático", definition: "aimable, sympathique", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "amar", definition: "aimer d'amour", type: "" },
  { terme: "gostar de", definition: "aimer bien, apprécier ; toujours suivi de de", type: "" },
  { terme: "namorar", definition: "sortir avec quelqu'un, être en couple", type: "" },
  { terme: "apaixonar-se", definition: "tomber amoureux", type: "" },
  { terme: "casar-se", definition: "se marier", type: "" },
  { terme: "divorciar-se", definition: "divorcer", type: "" },
  { terme: "zangar-se", definition: "se fâcher, se brouiller", type: "" },
  { terme: "fazer as pazes", definition: "se réconcilier (litt. faire les paix)", type: "" },
  { terme: "perdoar", definition: "pardonner", type: "" },
  { terme: "confiar em", definition: "faire confiance à", type: "" },
  { terme: "ter saudades de", definition: "regretter l'absence de quelqu'un, s'ennuyer de (tenho saudades tuas : tu me manques)", type: "" },
  { terme: "chorar", definition: "pleurer", type: "" },
  { terme: "abraçar", definition: "serrer dans ses bras", type: "" },
  { terme: "preocupar-se", definition: "s'inquiéter, se faire du souci", type: "" },
  { terme: "dar-se bem com", definition: "bien s'entendre avec quelqu'un", type: "" },
  // —— 20 expressions ——
  { terme: "ser a cara chapada de", definition: "être le portrait craché de quelqu'un (litt. être le visage plaqué de)", type: "expression" },
  { terme: "filho de peixe sabe nadar", definition: "tel père, tel fils (litt. le fils du poisson sait nager)", type: "expression" },
  { terme: "diz-me com quem andas, dir-te-ei quem és", definition: "on juge quelqu'un d'après ses fréquentations (litt. dis-moi avec qui tu marches, je te dirai qui tu es)", type: "expression" },
  { terme: "longe da vista, longe do coração", definition: "loin des yeux, loin du cœur", type: "expression" },
  { terme: "quem o feio ama, bonito lhe parece", definition: "l'amour rend aveugle (litt. qui aime le laid le trouve beau)", type: "expression" },
  { terme: "amor com amor se paga", definition: "on rend l'affection qu'on reçoit (litt. l'amour se paie avec l'amour)", type: "expression" },
  { terme: "os amigos são para as ocasiões", definition: "c'est dans le besoin qu'on reconnaît ses amis (litt. les amis sont pour les occasions)", type: "expression" },
  { terme: "ter um fraquinho por alguém", definition: "avoir un faible pour quelqu'un", type: "expression" },
  { terme: "estar nas suas sete quintas", definition: "être comme un poisson dans l'eau, aux anges (litt. être dans ses sept domaines)", type: "expression" },
  { terme: "ficar sem pinga de sangue", definition: "rester blême, être saisi de peur ou de choc (litt. ne plus avoir une goutte de sang)", type: "expression" },
  { terme: "ir aos arames", definition: "sortir de ses gonds, s'emporter (litt. aller aux fils de fer)", type: "expression" },
  { terme: "chorar baba e ranho", definition: "pleurer toutes les larmes de son corps (litt. pleurer bave et morve)", type: "expression" },
  { terme: "levar com os pés", definition: "se faire larguer par son copain ou sa copine (litt. recevoir les pieds)", type: "expression" },
  { terme: "morrer de amores por", definition: "être fou amoureux de quelqu'un (litt. mourir d'amours pour)", type: "expression" },
  { terme: "roer-se de inveja", definition: "crever de jalousie (litt. se ronger d'envie)", type: "expression" },
  { terme: "ter o coração ao pé da boca", definition: "dire tout ce qu'on ressent, sans filtre (litt. avoir le cœur près de la bouche)", type: "expression" },
  { terme: "ser como o cão e o gato", definition: "s'entendre comme chien et chat", type: "expression" },
  { terme: "mais vale só do que mal acompanhado", definition: "mieux vaut être seul que mal accompagné", type: "expression" },
  { terme: "estar com o coração nas mãos", definition: "être mort d'inquiétude (litt. avoir le cœur dans les mains)", type: "expression" },
  { terme: "ter o rei na barriga", definition: "se croire supérieur aux autres (litt. avoir le roi dans le ventre)", type: "expression" },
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
