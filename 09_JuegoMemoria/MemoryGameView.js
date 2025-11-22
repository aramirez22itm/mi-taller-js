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

    // Callbacks que el controlador va a registrar
    this.onCardClick = null;
    this.onLevelChange = null;
    this.onRestartClick = null;

    this._attachEvents();
  }

  _attachEvents() {
    // Event Delegation para las cartas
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
    // Definir columnas del grid según el nivel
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
    // deshabilita/habilita clicks en todas las cartas (para animaciones)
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