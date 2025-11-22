// CONTROLADOR: Conecta la Vista y el Modelo
class TaskController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // 1. Suscribe el controlador a los cambios internos del modelo
        this.model.bindTaskListChanged(this.onTaskListChanged);

        // 2. Inicializa la vista con los datos actuales
        this.onTaskListChanged(this.model.tasks);

        // 3. Enlaza los manejadores de eventos (acciones) de la vista al controlador
        this.view.bindAddTask(this.handleAddTask);
        this.view.bindDeleteTask(this.handleDeleteTask);
        this.view.bindToggleTask(this.handleToggleTask);
    }

    // Manejador que se ejecuta cuando el Modelo notifica un cambio (update)
    onTaskListChanged = tasks => {
        this.view.displayTasks(tasks);
    }

    // Manejadores de eventos (interacción con el Modelo)
    handleAddTask = taskText => { this.model.addTask(taskText); }
    handleDeleteTask = taskId => { this.model.deleteTask(taskId); }
    handleToggleTask = taskId => { this.model.toggleTask(taskId); }
}