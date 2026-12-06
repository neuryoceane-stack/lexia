/**
 * Pack 11 — Sport & loisirs (langue por).
 * Portugais européen, Acordo Ortográfico. Noms avec l'article défini. Verbes à l'infinitif.
 */
import * as XLSX from "xlsx";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {{ terme: string; definition: string; type: string }[]} */
const rows = [
  // —— 65 mots du thème ——
  { terme: "o desporto", definition: "sport, activité physique pratiquée seule ou en équipe (au Brésil : esporte)", type: "" },
  { terme: "o atleta", definition: "athlète, sportif de haut niveau", type: "" },
  { terme: "o clube", definition: "club sportif auquel on adhère", type: "" },
  { terme: "o jogador", definition: "joueur d'un sport collectif ou d'un jeu", type: "" },
  { terme: "o treinador", definition: "entraîneur d'un sportif ou d'une équipe", type: "" },
  { terme: "o árbitro", definition: "arbitre qui fait respecter les règles du match", type: "" },
  { terme: "o adepto", definition: "supporter d'un club ; aussi partisan d'une idée", type: "" },
  { terme: "a claque", definition: "groupe organisé de supporters ; faux ami : une gifle se dit bofetada", type: "" },
  { terme: "o estádio", definition: "stade", type: "" },
  { terme: "o pavilhão", definition: "salle omnisports couverte", type: "" },
  { terme: "o relvado", definition: "pelouse d'un terrain de football", type: "" },
  { terme: "a bancada", definition: "tribune, gradins où s'assoient les spectateurs", type: "" },
  { terme: "o futebol", definition: "football, sport roi au Portugal", type: "" },
  { terme: "a bola", definition: "ballon ou balle de jeu", type: "" },
  { terme: "a baliza", definition: "cage de but au football ; faux ami : pas une balise", type: "" },
  { terme: "o guarda-redes", definition: "gardien de but", type: "" },
  { terme: "o golo", definition: "but marqué (au Brésil : gol)", type: "" },
  { terme: "o penálti", definition: "penalty, tir au but après une faute dans la surface", type: "" },
  { terme: "o fora de jogo", definition: "hors-jeu", type: "" },
  { terme: "o livre", definition: "coup franc ; un livre se dit livro", type: "" },
  { terme: "o cartão amarelo", definition: "carton jaune, avertissement de l'arbitre", type: "" },
  { terme: "o cartão vermelho", definition: "carton rouge, exclusion du terrain", type: "" },
  { terme: "o empate", definition: "match nul, égalité au score", type: "" },
  { terme: "a vitória", definition: "victoire", type: "" },
  { terme: "a derrota", definition: "défaite", type: "" },
  { terme: "o resultado", definition: "score final d'une rencontre", type: "" },
  { terme: "o campeonato", definition: "championnat", type: "" },
  { terme: "a taça", definition: "coupe, trophée ou compétition à élimination", type: "" },
  { terme: "o torneio", definition: "tournoi", type: "" },
  { terme: "a final", definition: "finale d'une compétition", type: "" },
  { terme: "a meia-final", definition: "demi-finale", type: "" },
  { terme: "o jogo", definition: "match ; veut aussi dire jeu", type: "" },
  { terme: "o adversário", definition: "adversaire, équipe ou joueur d'en face", type: "" },
  { terme: "o recorde", definition: "record, meilleure performance jamais réalisée", type: "" },
  { terme: "a medalha", definition: "médaille", type: "" },
  { terme: "o pódio", definition: "podium où montent les trois premiers", type: "" },
  { terme: "o campeão", definition: "champion, vainqueur d'une compétition", type: "" },
  { terme: "os Jogos Olímpicos", definition: "Jeux olympiques", type: "" },
  { terme: "a corrida", definition: "course à pied ; faux ami : une corrida se dit tourada", type: "" },
  { terme: "a maratona", definition: "marathon", type: "" },
  { terme: "o ciclismo", definition: "cyclisme", type: "" },
  { terme: "a natação", definition: "natation", type: "" },
  { terme: "a piscina", definition: "piscine", type: "" },
  { terme: "o surf", definition: "surf, très pratiqué sur la côte portugaise", type: "" },
  { terme: "a prancha", definition: "planche de surf ou de bodyboard", type: "" },
  { terme: "o ténis", definition: "tennis ; os ténis désigne aussi des baskets", type: "" },
  { terme: "a raquete", definition: "raquette", type: "" },
  { terme: "o atletismo", definition: "athlétisme", type: "" },
  { terme: "o andebol", definition: "handball", type: "" },
  { terme: "o treino", definition: "séance d'entraînement", type: "" },
  { terme: "o balneário", definition: "vestiaire d'un club ou d'un stade ; faux ami : rien à voir avec une station balnéaire", type: "" },
  { terme: "as sapatilhas", definition: "chaussures de sport", type: "" },
  { terme: "as chuteiras", definition: "chaussures de football à crampons", type: "" },
  { terme: "o equipamento", definition: "tenue d'une équipe : maillot, short et chaussettes", type: "" },
  { terme: "a lesão", definition: "blessure d'un sportif (entorse, claquage)", type: "" },
  { terme: "o prolongamento", definition: "prolongation après un match nul", type: "" },
  { terme: "os tempos livres", definition: "temps libre, loisirs", type: "" },
  { terme: "o passatempo", definition: "passe-temps, hobby", type: "" },
  { terme: "a caminhada", definition: "randonnée, longue marche", type: "" },
  { terme: "a pesca", definition: "pêche", type: "" },
  { terme: "a jardinagem", definition: "jardinage", type: "" },
  { terme: "o xadrez", definition: "échecs (le jeu)", type: "" },
  { terme: "os jogos de tabuleiro", definition: "jeux de société sur plateau", type: "" },
  { terme: "o baralho de cartas", definition: "jeu de cartes, le paquet", type: "" },
  { terme: "o parque de diversões", definition: "parc d'attractions", type: "" },
  // —— 15 verbes et locutions verbales ——
  { terme: "treinar", definition: "s'entraîner ; aussi entraîner une équipe", type: "" },
  { terme: "jogar", definition: "jouer à un sport ou à un jeu (jogar à bola, jogar xadrez)", type: "" },
  { terme: "ganhar", definition: "gagner un match ; aussi gagner de l'argent", type: "" },
  { terme: "perder", definition: "perdre un match ; aussi égarer un objet", type: "" },
  { terme: "empatar", definition: "faire match nul", type: "" },
  { terme: "marcar um golo", definition: "marquer un but", type: "" },
  { terme: "rematar", definition: "tirer au but ; veut aussi dire conclure", type: "" },
  { terme: "nadar", definition: "nager", type: "" },
  { terme: "andar de bicicleta", definition: "faire du vélo", type: "" },
  { terme: "fazer alongamentos", definition: "faire des étirements", type: "" },
  { terme: "lesionar-se", definition: "se blesser en faisant du sport", type: "" },
  { terme: "bater o recorde", definition: "battre le record", type: "" },
  { terme: "apitar", definition: "siffler, pour un arbitre ; aussi arbitrer un match", type: "" },
  { terme: "fazer batota", definition: "tricher à un jeu ou dans une partie", type: "" },
  { terme: "divertir-se", definition: "s'amuser", type: "" },
  // —— 20 expressions ——
  { terme: "pendurar as chuteiras", definition: "prendre sa retraite (litt. accrocher ses chaussures à crampons)", type: "expression" },
  { terme: "dar o pontapé de saída", definition: "lancer un projet, donner le coup d'envoi", type: "expression" },
  { terme: "atirar a toalha ao chão", definition: "abandonner, jeter l'éponge (litt. jeter la serviette par terre)", type: "expression" },
  { terme: "estar em jogo", definition: "être en jeu, être l'enjeu d'une situation", type: "expression" },
  { terme: "não ir à bola com alguém", definition: "ne pas pouvoir supporter quelqu'un (litt. ne pas aller au ballon avec quelqu'un)", type: "expression" },
  { terme: "jogar sujo", definition: "employer des moyens déloyaux", type: "expression" },
  { terme: "entrar com o pé direito", definition: "commencer du bon pied (litt. entrer du pied droit)", type: "expression" },
  { terme: "baixar os braços", definition: "renoncer, se décourager (litt. baisser les bras)", type: "expression" },
  { terme: "dar tudo por tudo", definition: "tout donner, faire le maximum", type: "expression" },
  { terme: "o importante é participar", definition: "l'essentiel n'est pas de gagner mais de prendre part", type: "expression" },
  { terme: "ser carta fora do baralho", definition: "ne plus compter, être mis à l'écart (litt. être une carte hors du paquet)", type: "expression" },
  { terme: "ter um ás na manga", definition: "garder un atout en réserve (litt. avoir un as dans la manche)", type: "expression" },
  { terme: "pôr as cartas na mesa", definition: "jouer cartes sur table, parler sans rien cacher", type: "expression" },
  { terme: "jogar pelo seguro", definition: "ne prendre aucun risque", type: "expression" },
  { terme: "quem não marca sofre", definition: "qui laisse passer sa chance le paie ensuite (litt. qui ne marque pas encaisse)", type: "expression" },
  { terme: "a bola é redonda", definition: "tout peut arriver jusqu'à la fin (litt. le ballon est rond)", type: "expression" },
  { terme: "chutar para canto", definition: "esquiver une question gênante (litt. dégager en corner)", type: "expression" },
  { terme: "suar a camisola", definition: "se donner à fond pour son équipe (litt. faire suer le maillot)", type: "expression" },
  { terme: "estar com a corda toda", definition: "être plein d'énergie, intarissable (litt. être remonté à fond)", type: "expression" },
  { terme: "bola para a frente", definition: "passons à autre chose, on n'en parle plus (litt. ballon vers l'avant)", type: "expression" },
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
XLSX.writeFile(wb, join(__dirname, "pack-11-sport-loisirs.xlsx"));
