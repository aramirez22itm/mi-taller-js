/*  CONTROLADOR  */
class MemoryController {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    this.timerInterval = null;

    // Enlazar callbacks de la vista con métodos del controlador
    this.view.onCardClick = this.handleCardClick.bind(this);
    this.view.onLevelChange = this.handleLevelChange.bind(this);
    this.view.onRestartClick = this.handleRestart.bind(this);

    // Primer render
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
    // Validar si se puede voltear
    if (!this.model.canFlipCard(index)) return;

    this._startTimerIfNeeded();
    this.view.clearMessage();

    const flipType = this.model.flipCard(index);
    const state = this.model.getState();

    // Actualizar carta volteada
    this.view.updateCard(state.cards[index]);
    this.view.updateStats({
      moves: state.moves,
      time: state.time,
      score: state.score
    });

    if (flipType === "second") {
      // Evitar clicks mientras comparamos
      this.model.lockBoard = true;
      this.view.setCardDisabledState(true);

      const isMatch = this.model.checkForMatch();
      const newState = this.model.getState();
      this.view.updateStats({
        moves: newState.moves,
        time: newState.time,
        score: newState.score
      });

      if (isMatch) {
        // Coincidencia: las cartas quedan descubiertas
        const first = newState.cards[newState.firstCardIndex];
        const second = newState.cards[newState.secondCardIndex];

        this.view.updateCard(first);
        this.view.updateCard(second);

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
        // No coinciden: voltearlas de nuevo tras un pequeño delay
        setTimeout(() => {
          this.model.resetFlipped();
          const afterResetState = this.model.getState();

          this.view.updateCard(afterResetState.cards[afterResetState.firstCardIndex ?? index]);
          this.view.updateCard(afterResetState.cards[afterResetState.secondCardIndex ?? index]);
          // Como resetFlipped ya reseteó índices, hacemos un render general de cartas
          this.view.renderBoard(afterResetState.cards, afterResetState.level.columns);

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

/* ========== INICIALIZACIÓN DEL JUEGO ========== */
document.addEventListener("DOMContentLoaded", () => {
  const model = new MemoryModel();
  const view = new MemoryView();
  new MemoryController(model, view);
});