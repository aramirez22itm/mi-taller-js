/*  MODELO  */
class MemoryModel {
  constructor() {
    // Definición de niveles
    this.levels = {
      easy: { pairs: 8, columns: 4 },    // 4x4
      medium: { pairs: 12, columns: 4 }, // 4x6
      hard: { pairs: 18, columns: 6 }    // 6x6
    };

    // “Imágenes” (pueden ser emojis, o podrías cambiar por rutas de imágenes)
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

    // Generar mazo de cartas
    this.cards = this._generateShuffledCards(this.level.pairs);

    // Estado del juego
    this.firstCardIndex = null;
    this.secondCardIndex = null;
    this.lockBoard = false;

    this.moves = 0;
    this.matchesFound = 0;
    this.totalPairs = this.level.pairs;

    this.time = 0; // segundos
    this.timerRunning = false;

    this.score = 0;
  }

  _generateShuffledCards(numPairs) {
    const selectedIcons = this.icons.slice(0, numPairs);
    const cardValues = [...selectedIcons, ...selectedIcons]; // duplicar
    // Mezclar
    for (let i = cardValues.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cardValues[i], cardValues[j]] = [cardValues[j], cardValues[i]];
    }

    // Cada carta con su estado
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
    // Fórmula sencilla:
    // +50 por acierto, -5 por fallo, -1 por cada 5 segundos transcurridos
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
    this.firstCardIndex = null;
    this.secondCardIndex = null;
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