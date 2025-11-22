// MODELO: Contiene la lógica de generación aleatoria.
class PasswordModel {
    constructor() {
        this.password = '';
        this.options = { 
            length: 12, 
            includeLowercase: true, 
            includeUppercase: true, 
            includeNumbers: true, 
            includeSymbols: false 
        };
        this.CHAR_SETS = {
            lowercase: 'abcdefghijklmnopqrstuvwxyz',
            uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
            numbers: '0123456789',
            symbols: '!@#$%^&*()-=_+'
        };
    }

    setOptions(newOptions) {
        this.options = { ...this.options, ...newOptions };
        this.generate(); // Llama a la lógica de negocio al cambiar opciones
    }

    // Lógica de Negocio: Algoritmo de generación
    generate() {
        let characterPool = '';
        if (this.options.includeLowercase) characterPool += this.CHAR_SETS.lowercase;
        if (this.options.includeUppercase) characterPool += this.CHAR_SETS.uppercase;
        if (this.options.includeNumbers) characterPool += this.CHAR_SETS.numbers;
        if (this.options.includeSymbols) characterPool += this.CHAR_SETS.symbols;

        if (characterPool.length === 0) {
            this.password = 'Selecciona al menos una opción.';
            return;
        }

        let generatedPassword = '';
        for (let i = 0; i < this.options.length; i++) {
            const randomIndex = Math.floor(Math.random() * characterPool.length);
            generatedPassword += characterPool[randomIndex];
        }

        this.password = generatedPassword;
    }

    getPassword() { return this.password; }
}