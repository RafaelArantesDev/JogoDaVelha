# ❌⭕ Jogo da Velha (Tic-Tac-Toe)

Um jogo da velha dinâmico e interativo desenvolvido com HTML, CSS e JavaScript puro (Vanilla JS), focado em manipulação do DOM e lógica de programação.

> 📚 **Projeto Acadêmico & Pessoal:** Este projeto foi desenvolvido com fins de estudo e prática de desenvolvimento web front-end, explorando manipulação dinâmica de elementos HTML, eventos de clique e verificação de condições de vitória/empate em tempo real.

---

## 📌 Sobre o Projeto

O **Jogo da Velha** permite que dois jogadores cadastrem seus nomes e disputem partidas diretamente no navegador. O sistema sorteia de forma aleatória quem inicia a jogada, controla a alternância dos turnos, valida as jogadas, destaca visualmente a combinação vencedora em verde e permite reiniciar a partida sem recarregar a página.

---

## ✨ Funcionalidades

- **Identificação dos Jogadores:** Inputs para inserção dos nomes dos dois participantes.
- **Sorteio do Turno Inicial:** Escolha aleatória automatizada de quem começa jogando (*X* ou *O*).
- **Indicador de Turno Ativo:** Exibição dinâmica na tela de qual jogador deve realizar a próxima jogada.
- **Geração Dinâmica do Tabuleiro:** Criação da estrutura de tabela ($3 \times 3$) via JavaScript após o início da partida.
- **Validação de Vitória & Empate:** Checagem das 8 combinações de vitória possíveis a cada jogada e detecção automática de empate (velha).
- **Destaque do Vencedor:** Realce visual em tom verde nas células que compõem a linha/diagonais vencedoras.
- **Botão Jogar Novamente:** Reinicia o tabuleiro zerando as marcações sem perder a identificação dos jogadores.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estruturação semântica do projeto.
- **CSS3:** Estilização, layout flexbox, estilização das bordas do tabuleiro e efeitos de hover.
- **JavaScript (ES6+):** Lógica principal, manipulação do DOM e verificação de matrizes de combinação.

---

## 📁 Estrutura de Pastas

```text
├── index.html
└── src/
    ├── jogoVelha.css
    └── jogoVelha.js
```

---

## 🌐 Demonstração Online

Acesse o projeto publicado e rodando diretamente pelo GitHub Pages:  
👉 **[Ver Jogo da Velha Online](https://rafaelarantesdev.github.io/JogoDaVelha/)**

---

## 💻 Como Rodar o Projeto Localmente

Caso queira baixar o código e executá-lo na sua máquina:

```bash
    # 1. Clone este repositório
    git clone [https://github.com/RafaelArantesDev/JogoDaVelha.git](https://github.com/RafaelArantesDev/JogoDaVelha.git)

    # 2. Acesse a pasta do projeto
    cd JogoDaVelha

    # 3. Abra o arquivo index.html no seu navegador ou via VS Code (Live Server)
```
---

## 👨‍💻 Autor

Projeto desenvolvido por **Rafael M. Arantes**.

- **LinkedIn:** [Rafael M. Arantes](https://www.linkedin.com/in/rafaelm-arantes)
- **GitHub:** [@RafaelArantesDev](https://github.com/RafaelArantesDev)


© 2026 **Jogo da Velha** - Projeto Acadêmico por Rafael Arantes