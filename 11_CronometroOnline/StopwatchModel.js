// MODELO: Contiene la lógica de temporización, estado (corriendo/pausado) y vueltas.
class StopwatchModel {
    constructor() {
        this.isRunning = false;
        this.startTime = 0;
        this.elapsedTime = 0; // Tiempo total acumulado (incluso pausado)
        this.laps = [];
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        // El nuevo punto de partida debe compensar el tiempo acumulado
        this.startTime = Date.now() - this.elapsedTime;
    }

    pause() {
        if (!this.isRunning) return;
        this.isRunning = false;
        this.elapsedTime = Date.now() - this.startTime; // Guarda el tiempo transcurrido
    }

    reset() {
        this.isRunning = false;
        this.startTime = 0;
        this.elapsedTime = 0;
        this.laps = [];
    }

    // Lógica de Negocio: Obtener el tiempo actual
    getCurrentTime() {
        return this.isRunning ? Date.now() - this.startTime : this.elapsedTime;
    }

    // Lógica de Negocio: Formatear el tiempo
    getDisplayTime() {
        const currentTotalTime = this.getCurrentTime();
        
        const ms = currentTotalTime % 1000;
        const totalSeconds = Math.floor(currentTotalTime / 1000);
        const seconds = totalSeconds % 60;
        const minutes = Math.floor(totalSeconds / 60);
        
        // Formateo MM:SS:ms
        const format = (num, len) => String(num).padStart(len, '0');
        // Mostramos las centésimas de segundo (dos dígitos de los milisegundos)
        return `${format(minutes, 2)}:${format(seconds, 2)}:${format(Math.floor(ms / 10), 2)}`;
    }

    recordLap() {
        const totalLapTime = this.getCurrentTime();
        
        // Calcular la duración de la vuelta actual
        const lastLapTotalTime = this.laps.reduce((sum, lap) => sum + lap.lapDuration, 0);
        const lapDuration = totalLapTime - lastLapTotalTime;
        
        this.laps.push({ 
            lapNumber: this.laps.length + 1, 
            lapDuration: lapDuration,
            displayTotalTime: this.getDisplayTime()
        });
        return this.laps;
    }
}