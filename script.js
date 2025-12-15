  /* ======================================================
       Mchezo Rahisi wa JavaScript
       Jiwe - Karatasi - Mikasi
       Unafundisha: DOM, Events, Logic, Random
       ====================================================== */

    // HATUA 1: Chukua elements kutoka DOM
    const buttons = document.querySelectorAll('[data-choice]');
    const resultDiv = document.getElementById('result');
    const scoreDiv = document.getElementById('score');

    // HATUA 2: State ya mchezo
    let playerScore = 0;
    let computerScore = 0;

    const choices = ['jiwe', 'karatasi', 'mikasi'];

    // HATUA 3: Computer choice (random)
    function getComputerChoice() {
      const randomIndex = Math.floor(Math.random() * choices.length);
      return choices[randomIndex];
    }

    // HATUA 4: Mantiki ya kushinda
    function getWinner(player, computer) {
      if (player === computer) return 'draw';

      if (
        (player === 'jiwe' && computer === 'mikasi') ||
        (player === 'karatasi' && computer === 'jiwe') ||
        (player === 'mikasi' && computer === 'karatasi')
      ) {
        return 'player';
      }

      return 'computer';
    }

    // HATUA 5: Cheza raundi
    function playRound(playerChoice) {
      const computerChoice = getComputerChoice();
      const winner = getWinner(playerChoice, computerChoice);

      if (winner === 'player') {
        playerScore++;
        resultDiv.innerText = `Umeshinda! ${playerChoice} linashinda ${computerChoice}`;
      } else if (winner === 'computer') {
        computerScore++;
        resultDiv.innerText = `Umeshindwa! ${computerChoice} linashinda ${playerChoice}`;
      } else {
        resultDiv.innerText = `Sare! Nyote mmechagua ${playerChoice}`;
      }

      scoreDiv.innerText = `Mchezaji: ${playerScore} | Kompyuta: ${computerScore}`;
    }

    // HATUA 6: Event listeners
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        playRound(btn.dataset.choice);
      });
    });