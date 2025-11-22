// MODELO: Gestiona las reservas y la disponibilidad.
class BookingModel {
    constructor() {
        this.reservations = JSON.parse(localStorage.getItem('reservations')) || [];
        // Slots de servicio fijos para el ejemplo
        this.totalSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];
    }

    // Propiedad que será asignada por el Controlador para notificar cambios
    bindReservationListChanged(callback) {
        this.onReservationListChanged = callback;
    }

    _commit(reservations) {
        this.reservations = reservations;
        localStorage.setItem('reservations', JSON.stringify(reservations));
        // NOTIFICACIÓN: Llama a la función que el Controlador le ha proporcionado
        if (this.onReservationListChanged) {
            this.onReservationListChanged();
        }
    }

    // Lógica de Negocio: Obtener los slots que NO están reservados
    getAvailableSlots(date) {
        const reservedTimes = this.reservations
            .filter(r => r.date === date)
            .map(r => r.time);
            
        return this.totalSlots.filter(slot => !reservedTimes.includes(slot));
    }

    makeReservation(date, time, userName) {
        // Validación de disponibilidad
        if (!this.getAvailableSlots(date).includes(time)) {
            return { success: false, message: `La hora ${time} ya está reservada para ${date}.` };
        }

        const newReservation = {
            id: Date.now(),
            date,
            time,
            userName
        };

        this._commit([...this.reservations, newReservation]);
        return { success: true, message: `Reserva confirmada para ${userName} a las ${time} el día ${date}.` };
    }
}