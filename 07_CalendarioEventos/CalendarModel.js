// MODELO: Gestiona el estado de los eventos, incluyendo recordatorios.
class CalendarModel {
    constructor() {
        this.events = JSON.parse(localStorage.getItem('calendarEvents')) || [];
    }
    
    bindEventsListChanged(callback) {
        this.onEventsListChanged = callback;
    }

    _commit(events) {
        this.events = events;
        localStorage.setItem('calendarEvents', JSON.stringify(events));
        // NOTIFICACIÓN: Llama a la función que el Controlador ha proporcionado
        if (this.onEventsListChanged) {
            this.onEventsListChanged(this.events);
        }
    }
    
    getEvents() {
        return this.events;
    }

    // Lógica para AGREGAR evento
    addEvent(title, date, time, reminder, details) {
        const newEvent = {
            id: Date.now(),
            title,
            date,
            time,
            reminder, // e.g., '15' minutos
            details,
            notificationStatus: 'pending' // Estado conceptual de la notificación
        };
        this._commit([...this.events, newEvent]);
    }
    
    // Lógica para EDITAR evento
    editEvent(id, title, date, time, reminder, details) {
        const eventId = parseInt(id);
        const updatedEvents = this.events.map(event => 
            event.id === eventId 
                ? { ...event, title, date, time, reminder, details, notificationStatus: 'pending' } 
                : event
        );
        this._commit(updatedEvents);
    }
    
    // Lógica para ELIMINAR evento
    deleteEvent(id) {
        const eventId = parseInt(id);
        const updatedEvents = this.events.filter(event => event.id !== eventId);
        this._commit(updatedEvents);
    }
    
    getEventById(id) {
        const eventId = parseInt(id);
        return this.events.find(event => event.id === eventId);
    }
}