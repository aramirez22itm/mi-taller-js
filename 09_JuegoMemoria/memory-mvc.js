/* MODELO  */
class MemoryModel {
  constructor() {
    this.levels = {
      easy: { pairs: 8, columns: 4 },    // 4x4
      medium: { pairs: 12, columns: 4 }, // 4x6
      hard: { pairs: 18, columns: 6 }    // 6x6
    };

    this.icons = [
      "🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼",
      "🐨", "🐯", "🦁", "🐮", "🐷", "🐸", "🐵", "🐔",
      "🐧", "🐦", "🐤", "🐺", "🦄", "🐙", "🐢", "🐳",
      "🐬", "🦋", "🐞", "🌸", "🌼", "🍀", "🍎", "🍇",
      "🍕", "🍔"
    ];

    this.reset("easy");
  }

  reset(levelKey) {
    this.levelKey = levelKey;
    this.level = this.levels[levelKey];

    this.cards = this._generateShuffledCards(this.level.pairs);

    this.firstCardIndex = null;
    this.secondCardIndex = null;
    this.lockBoard = false;

    this.moves = 0;
    this.matchesFound = 0;
    this.totalPairs = this.level.pairs;

    this.time = 0;
    this.timerRunning = false;

    this.score = 0;
  }

  _generateShuffledCards(numPairs) {
    const selectedIcons = this.icons.slice(0, numPairs);
    const cardValues = [...selectedIcons, ...selectedIcons];

    for (let i = cardValues.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cardValues[i], cardValues[j]] = [cardValues[j], cardValues[i]];
    }

    return cardValues.map((value, index) => ({
      id: index,
      value,
      isMatched: false,
      isFlipped: false
    }));
  }

  startTimer() {
    this.timerRunning = true;
  }

  stopTimer() {
    this.timerRunning = false;
  }

  tickTime() {
    if (this.timerRunning) {
      this.time += 1;
    }
  }

  canFlipCard(index) {
    const card = this.cards[index];
    if (!card) return false;
    if (card.isMatched || card.isFlipped) return false;
    if (this.lockBoard) return false;
    return true;
  }

  flipCard(index) {
    this.cards[index].isFlipped = true;
    if (this.firstCardIndex === null) {
      this.firstCardIndex = index;
      return "first";
    } else {
      this.secondCardIndex = index;
      this.moves += 1;
      return "second";
    }
  }

  checkForMatch() {
    const firstCard = this.cards[this.firstCardIndex];
    const secondCard = this.cards[this.secondCardIndex];

    if (!firstCard || !secondCard) return false;

    if (firstCard.value === secondCard.value) {
      firstCard.isMatched = true;
      secondCard.isMatched = true;
      this.matchesFound += 1;
      this._updateScore(true);
      return true;
    } else {
      this._updateScore(false);
      return false;
    }
  }

  _updateScore(isMatch) {
    if (isMatch) {
      this.score += 50;
    } else {
      this.score = Math.max(0, this.score - 5);
    }
    const timePenalty = Math.floor(this.time / 5);
    this.score = Math.max(0, this.score - timePenalty);
  }

  resetFlipped() {
    if (this.firstCardIndex !== null) {
      this.cards[this.firstCardIndex].isFlipped = false;
    }
    if (this.secondCardIndex !== null) {
      this.cards[this.secondCardIndex].isFlipped = false;
    }
  }

  clearSelection() {
    this.firstCardIndex = null;
    this.secondCardIndex = null;
  }

  isGameWon() {
    return this.matchesFound === this.totalPairs;
  }

  getState() {
    return {
      cards: this.cards,
      moves: this.moves,
      time: this.time,
      score: this.score,
      levelKey: this.levelKey,
      level: this.level
    };
  }
}

/*  VISTA  */
class MemoryView {
  constructor() {
    this.boardEl = document.getElementById("board");
    this.movesEl = document.getElementById("moves");
    this.timeEl = document.getElementById("time");
    this.scoreEl = document.getElementById("score");
    this.messageEl = document.getElementById("message");
    this.levelSelect = document.getElementById("levelSelect");
    this.restartBtn = document.getElementById("restartBtn");

    this.onCardClick = null;
    this.onLevelChange = null;
    this.onRestartClick = null;

    this._attachEvents();
  }

  _attachEvents() {
    this.boardEl.addEventListener("click", (e) => {
      const cardEl = e.target.closest(".card");
      if (!cardEl || !this.onCardClick) return;
      const index = parseInt(cardEl.dataset.index, 10);
      this.onCardClick(index);
    });

    this.levelSelect.addEventListener("change", () => {
      if (this.onLevelChange) {
        this.onLevelChange(this.levelSelect.value);
      }
    });

    this.restartBtn.addEventListener("click", () => {
      if (this.onRestartClick) {
        this.onRestartClick();
      }
    });
  }

  renderBoard(cards, columns) {
    this.boardEl.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;
    this.boardEl.innerHTML = "";

    cards.forEach((card, index) => {
      const cardEl = document.createElement("div");
      cardEl.classList.add("card");
      cardEl.dataset.index = index;

      if (card.isFlipped || card.isMatched) {
        cardEl.classList.add("flipped");
        cardEl.textContent = card.value;
      } else {
        cardEl.textContent = "?";
      }

      if (card.isMatched) {
        cardEl.classList.add("matched");
      }

      this.boardEl.appendChild(cardEl);
    });
  }

  updateCard(card) {
    const cardEl = this.boardEl.querySelector(`.card[data-index="${card.id}"]`);
    if (!cardEl) return;

    if (card.isFlipped || card.isMatched) {
      cardEl.classList.add("flipped");
      cardEl.textContent = card.value;
    } else {
      cardEl.classList.remove("flipped");
      cardEl.textContent = "?";
    }

    if (card.isMatched) {
      cardEl.classList.add("matched");
    }
  }

  updateStats({ moves, time, score }) {
    this.movesEl.textContent = moves;
    this.timeEl.textContent = `${time}s`;
    this.scoreEl.textContent = score;
  }

  showMessage(msg) {
    this.messageEl.textContent = msg || "";
  }

  clearMessage() {
    this.messageEl.textContent = "";
  }

  setCardDisabledState(disabled) {
    const cards = this.boardEl.querySelectorAll(".card");
    cards.forEach((card) => {
      if (disabled) {
        card.classList.add("disabled");
      } else {
        card.classList.remove("disabled");
      }
    });
  }

  setLevel(levelKey) {
    this.levelSelect.value = levelKey;
  }
}

/* CONTROLADOR  */
class MemoryController {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    this.timerInterval = null;

    this.view.onCardClick = this.handleCardClick.bind(this);
    this.view.onLevelChange = this.handleLevelChange.bind(this);
    this.view.onRestartClick = this.handleRestart.bind(this);

    this._renderAll();
  }

  _renderAll() {
    const state = this.model.getState();
    this.view.renderBoard(state.cards, state.level.columns);
    this.view.updateStats({
      moves: state.moves,
      time: state.time,
      score: state.score
    });
    this.view.setLevel(state.levelKey);
    this.view.clearMessage();
  }

  _startTimerIfNeeded() {
    const state = this.model.getState();
    if (!state.time && !this.timerInterval) {
      this.model.startTimer();
      this.timerInterval = setInterval(() => {
        this.model.tickTime();
        const s = this.model.getState();
        this.view.updateStats({
          moves: s.moves,
          time: s.time,
          score: s.score
        });
      }, 1000);
    }
  }

  _stopTimer() {
    this.model.stopTimer();
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  handleCardClick(index) {
    if (!this.model.canFlipCard(index)) return;

    this._startTimerIfNeeded();
    this.view.clearMessage();

    const flipType = this.model.flipCard(index);
    const state = this.model.getState();

    this.view.updateCard(state.cards[index]);
    this.view.updateStats({
      moves: state.moves,
      time: state.time,
      score: state.score
    });

    // Si es la segunda carta de un intento:
    if (flipType === "second") {
      this.model.lockBoard = true;
      this.view.setCardDisabledState(true);

      // Guardamos los índices ANTES de comprobar el match
      const firstIndex = this.model.firstCardIndex;
      const secondIndex = this.model.secondCardIndex;

      const isMatch = this.model.checkForMatch();
      const newState = this.model.getState();

      this.view.updateStats({
        moves: newState.moves,
        time: newState.time,
        score: newState.score
      });

      if (isMatch) {
        // Actualizamos solo esas dos cartas
        this.view.updateCard(newState.cards[firstIndex]);
        this.view.updateCard(newState.cards[secondIndex]);

        this.model.clearSelection();
        this.model.lockBoard = false;
        this.view.setCardDisabledState(false);

        if (this.model.isGameWon()) {
          this._stopTimer();
          this.view.showMessage(
            `🎉 ¡Ganaste! Movimientos: ${newState.moves}, Tiempo: ${newState.time}s, Puntaje: ${newState.score}`
          );
        }
      } else {
        // No coinciden: volteamos de nuevo después de un pequeño delay
        setTimeout(() => {
          this.model.resetFlipped();
          const afterState = this.model.getState();

          this.view.updateCard(afterState.cards[firstIndex]);
          this.view.updateCard(afterState.cards[secondIndex]);

          this.model.clearSelection();
          this.model.lockBoard = false;
          this.view.setCardDisabledState(false);
        }, 800);
      }
    }
  }

  handleLevelChange(levelKey) {
    this._stopTimer();
    this.model.reset(levelKey);
    this._renderAll();
  }

  handleRestart() {
    const currentLevel = this.model.levelKey;
    this._stopTimer();
    this.model.reset(currentLevel);
    this._renderAll();
  }
}

/* INICIALIZACIÓN  */
document.addEventListener("DOMContentLoaded", () => {
  console.log("Juego de Memoria MVC iniciado...");
  const model = new MemoryModel();
  const view = new MemoryView();
  new MemoryController(model, view);
});
