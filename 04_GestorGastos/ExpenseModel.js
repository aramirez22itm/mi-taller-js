// MODELO: Gestiona los datos de gastos, persistencia, y la lógica de resumen.
class ExpenseModel {
    constructor() {
        this.expenses = JSON.parse(localStorage.getItem('expenses')) || [];
    }
    
    // Propiedad que será asignada por el Controlador para notificar cambios
    bindExpenseListChanged(callback) {
        this.onExpenseListChanged = callback;
    }

    _commit(expenses) {
        this.expenses = expenses;
        localStorage.setItem('expenses', JSON.stringify(expenses));
        // NOTIFICACIÓN: Llama a la función que el Controlador le ha proporcionado
        if (this.onExpenseListChanged) {
            this.onExpenseListChanged(); // Notificamos que los datos cambiaron
        }
    }

    addExpense(description, amount, category, date) {
        if (!description || !amount || !category) return;
        const expense = {
            id: Date.now(),
            description,
            amount: parseFloat(amount) || 0,
            category: category.toLowerCase(),
            date: date || new Date().toISOString().split('T')[0]
        };
        this._commit([...this.expenses, expense]);
    }
    
    // Lógica de Negocio: Cálculo del resumen mensual y por categoría
    getMonthlySummary() {
        const summary = {};
        this.expenses.forEach(expense => {
            const monthYear = expense.date.substring(0, 7); // "YYYY-MM"
            
            if (!summary[monthYear]) {
                summary[monthYear] = { total: 0, categories: {} };
            }

            // 1. Total por mes
            summary[monthYear].total += expense.amount;
            
            // 2. Total por categoría dentro del mes
            if (!summary[monthYear].categories[expense.category]) {
                summary[monthYear].categories[expense.category] = 0;
            }
            summary[monthYear].categories[expense.category] += expense.amount;
        });

        // Formateo de los totales (solo al final para no afectar sumas)
        for (const month in summary) {
            summary[month].total = parseFloat(summary[month].total).toFixed(2);
        }
        
        return summary;
    }
}