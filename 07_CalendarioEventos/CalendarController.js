// CONTROLADOR: Conecta la Vista (interacción) con el Modelo (datos/lógica).
class CalendarController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // 1. Suscripción: El Modelo llama a updateView cuando cambia la lista de eventos
        this.model.bindEventsListChanged(this.updateView);

        // 2. Inicialización: Carga la vista inicial
        this.updateView(this.model.getEvents());

        // 3. Enlaza los manejadores de eventos
        this.view.bindAddEventInitiator(this.handleNewEvent);
        this.view.bindFormSubmit(this.handleFormSubmit);
        this.view.bindActions(this.handleEditEventInitiator, this.handleDeleteEvent);
        
        // Inicializar el formulario con la fecha/hora actual
        this.view.resetForm();
    }
    
    // Manejador que se ejecuta cuando el Modelo notifica un cambio
    updateView = (events) => {
        this.view.displayEvents(events);
    }
    
    // Prepara la Vista para el modo "Agregar"
    handleNewEvent = () => {
        this.view.resetForm();
    }
    
    // Prepara la Vista para el modo "Editar"
    handleEditEventInitiator = (id) => {
        const event = this.model.getEventById(id);
        if (event) {
            this.view.populateFormForEdit(event);
        } else {
            alert('Error: Evento no encontrado.');
        }
    }

    // Manejador universal para el envío del formulario (ADD o EDIT)
    handleFormSubmit = (data) => {
        const { id, title, date, time, reminder, details } = data;
        
        if (id) {
            // Modo EDITAR
            this.model.editEvent(id, title, date, time, reminder, details);
            alert(`Evento '${title}' editado exitosamente.`);
        } else {
            // Modo AGREGAR
            this.model.addEvent(title, date, time, reminder, details);
            alert(`Evento '${title}' agregado exitosamente.`);
        }
        
        this.view.resetForm(); // Limpiar y resetear el formulario después de la acción
    }
    
    // Manejador para eliminar
    handleDeleteEvent = (id) => {
        this.model.deleteEvent(id);
        alert('Evento eliminado.');
        // updateView() es llamado implícitamente por el commit del Modelo
    }
}