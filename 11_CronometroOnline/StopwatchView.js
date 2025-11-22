// VISTA: Dibuja la pantalla de tiempo y la lista de vueltas.
class StopwatchView {
    constructor() {
        this.timeDisplay = document.getElementById('timeDisplay');
        this.startButton = document.getElementById('startBtn');
        this.pauseButton = document.getElementById('pauseBtn');
        this.resetButton = document.getElementById('resetBtn');
        this.lapButton = document.getElementById('lapBtn');
        this.lapList = document.getElementById('lapList');
    }

    // Dibuja el tiempo actual (llamado repetidamente por el Controller)
    displayTime(timeStr) {
        this.timeDisplay.textContent = timeStr;
    }
    
    // Dibuja la lista de vueltas
    displayLaps(laps) {
        this.lapList.innerHTML = '';
        laps.slice().reverse().forEach(lap => {
            // Formatear la duración de la vuelta (milisegundos a MM:SS:ms)
            const formattedDuration = this._formatDuration(lap.lapDuration);
            const li = document.createElement('li');
            li.innerHTML = `<strong>Vuelta ${lap.lapNumber}:</strong> Total ${lap.displayTotalTime} | Duración: ${formattedDuration}`;
            this.lapList.appendChild(li);
        });
    }

    _formatDuration(ms) {
        const totalSeconds = Math.floor(ms / 1000);
        const seconds = totalSeconds % 60;
        const minutes = Math.floor(totalSeconds / 60);
        const centiseconds = Math.floor((ms % 1000) / 10);
        
        const format = (num, len) => String(num).padStart(len, '0');
        return `${format(minutes, 2)}:${format(seconds, 2)}:${format(centiseconds, 2)}`;
    }

    // Actualiza el estado visual de los botones
    updateButtons(isRunning) {
        this.startButton.disabled = isRunning;
        this.pauseButton.disabled = !isRunning;
        this.lapButton.disabled = !isRunning;
    }

    // Enlazar eventos
    bindActions(handler) {
        this.startButton.addEventListener('click', () => handler('start'));
        this.pauseButton.addEventListener('click', () => handler('pause'));
        this.resetButton.addEventListener('click', () => handler('reset'));
        this.lapButton.addEventListener('click', () => handler('lap'));
    }
}