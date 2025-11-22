// VISTA: Muestra entradas y salidas de la calculadora.
class TipView {
    constructor() {
        // Referencias a los elementos de entrada/salida en el HTML
        this.billInput = document.getElementById('billAmount');
        this.tipSelect = document.getElementById('tipPercentage');
        this.tipResult = document.getElementById('tipAmountResult');
        this.totalResult = document.getElementById('totalAmountResult');
    }

    // Dibuja los resultados en la interfaz
    displayResults(results) {
        this.tipResult.textContent = `$${results.tipAmount}`;
        this.totalResult.textContent = `$${results.totalAmount}`;
    }

    // Enlazar evento: Notifica al controlador cuando hay cambios en las entradas
    bindInputChanged(handler) {
        const inputs = [this.billInput, this.tipSelect];
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                // Envía los valores de la Vista al Controlador para que inicie el cálculo
                handler(this.billInput.value, this.tipSelect.value);
            });
        });
    }
}