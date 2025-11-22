// VISTA: Dibuja la UI de reserva y los horarios disponibles.
class BookingView {
    constructor() {
        this.dateInput = document.getElementById('reservationDate');
        this.slotsContainer = document.getElementById('slotsContainer');
        this.bookingForm = document.getElementById('bookingForm');
        this.messageOutput = document.getElementById('messageOutput');
        this.reservationList = document.getElementById('reservationList');
        this.timeSelectedDisplay = document.getElementById('timeSelected');
        this.reservationTimeInput = document.getElementById('reservationTime');
    }

    // Dibuja los slots disponibles como botones
    displaySlots(slots, selectedDate) {
        this.slotsContainer.innerHTML = '';
        
        if (!selectedDate) {
            this.slotsContainer.innerHTML = '<p>Por favor, selecciona una fecha.</p>';
            return;
        }

        if (slots.length === 0) {
            this.slotsContainer.innerHTML = '<p>❌ No hay horarios disponibles para esta fecha.</p>';
            return;
        }

        slots.forEach(slot => {
            const button = document.createElement('button');
            button.textContent = slot;
            button.className = 'slot-btn';
            button.dataset.time = slot;
            this.slotsContainer.appendChild(button);
        });
    }
    
    // Muestra todas las reservas guardadas
    displayReservations(reservations) {
        this.reservationList.innerHTML = reservations.map(r => 
            `<li>[${r.date}] ${r.time} - ${r.userName}</li>`
        ).join('');
    }

    // Muestra mensajes de confirmación o error
    showMessage(message, isSuccess) {
        this.messageOutput.textContent = message;
        this.messageOutput.style.color = isSuccess ? 'green' : 'red';
        this.messageOutput.style.fontWeight = 'bold';
    }

    // Enlazar evento: Cuando cambia la fecha
    bindDateChange(handler) {
        // Al cargar, aseguramos que se vea la fecha actual
        this.dateInput.addEventListener('change', () => {
            handler(this.dateInput.value);
        });
    }

    // Enlazar evento: Cuando se selecciona un slot (clic en botón de horario)
    bindSlotSelection(handler) {
        this.slotsContainer.addEventListener('click', event => {
            if (event.target.classList.contains('slot-btn')) {
                const time = event.target.dataset.time;
                this.timeSelectedDisplay.textContent = time; // Muestra el horario seleccionado en la UI
                this.reservationTimeInput.value = time; // Guarda el horario en el input hidden
            }
        });
    }
    
    // Enlazar evento: Envío del formulario de reserva
    bindReservationSubmit(handler) {
        this.bookingForm.addEventListener('submit', event => {
            event.preventDefault();
            
            const date = this.dateInput.value;
            const time = this.reservationTimeInput.value;
            const userName = document.getElementById('userName').value;
            
            if (date && time && userName) {
                handler(date, time, userName); // Llama al método del controlador
                this.reservationTimeInput.value = ''; // Limpia el slot seleccionado
                this.timeSelectedDisplay.textContent = '(Selecciona un horario)';
            } else {
                this.showMessage('Debe seleccionar un horario y llenar el campo de nombre.', false);
            }
        });
    }
}