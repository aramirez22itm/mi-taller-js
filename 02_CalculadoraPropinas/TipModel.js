// MODELO: Contiene la lógica matemática (cálculo de propina).
class TipModel {
    constructor() {
        this.billAmount = 0;
        this.tipPercentage = 0;
        this.tipAmount = 0;
        this.totalAmount = 0;
    }

    setAmounts(bill, percentage) {
        // Aseguramos que los valores sean números, si no, usamos 0.
        this.billAmount = parseFloat(bill) || 0;
        this.tipPercentage = parseFloat(percentage) || 0;
        this._calculate(); // Llama a la lógica de negocio para actualizar los resultados
    }

    // Lógica de Negocio: Cálculo central
    _calculate() {
        this.tipAmount = this.billAmount * (this.tipPercentage / 100);
        this.totalAmount = this.billAmount + this.tipAmount;
    }

    getResults() {
        // Devuelve los resultados formateados para la Vista
        return {
            tipAmount: this.tipAmount.toFixed(2),
            totalAmount: this.totalAmount.toFixed(2)
        };
    }
}