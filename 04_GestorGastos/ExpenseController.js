// CONTROLADOR: Conecta la Vista (entrada) con el Modelo (lógica y datos).
class ExpenseController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // 1. Suscribe el controlador a los cambios internos del modelo
        this.model.bindExpenseListChanged(this.updateView);

        // 2. Inicializa la vista con el estado actual
        this.updateView();

        // 3. Enlaza los manejadores de eventos
        this.view.bindAddExpense(this.handleAddExpense);
    }

    // Función que pide los datos al Modelo y actualiza la Vista
    updateView = () => {
        // Pedimos los datos brutos y el resumen al Modelo
        const expenses = this.model.expenses;
        const summary = this.model.getMonthlySummary();
        
        // El controlador actualiza la Vista con ambos conjuntos de datos
        this.view.displayExpenses(expenses);
        this.view.displaySummary(summary);
    }

    // Manejador de eventos para agregar un nuevo gasto
    handleAddExpense = (data) => {
        // El controlador simplemente pasa los datos al Modelo
        this.model.addExpense(data.description, data.amount, data.category, data.date);
        // El Modelo llama a this.updateView() a través de _commit()
    }
}