// VISTA: Dibuja la UI y captura la interacción.
class TaskView {
    constructor() {
        this.form = document.querySelector('form');
        this.input = document.getElementById('taskInput');
        this.taskList = document.getElementById('taskList');
    }

    get _taskText() { return this.input.value; }
    _clearInput() { this.input.value = ''; }

    // Dibuja la lista de tareas
    displayTasks(tasks) {
        // Limpia la lista antes de redibujar
        while (this.taskList.firstChild) {
            this.taskList.removeChild(this.taskList.firstChild);
        }

        if (tasks.length === 0) {
            this.taskList.innerHTML = '<p>¡Agrega tu primera tarea!</p>';
            return;
        }

        tasks.forEach(task => {
            const li = document.createElement('li');
            li.id = task.id; // Asignar el ID al <li> para capturar eventos de checkbox
            li.className = task.complete ? 'complete-item' : '';

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = task.complete;
            checkbox.dataset.id = task.id; // ID para capturar el toggle

            const span = document.createElement('span');
            span.textContent = task.text;

            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Eliminar';
            deleteButton.className = 'delete-btn';
            deleteButton.dataset.id = task.id; // ID para capturar la eliminación

            li.append(checkbox, span, deleteButton);
            this.taskList.appendChild(li);
        });
    }

    // Enlazar evento: Agregar Tarea
    bindAddTask(handler) {
        this.form.addEventListener('submit', event => {
            event.preventDefault();
            if (this._taskText) {
                handler(this._taskText); // Llama al método del controlador
                this._clearInput();
            }
        });
    }

    // Enlazar evento: Eliminar Tarea
    bindDeleteTask(handler) {
        this.taskList.addEventListener('click', event => {
            if (event.target.classList.contains('delete-btn')) {
                const id = event.target.dataset.id;
                handler(id); // Pasa el ID al controlador
            }
        });
    }

    // Enlazar evento: Marcar/Desmarcar como completada
    bindToggleTask(handler) {
        this.taskList.addEventListener('change', event => {
            // Se dispara cuando se manipula un checkbox
            if (event.target.type === 'checkbox') {
                const id = event.target.dataset.id;
                handler(id); // Pasa el ID al controlador
            }
        });
    }
}