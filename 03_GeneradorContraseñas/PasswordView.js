// VISTA: Dibuja y gestiona las entradas/salidas de la contraseña.
class PasswordView {
    constructor() {
        this.outputElement = document.getElementById('passwordOutput');
        this.lengthInput = document.getElementById('passwordLength');
        this.optionCheckboxes = document.querySelectorAll('.option-checkbox');
        this.generateButton = document.getElementById('generateBtn');
    }

    displayPassword(password) {
        this.outputElement.value = password;
    }

    // Obtiene todas las opciones de la interfaz para el controlador
    getOptions() {
        return {
            length: parseInt(this.lengthInput.value) || 0,
            includeLowercase: document.getElementById('includeLowercase').checked,
            includeUppercase: document.getElementById('includeUppercase').checked,
            includeNumbers: document.getElementById('includeNumbers').checked,
            includeSymbols: document.getElementById('includeSymbols').checked
        };
    }

    // Enlaza todos los eventos de la interfaz al controlador
    bindGenerate(handler) {
        // Enlaza la generación al cambio de cualquier opción o clic en el botón
        const inputs = [this.lengthInput, ...this.optionCheckboxes, this.generateButton];
        inputs.forEach(input => {
            input.addEventListener(input.tagName === 'BUTTON' ? 'click' : 'input', () => {
                handler(this.getOptions());
            });
        });
    }
}