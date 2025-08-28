class TicTacToe {
  constructor() {
    this.board = Array(9).fill(''); // Arreglo de 9 posiciones que representa el tablero de juego.
    this.currentPlayer = 'X'; // Indica el jugador actual ('X' o 'O').
    this.gameActive = true; // Indica si el juego está activo o ha terminado.
    this.scores = { X: 0, O: 0 }; // Objeto que almacena las puntuaciones de ambos jugadores.

    // Define las combinaciones ganadoras.
    // Define las combinaciones ganadoras en el tablero 3x3
    this.winningConditions = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Filas
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columnas
      [0, 4, 8], [2, 4, 6] // Diagonales
    ];

    this.initializeGame();
  }
  //2. initializeGame() y addEventListeners() - Conectando con la Página Web
  /**
   * Obtiene los elementos del DOM y configura el estado inicial del juego.
   */
  initializeGame() {
    this.cells = document.querySelectorAll('.cell'); // Referencia a los elementos de celda del DOM.
    this.currentPlayerDisplay = document.getElementById('current-player'); // Elemento del DOM que muestra el jugador actual.
    this.gameStatus = document.getElementById('game-status'); // Elemento del DOM que muestra el estado del juego.
    this.resetBtn = document.getElementById('reset-btn'); // Botón para reiniciar la partida actual.
    this.newGameBtn = document.getElementById('new-game-btn'); // Botón para iniciar un juego completamente nuevo.
    this.scoreX = document.getElementById('score-x'); // Elemento del DOM que muestra la puntuación del jugador X.
    this.scoreO = document.getElementById('score-o'); // Elemento del DOM que muestra la puntuación del jugador O.

    this.addEventListeners();
    this.updateDisplay();
  }

  /**
   * Asigna los manejadores de eventos a las celdas y botones.
   */
  addEventListeners() {
    this.cells.forEach(cell => {
      cell.addEventListener('click', this.handleCellClick.bind(this));
    });

    this.resetBtn.addEventListener('click', this.resetGame.bind(this));
    this.newGameBtn.addEventListener('click', this.newGame.bind(this));
  }
  //3. El Flujo del Juego - Clics y Movimientos


  /**
   * Maneja el clic en una celda, realiza el movimiento si es válido.
   * @param {MouseEvent} event - El evento de clic.
   */
  handleCellClick(event) {
    const cell = event.target;
    const index = parseInt(cell.getAttribute('data-index'));

    if (this.board[index] !== '' || !this.gameActive) {
      return;
    }

    this.makeMove(index, cell);
  }

  /**
   * Procesa el movimiento de un jugador.
   * @param {number} index - El índice de la celda en el tablero.
   * @param {HTMLElement} cell - El elemento de la celda en el DOM.
   */
  makeMove(index, cell) {
    this.board[index] = this.currentPlayer;
    cell.textContent = this.currentPlayer;
    cell.classList.add(this.currentPlayer.toLowerCase());

    if (this.checkWinner()) {
      this.handleGameEnd('win');
    } else if (this.checkDraw()) {
      this.handleGameEnd('draw');
    } else {
      this.switchPlayer();
    }
    this.updateDisplay();
  }

  /**
   * Verifica si el jugador actual ha ganado.
   * @returns {boolean} - Verdadero si el jugador actual ganó, de lo contrario falso.
   */
  checkWinner() {
    for (let condition of this.winningConditions) {
      const [a, b, c] = condition;
      if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
        this.highlightWinningCells(condition);
        return true;
      }
    }
    return false;
  }

  /**
   * Verifica si el juego es un empate.
   * @returns {boolean} - Verdadero si es un empate, de lo contrario falso.
   */
  checkDraw() {
    return this.board.every(cell => cell !== '');
  }

  /**
   * Resalta las celdas de la combinación ganadora.
   * @param {number[]} winningCondition - El array de índices de la combinación ganadora.
   */
  highlightWinningCells(winningCondition) {
    winningCondition.forEach(index => {
      this.cells[index].classList.add('winning');
    });
  }

  /**
   * Maneja el estado de fin de juego (victoria o empate).
   * @param {string} result - El resultado del juego ('win' o 'draw').
   */
  handleGameEnd(result) {
    this.gameActive = false;

    if (result === 'win') {
      this.scores[this.currentPlayer]++;
      this.gameStatus.textContent = `¡Jugador ${this.currentPlayer} Gana! 🎉`;
      this.gameStatus.className = 'game-status winner';
    } else {
      this.gameStatus.textContent = "¡Es un Empate! 🤝";
      this.gameStatus.className = 'game-status draw';
    }

    this.updateScoreDisplay();
  }

  /**
   * Cambia al siguiente jugador.
   */
  switchPlayer() {
    this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    this.updateDisplay();
  }

  /**
   * Actualiza la visualización del jugador actual.
   */
  updateDisplay() {
    this.currentPlayerDisplay.textContent = this.currentPlayer;
    this.currentPlayerDisplay.style.color = this.currentPlayer === 'X' ? '#e53e3e' : '#3182ce';
  }

  /**
   * Actualiza la visualización de la puntuación.
   */
  updateScoreDisplay() {
    this.scoreX.textContent = this.scores.X;
    this.scoreO.textContent = this.scores.O;
  }

  /**
   * Reinicia el tablero de juego actual.
   */
  resetGame() {
    this.board = Array(9).fill('');
    this.currentPlayer = 'X';
    this.gameActive = true;

    this.cells.forEach(cell => {
      cell.textContent = '';
      cell.className = 'cell';
    });

    this.gameStatus.textContent = '';
    this.gameStatus.className = 'game-status';
    this.updateDisplay();
  }

  /**
   * Inicia un juego completamente nuevo con las puntuaciones reiniciadas.
   */
  newGame() {
    this.resetGame();
    this.scores = { X: 0, O: 0 };
    this.updateScoreDisplay();
  }
}


// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
  new TicTacToe();
});

