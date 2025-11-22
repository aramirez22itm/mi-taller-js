// CONTROLADOR: Conecta los comandos de los botones con el Modelo y gestiona el bucle de actualización.
class StopwatchController {
    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.animationFrameId = null; // Para gestionar el bucle de actualización

        // 1. Inicializa la vista y botones
        this.updateView();
        this.view.bindActions(this.handleAction);
    }

    // Función que se ejecuta 60 veces por segundo para actualizar la pantalla
    updateLoop = () => {
        const timeStr = this.model.getDisplayTime();
        this.view.displayTime(timeStr);

        if (this.model.isRunning) {
            // Repetir el bucle
            this.animationFrameId = requestAnimationFrame(this.updateLoop);
        }
    }

    // Función que actualiza la Vista con el estado actual del Modelo
    updateView = () => {
        this.view.displayTime(this.model.getDisplayTime());
        this.view.displayLaps(this.model.laps);
        this.view.updateButtons(this.model.isRunning);
    }

    // Manejador central de acciones de botones
    handleAction = (action) => {
        switch (action) {
            case 'start':
                this.model.start();
                this.animationFrameId = requestAnimationFrame(this.updateLoop);
                break;
            case 'pause':
                cancelAnimationFrame(this.animationFrameId);
                this.model.pause();
                break;
            case 'reset':
                cancelAnimationFrame(this.animationFrameId);
                this.model.reset();
                break;
            case 'lap':
                this.model.recordLap();
                break;
        }
        this.updateView(); // Actualizar la vista después de cualquier acción
    }
}