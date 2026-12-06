/**
 * Pack 4 — Médias & réseaux sociaux (langue por).
 * Portugais européen, Acordo Ortográfico. Noms avec l'article défini. Verbes à l'infinitif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "a comunicação social", definition: "ensemble des médias : presse, radio, télévision", type: "" },
  { terme: "a imprensa", definition: "presse écrite", type: "" },
  { terme: "o jornal", definition: "journal imprimé ou en ligne", type: "" },
  { terme: "o diário", definition: "quotidien ; désigne aussi un journal intime", type: "" },
  { terme: "o semanário", definition: "hebdomadaire d'information", type: "" },
  { terme: "a revista", definition: "magazine illustré", type: "" },
  { terme: "o jornalista", definition: "journaliste", type: "" },
  { terme: "o repórter", definition: "reporter envoyé sur le terrain", type: "" },
  { terme: "a reportagem", definition: "reportage", type: "" },
  { terme: "a notícia", definition: "nouvelle, information sur un fait récent", type: "" },
  { terme: "as notícias de última hora", definition: "informations de dernière minute", type: "" },
  { terme: "o telejornal", definition: "journal télévisé", type: "" },
  { terme: "a manchete", definition: "gros titre de la une", type: "" },
  { terme: "a primeira página", definition: "première page d'un journal, la une", type: "" },
  { terme: "o editorial", definition: "éditorial, article qui engage la rédaction", type: "" },
  { terme: "a crónica", definition: "chronique régulière d'un auteur", type: "" },
  { terme: "o correspondente", definition: "journaliste en poste à l'étranger", type: "" },
  { terme: "a fonte", definition: "source d'une information", type: "" },
  { terme: "a agência noticiosa", definition: "agence de presse", type: "" },
  { terme: "a transmissão em direto", definition: "diffusion en direct", type: "" },
  { terme: "o canal", definition: "chaîne de télévision", type: "" },
  { terme: "a estação de rádio", definition: "station de radio", type: "" },
  { terme: "o ouvinte", definition: "auditeur de la radio", type: "" },
  { terme: "o leitor", definition: "lecteur d'un journal", type: "" },
  { terme: "a audiência", definition: "nombre de personnes qui suivent un programme", type: "" },
  { terme: "o apresentador", definition: "présentateur d'une émission", type: "" },
  { terme: "o horário nobre", definition: "heure de grande écoute, prime time", type: "" },
  { terme: "a publicidade", definition: "publicité", type: "" },
  { terme: "a imprensa cor-de-rosa", definition: "presse people (litt. presse rose)", type: "" },
  { terme: "a rede social", definition: "réseau social", type: "" },
  { terme: "a plataforma", definition: "plateforme en ligne", type: "" },
  { terme: "a aplicação", definition: "application mobile (au Portugal ; aplicativo au Brésil)", type: "" },
  { terme: "o perfil", definition: "profil d'un compte", type: "" },
  { terme: "a conta", definition: "compte en ligne ; désigne aussi l'addition", type: "" },
  { terme: "o utilizador", definition: "utilisateur (au Portugal ; usuário au Brésil)", type: "" },
  { terme: "a palavra-passe", definition: "mot de passe", type: "" },
  { terme: "a publicação", definition: "publication, post", type: "" },
  { terme: "a partilha", definition: "partage d'un contenu", type: "" },
  { terme: "o gosto", definition: "mention j'aime sur un réseau social ; aussi le goût", type: "" },
  { terme: "o comentário", definition: "commentaire sous une publication", type: "" },
  { terme: "o seguidor", definition: "abonné à un compte, follower", type: "" },
  { terme: "o influenciador", definition: "influenceur", type: "" },
  { terme: "o criador de conteúdos", definition: "créateur de contenu", type: "" },
  { terme: "a mensagem privada", definition: "message privé", type: "" },
  { terme: "a ligação", definition: "lien vers une page ; aussi un appel téléphonique", type: "" },
  { terme: "o ecrã", definition: "écran (au Portugal ; tela au Brésil)", type: "" },
  { terme: "o telemóvel", definition: "téléphone portable (au Portugal ; celular au Brésil)", type: "" },
  { terme: "a notificação", definition: "notification", type: "" },
  { terme: "o algoritmo", definition: "algorithme qui trie ce que l'on voit", type: "" },
  { terme: "a desinformação", definition: "désinformation", type: "" },
  { terme: "as notícias falsas", definition: "fausses informations, fake news", type: "" },
  { terme: "o boato", definition: "rumeur", type: "" },
  { terme: "a verificação de factos", definition: "vérification des faits, fact-checking", type: "" },
  { terme: "a censura", definition: "censure", type: "" },
  { terme: "a liberdade de imprensa", definition: "liberté de la presse", type: "" },
  { terme: "a privacidade", definition: "protection de la vie privée", type: "" },
  { terme: "o ciberbullying", definition: "cyberharcèlement", type: "" },
  { terme: "o discurso de ódio", definition: "discours de haine", type: "" },
  { terme: "a assinatura", definition: "abonnement à un journal ou un service ; aussi la signature", type: "" },
  { terme: "o podcast", definition: "émission audio à écouter à la demande", type: "" },
  { terme: "a legenda", definition: "sous-titre d'une vidéo, légende d'une photo ; pas un récit légendaire", type: "" },
  { terme: "a captura de ecrã", definition: "capture d'écran", type: "" },
  { terme: "o motor de pesquisa", definition: "moteur de recherche", type: "" },
  { terme: "a tendência", definition: "tendance du moment", type: "" },
  { terme: "a polémica", definition: "polémique, controverse", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "publicar", definition: "publier", type: "" },
  { terme: "partilhar", definition: "partager un contenu (au Portugal ; compartilhar au Brésil)", type: "" },
  { terme: "seguir", definition: "suivre un compte", type: "" },
  { terme: "deixar de seguir", definition: "se désabonner d'un compte", type: "" },
  { terme: "comentar", definition: "commenter", type: "" },
  { terme: "carregar", definition: "mettre en ligne ; aussi appuyer sur un bouton, recharger", type: "" },
  { terme: "descarregar", definition: "télécharger un fichier", type: "" },
  { terme: "assistir", definition: "regarder un programme (assistir a) ; ne veut pas dire aider", type: "" },
  { terme: "noticiar", definition: "rapporter un fait dans les médias", type: "" },
  { terme: "desmentir", definition: "démentir une information", type: "" },
  { terme: "denunciar", definition: "signaler un contenu ; aussi dénoncer", type: "" },
  { terme: "bloquear", definition: "bloquer un compte", type: "" },
  { terme: "gravar", definition: "enregistrer un son ou une vidéo ; pas graver", type: "" },
  { terme: "apagar", definition: "supprimer, effacer ; aussi éteindre ; pas apaiser", type: "" },
  { terme: "tornar-se viral", definition: "devenir viral, se propager très vite en ligne", type: "" },
  // —— 20 expressions ——
  { terme: "dar que falar", definition: "faire beaucoup parler de soi", type: "expression" },
  { terme: "estar na berra", definition: "être très à la mode", type: "expression" },
  { terme: "andar nas bocas do mundo", definition: "être sur toutes les lèvres (litt. être dans les bouches du monde)", type: "expression" },
  { terme: "histórias da carochinha", definition: "histoires à dormir debout (litt. histoires de la petite blatte)", type: "expression" },
  { terme: "quem conta um conto acrescenta um ponto", definition: "chaque récit enjolive les faits (litt. qui raconte un conte ajoute un point)", type: "expression" },
  { terme: "ver para crer", definition: "il faut le voir pour le croire", type: "expression" },
  { terme: "uma imagem vale mais do que mil palavras", definition: "une image en dit plus qu'un long discours", type: "expression" },
  { terme: "meter o bedelho", definition: "mettre son grain de sel sans y être invité", type: "expression" },
  { terme: "ir na conversa", definition: "se laisser embobiner par de belles paroles", type: "expression" },
  { terme: "dar com a língua nos dentes", definition: "vendre la mèche (litt. taper la langue contre les dents)", type: "expression" },
  { terme: "ficar de boca aberta", definition: "rester bouche bée", type: "expression" },
  { terme: "estar a par", definition: "être au courant de ce qui se passe", type: "expression" },
  { terme: "cair que nem um patinho", definition: "tomber dans le panneau (litt. tomber comme un caneton)", type: "expression" },
  { terme: "conversa fiada", definition: "paroles en l'air, bavardage sans fond", type: "expression" },
  { terme: "falar pelos cotovelos", definition: "être un moulin à paroles (litt. parler par les coudes)", type: "expression" },
  { terme: "lavar a roupa suja", definition: "régler ses comptes en public (litt. laver le linge sale)", type: "expression" },
  { terme: "de boca em boca", definition: "de bouche à oreille", type: "expression" },
  { terme: "espalhar-se como rastilho de pólvora", definition: "se répandre comme une traînée de poudre", type: "expression" },
  { terme: "fazer ouvidos de mercador", definition: "faire la sourde oreille (litt. faire des oreilles de marchand)", type: "expression" },
  { terme: "dizer cobras e lagartos", definition: "dire pis que pendre de quelqu'un (litt. dire serpents et lézards)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-04-medias-reseaux.xlsx"));
