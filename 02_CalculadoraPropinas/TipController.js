// CONTROLADOR: Sincroniza la entrada de la Vista con la lógica del Modelo.
class TipController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // Inicializa y calcula el valor inicial al cargar la app
        this.handleInputChanged(this.view.billInput.value, this.view.tipSelect.value);

        // Enlaza la función del controlador al evento de la Vista
        this.view.bindInputChanged(this.handleInputChanged);
    }

    handleInputChanged = (billAmount, tipPercentage) => {
        // 1. El controlador actualiza el Modelo con los nuevos datos
        this.model.setAmounts(billAmount, tipPercentage);

        // 2. El controlador toma los resultados del Modelo (ya calculados)
        const results = this.model.getResults();

        // 3. El controlador actualiza la Vista con los resultados
        this.view.displayResults(results);
    }
}