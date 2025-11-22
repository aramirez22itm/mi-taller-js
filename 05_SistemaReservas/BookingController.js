// CONTROLADOR: Conecta la Vista (entrada) con la lógica del Modelo.
class BookingController {
    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.selectedDate = this.view.dateInput.value; // Inicializar con la fecha del input

        // 1. Suscripción: El Modelo llama a updateView cuando cambia la lista de reservas
        this.model.bindReservationListChanged(this.updateCommit);

        // 2. Inicializa la vista con la fecha de hoy
        this.updateView(this.selectedDate);

        // 3. Enlaza los manejadores de eventos
        this.view.bindDateChange(this.handleDateChange);
        this.view.bindSlotSelection(this.handleSlotSelection); // Solo maneja la UI
        this.view.bindReservationSubmit(this.handleReservationRequest); // Maneja el envío final
    }
    
    // Se ejecuta cuando el Modelo notifica un cambio (reserva confirmada o eliminada)
    updateCommit = () => {
        this.updateView(this.selectedDate); // Vuelve a cargar los slots para la fecha seleccionada
    }

    // Manejador para el cambio de fecha
    handleDateChange = (date) => {
        this.selectedDate = date;
        this.updateView(date);
    }
    
    // Función que pide los datos al Modelo y actualiza la Vista
    updateView = (date) => {
        // Obtener slots disponibles para la fecha
        const availableSlots = this.model.getAvailableSlots(date);
        
        // El controlador actualiza la Vista con los slots disponibles
        this.view.displaySlots(availableSlots, date);
        this.view.displayReservations(this.model.reservations); // Muestra lista de todas las reservas
        this.view.showMessage('', true); // Limpia mensajes de estado al cambiar fecha
    }
    
    // El controlador solo pasa la selección de slot (que es una acción de la Vista)
    handleSlotSelection = () => {
        // La vista maneja el almacenamiento del tiempo en el input hidden.
    }

    // Manejador para realizar la reserva
    handleReservationRequest = (date, time, userName) => {
        // El controlador pide al Modelo que realice la reserva
        const result = this.model.makeReservation(date, time, userName);
        
        // El controlador recibe el resultado del Modelo y notifica a la Vista
        this.view.showMessage(result.message, result.success);
        
        // Si la reserva fue exitosa, el _commit del modelo ya llamó a updateCommit()
    }
}