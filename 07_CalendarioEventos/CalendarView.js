// VISTA: Dibuja la UI del calendario/lista, el formulario y captura la interacción.
class CalendarView {
    constructor() {
        this.eventsContainer = document.getElementById('eventsContainer');
        this.eventForm = document.getElementById('eventForm');
        this.addEventButton = document.getElementById('addEventBtn');
        this.formTitle = document.getElementById('formTitle');

        // Referencias a los campos del formulario
        this.idInput = document.getElementById('eventId');
        this.titleInput = document.getElementById('eventTitle');
        this.dateInput = document.getElementById('eventDate');
        this.timeInput = document.getElementById('eventTime');
        this.reminderInput = document.getElementById('eventReminder');
        this.detailsInput = document.getElementById('eventDetails');
        this.saveButton = document.getElementById('saveEventBtn');
    }

    // Dibuja la lista de eventos
    displayEvents(events) {
        this.eventsContainer.innerHTML = ''; // Limpiar

        if (events.length === 0) {
            this.eventsContainer.innerHTML = '<p>No hay eventos registrados.</p>';
            return;
        }

        // Ordenar eventos por fecha y hora
        events.sort((a, b) => {
            const dateA = new Date(`${a.date}T${a.time}`);
            const dateB = new Date(`${b.date}T${b.time}`);
            return dateA - dateB;
        });

        events.forEach(event => {
            const eventDiv = document.createElement('div');
            eventDiv.className = 'event-card';
            
            const reminderText = event.reminder > 0 ? `${event.reminder} min antes` : 'Sin recordatorio';

            eventDiv.innerHTML = `
                <h3>${event.title}</h3>
                <p>Fecha/Hora: ${event.date} a las ${event.time}</p>
                <p>Recordatorio: ${reminderText}</p>
                <p>Detalles: ${event.details || 'N/A'}</p>
                <div class="actions">
                    <button class="edit-btn" data-id="${event.id}">Editar</button>
                    <button class="delete-btn" data-id="${event.id}">Eliminar</button>
                </div>
            `;
            this.eventsContainer.appendChild(eventDiv);
        });
    }
    
    // Rellena el formulario para la edición
    populateFormForEdit(event) {
        this.formTitle.textContent = 'Editar Evento';
        this.idInput.value = event.id;
        this.titleInput.value = event.title;
        this.dateInput.value = event.date;
        this.timeInput.value = event.time;
        this.reminderInput.value = event.reminder;
        this.detailsInput.value = event.details;
        this.saveButton.textContent = 'Guardar Cambios';
    }
    
    // Limpia el formulario y lo prepara para agregar
    resetForm() {
        this.formTitle.textContent = 'Agregar Nuevo Evento';
        this.eventForm.reset();
        this.idInput.value = ''; // ID vacío indica ADD
        this.saveButton.textContent = 'Crear Evento';
        // Establecer fecha y hora actuales como default para UX
        const now = new Date();
        this.dateInput.value = now.toISOString().split('T')[0];
        this.timeInput.value = now.toTimeString().substring(0, 5);
    }
    
    // Obtiene los datos del formulario (usado tanto para ADD como para EDIT)
    getFormData() {
        return {
            id: this.idInput.value, // Estará vacío en modo ADD
            title: this.titleInput.value.trim(),
            date: this.dateInput.value,
            time: this.timeInput.value,
            reminder: parseInt(this.reminderInput.value) || 0,
            details: this.detailsInput.value.trim()
        };
    }

    // Enlazar evento: Cuando se hace clic en el botón principal de Agregar Evento
    bindAddEventInitiator(handler) {
        this.addEventButton.addEventListener('click', handler);
    }

    // Enlazar evento: Cuando se envía el formulario (Guardar o Editar)
    bindFormSubmit(handler) {
        this.eventForm.addEventListener('submit', event => {
            event.preventDefault();
            const data = this.getFormData();
            if (data.title && data.date && data.time) {
                handler(data); // Pasa los datos al controlador
            } else {
                alert('Por favor, complete los campos de Título, Fecha y Hora.');
            }
        });
    }

    // Enlazar evento: Clic en botones de Editar/Eliminar
    bindActions(editHandler, deleteHandler) {
        this.eventsContainer.addEventListener('click', event => {
            const id = event.target.dataset.id;
            if (!id) return;
            
            if (event.target.classList.contains('edit-btn')) {
                editHandler(id);
            } else if (event.target.classList.contains('delete-btn')) {
                if (confirm('¿Seguro que quieres eliminar este evento?')) {
                    deleteHandler(id);
                }
            }
        });
    }
}