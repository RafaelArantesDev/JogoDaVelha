const go = document.getElementById('go')
const tabuleiro = document.getElementById('tabuleiro')
const boxTable = document.getElementById('box-tabuleiro')

const inputs = document.querySelectorAll('input.input-box')
let jogadorAtual = Math.floor(Math.random() * (2 - 0) + 0)
let jogoEncerrado = false

go.addEventListener('click', function (){

    btnJogarNovamente ();
    exibirPlayers ();
    criandoTabuleiro();

})

function btnJogarNovamente () {
    const btnAgain = document.createElement('button')
    btnAgain.innerText = "Jogar Novamente"
    btnAgain.id = "tryAgain"
    
    if (tabuleiro.children.length === 1){
        tabuleiro.appendChild(btnAgain)
    }
    btnAgain.onclick = restart
}

function restart () {
    let linhas = document.querySelectorAll('td')
    for (let a = 0; a < linhas.length; a++){
        linhas[a].innerText = ""
        linhas[a].classList.remove('win')
    }
    jogoEncerrado = false
}


function exibirPlayers () {
    const player1 = document.querySelector('input[name="name1"]').value
    const player2 = document.querySelector('input[name="name2"]').value
    const jogador1 = document.getElementById('player1')
    const jogador2 = document.getElementById('player2')
    jogador1.innerText = player1
    jogador2.innerText = player2

    const vezDe = document.getElementById('jogadorVez')

    if (jogadorAtual === 1){
        vezDe.innerText = 'Vez de: ' + player1 + ' (O)'
    }else {
        vezDe.innerText = 'vez de: ' + player2 + ' (X)'
    }

    // limpa os inputs apos exibir os players
    inputs[0].value = ''
    inputs[1].value = ''
}

function criandoLinhas(inicio){
    const tr = document.createElement('tr')
    for (let i = 0; i < 3; i++) {
        const td = document.createElement('td')
        td.className = 'check'
        td.id = 'c' + (inicio + i)
        tr.appendChild(td)
    }
    return tr;
}

function criandoTabuleiro(){
    const table = document.createElement('table')
    table.id = 'tabelaVelha'
    if (boxTable.children.length === 0){
        table.appendChild(criandoLinhas(1))
        table.appendChild(criandoLinhas(4))
        table.appendChild(criandoLinhas(7))
        boxTable.appendChild(table)
    }
    table.onclick= marcar
}

function marcar(event) {

    let jogadorVez = document.getElementById('jogadorVez')
    const pl1 = document.getElementById('player1')
    const pl2= document.getElementById('player2')

    if (jogoEncerrado === true){
        return
    }
    if (event.target.tagName === 'TD'){
      if (event.target.innerText === '' && jogadorAtual === 1) {
        event.target.innerText = 'O'
        jogadorAtual = 0
        jogadorVez.innerText = " Vez de " + pl2.innerText + ' (X)'
      } else if (event.target.innerText === '' && jogadorAtual === 0){
        event.target.innerText ='X'
        jogadorAtual = 1
        jogadorVez.innerText = " Vez de " + pl1.innerText + ' (O)'
      }
    } 
    verificandoVitory()
}

const combinacoes = [['c1', 'c2', 'c3'],
                     ['c4', 'c5', 'c6'],
                     ['c7', 'c8', 'c9'],
                     ['c1', 'c4', 'c7'],
                     ['c2', 'c5', 'c8'],
                     ['c3', 'c6', 'c9'],
                     ['c1', 'c5', 'c9'],
                     ['c3', 'c5', 'c7'],
]


function verificandoVitory (){
    let venceu = false
    const pl1 = document.getElementById('player1').innerText
    const pl2 = document.getElementById('player2').innerText

    for (let i = 0; i < combinacoes.length; i++){
        const combinacaoAtual = combinacoes[i]

        const elemento1 = document.getElementById(combinacaoAtual[0])
        const elemento2 = document.getElementById(combinacaoAtual[1])
        const elemento3 = document.getElementById(combinacaoAtual[2])

        if ( elemento1.innerText === elemento2.innerText &&
             elemento2.innerText === elemento3.innerText &&
             elemento1.innerText != ""
        ) {
            let vencedor = elemento1.innerText === 'O' ? pl1 : pl2
            alert("Parabéns " + vencedor + ", você ganhou!!")

            elemento1.classList.add('win')
            elemento2.classList.add('win')
            elemento3.classList.add('win')
            venceu = true
            jogoEncerrado = true
        }
    }

    let TD = document.querySelectorAll('td')
    let move = 0

    for (let c = 0; c < TD.length; c++){
        if(TD[c].innerText !== "" ){
            move++
        }
    }
    if (move === 9 && venceu === false){
        alert("Empate!!")
        jogoEncerrado = true
    }
}
