const go = document.getElementById("go");
const boxTable = document.getElementById("box-tabuleiro");
const acoes = document.getElementById("acoes");
const inputs = document.querySelectorAll("input.input-box");

const jogador1 = document.getElementById("player1");
const jogador2 = document.getElementById("player2");
const jogadorVez = document.getElementById("jogadorVez");

let jogadorAtual = Math.floor(Math.random() * 2);
let jogoEncerrado = false;

go.addEventListener("click", iniciarJogo);

function iniciarJogo() {
  const nomePlayer1 = document
    .querySelector('input[name="name1"]')
    .value.trim();
  const nomePlayer2 = document
    .querySelector('input[name="name2"]')
    .value.trim();

  if (nomePlayer1 === "" || nomePlayer2 === "") {
    alert("Informe o nome dos dois jogadores.");
    return;
  }

  exibirPlayers(nomePlayer1, nomePlayer2);
  criandoTabuleiro();
  criarBotaoReiniciar();

  inputs[0].value = "";
  inputs[1].value = "";
}

function exibirPlayers(player1, player2) {
  jogador1.innerText = player1 + " (O)";
  jogador2.innerText = player2 + " (X)";

  if (jogadorAtual === 1) {
    jogadorVez.innerText = "Vez de: " + player1 + " (O)";
  } else {
    jogadorVez.innerText = "Vez de: " + player2 + " (X)";
  }
}

function criandoLinhas(inicio) {
  const tr = document.createElement("tr");

  for (let i = 0; i < 3; i++) {
    const td = document.createElement("td");
    td.className = "check";
    td.id = "c" + (inicio + i);
    tr.appendChild(td);
  }
  return tr;
}

function criandoTabuleiro() {
  if (boxTable.children.length > 0) {
    return;
  }

  const table = document.createElement("table");
  table.id = "tabelaVelha";

  table.appendChild(criandoLinhas(1));
  table.appendChild(criandoLinhas(4));
  table.appendChild(criandoLinhas(7));
  table.addEventListener("click", marcar);
  boxTable.appendChild(table);
}

function criarBotaoReiniciar() {
  if (document.getElementById("tryAgain")) {
    return;
  }

  const btnAgain = document.createElement("button");

  btnAgain.innerText = "Jogar Novamente";
  btnAgain.id = "tryAgain";
  btnAgain.addEventListener("click", restart);
  acoes.appendChild(btnAgain);
}

function restart() {
  const celulas = document.querySelectorAll("td");

  for (let i = 0; i < celulas.length; i++) {
    celulas[i].innerText = "";
    celulas[i].classList.remove("win");
  }

  jogadorAtual = Math.floor(Math.random() * 2);
  jogoEncerrado = false;

  const nome1 = jogador1.innerText.replace(" (O)", "");
  const nome2 = jogador2.innerText.replace(" (X)", "");

  if (jogadorAtual === 1) {
    jogadorVez.innerText = "Vez de: " + nome1 + " (O)";
  } else {
    jogadorVez.innerText = "Vez de: " + nome2 + " (X)";
  }
}

function marcar(event) {
  if (jogoEncerrado) {
    return;
  }
  const celula = event.target;

  if (celula.tagName !== "TD") {
    return;
  }

  if (celula.innerText !== "") {
    return;
  }

  const nome1 = jogador1.innerText.replace(" (O)", "");
  const nome2 = jogador2.innerText.replace(" (X)", "");

  if (jogadorAtual === 1) {
    celula.innerText = "O";
    jogadorAtual = 0;
    jogadorVez.innerText = "Vez de: " + nome2 + " (X)";
  } else {
    celula.innerText = "X";
    jogadorAtual = 1;
    jogadorVez.innerText = "Vez de: " + nome1 + " (O)";
  }
  verificandoVitoria();
}

const combinacoes = [
  ["c1", "c2", "c3"],
  ["c4", "c5", "c6"],
  ["c7", "c8", "c9"],
  ["c1", "c4", "c7"],
  ["c2", "c5", "c8"],
  ["c3", "c6", "c9"],
  ["c1", "c5", "c9"],
  ["c3", "c5", "c7"],
];

function verificandoVitoria() {
  let venceu = false;

  const nome1 = jogador1.innerText.replace("(O)", "");
  const nome2 = jogador2.innerText.replace("(X)", "");

  for (let i = 0; i < combinacoes.length; i++) {
    const combinacaoAtual = combinacoes[i];

    const elemento1 = document.getElementById(combinacaoAtual[0]);
    const elemento2 = document.getElementById(combinacaoAtual[1]);
    const elemento3 = document.getElementById(combinacaoAtual[2]);

    if (
      elemento1.innerText !== "" &&
      elemento1.innerText === elemento2.innerText &&
      elemento2.innerText === elemento3.innerText
    ) {
      const vencedor = elemento1.innerText === "O" ? nome1 : nome2;

      elemento1.classList.add("win");
      elemento2.classList.add("win");
      elemento3.classList.add("win");

      jogoEncerrado = true;
      venceu = true;

      jogadorVez.innerText = vencedor + " venceu!";
      jogadorVez.classList.add('win')
      break;
    }}

    if(venceu) {
        return;
    }

  const celulas = document.querySelectorAll("td");
  let movimentos = 0;

    for (let i = 0; i < celulas.length; i++) {
        if (celulas[i].innerText !== "") {
          movimentos++;
        }
    }

    if (movimentos === 9) {
        jogoEncerrado = true;
        jogadorVez.innerText = "Empate!";
    }
}
