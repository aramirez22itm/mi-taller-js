// VISTA: Dibuja la UI de registro y el resumen de gastos.
class ExpenseView {
    constructor() {
        this.form = document.getElementById('expenseForm');
        this.expenseList = document.getElementById('expenseList');
        this.summaryOutput = document.getElementById('summaryOutput');
    }

    // Muestra la lista de todos los gastos (detalles)
    displayExpenses(expenses) {
        this.expenseList.innerHTML = expenses.map(e => 
            `<li>$${e.amount} (${e.category}) - ${e.description} (${e.date})</li>`
        ).join('');
    }
    
    // Muestra el resumen de gastos procesado por el Modelo
    displaySummary(summary) {
        let html = '';
        const months = Object.keys(summary).sort().reverse(); // Mes más reciente primero
        
        if (months.length === 0) {
            this.summaryOutput.innerHTML = '<p>No hay gastos registrados para generar un resumen.</p>';
            return;
        }

        months.forEach(month => {
            const data = summary[month];
            
            // Título del Mes y Total
            html += `<h3>Resumen de ${month} - Total: <span style="color: #c0392b;">$${data.total}</span></h3>`;
            html += '<ul>';
            
            // Lista de categorías
            for (const category in data.categories) {
                const catTotal = parseFloat(data.categories[category]).toFixed(2);
                html += `<li>${category.charAt(0).toUpperCase() + category.slice(1)}: $${catTotal}</li>`;
            }
            html += '</ul>';
        });

        this.summaryOutput.innerHTML = html;
    }

    // Limpia el formulario
    _clearInputs() {
        this.form.reset();
        // Opcional: restablecer la fecha a hoy
        document.getElementById('date').value = new Date().toISOString().split('T')[0];
    }

    // Enlazar evento: Cuando se envía el formulario
    bindAddExpense(handler) {
        this.form.addEventListener('submit', event => {
            event.preventDefault();
            
            const data = {
                description: document.getElementById('description').value.trim(),
                amount: document.getElementById('amount').value,
                category: document.getElementById('category').value,
                date: document.getElementById('date').value
            };
            
            if (data.description && data.amount && data.category) {
                handler(data);
                this._clearInputs();
            } else {
                 alert('Por favor, rellene todos los campos.');
            }
        });
    }
}