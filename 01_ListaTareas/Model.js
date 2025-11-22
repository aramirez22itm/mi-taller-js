// MODELO: Gestiona el estado de las tareas
class TaskModel {
    constructor() {
        // Carga tareas guardadas localmente (persistentes)
        this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    }
    
    // Propiedad que será asignada por el Controlador para notificar cambios
    bindTaskListChanged(callback) {
        this.onTaskListChanged = callback;
    }

    _commit(tasks) {
        this.tasks = tasks;
        localStorage.setItem('tasks', JSON.stringify(tasks));
        // NOTIFICACIÓN: Llama a la función que el Controlador le ha proporcionado
        if (this.onTaskListChanged) {
            this.onTaskListChanged(this.tasks);
        }
    }

    addTask(text) {
        const task = {
            id: Date.now(), // ID único
            text: text,
            complete: false,
        };
        this._commit([...this.tasks, task]); 
    }

    deleteTask(id) {
        // Conversión a Int necesaria, ya que el ID del HTML es string
        const taskId = parseInt(id); 
        const tasks = this.tasks.filter(task => task.id !== taskId);
        this._commit(tasks);
    }

    toggleTask(id) {
        const taskId = parseInt(id);
        const tasks = this.tasks.map(task =>
            task.id === taskId ? { ...task, complete: !task.complete } : task
        );
        this._commit(tasks);
    }
}