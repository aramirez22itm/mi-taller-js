// VISTA: Dibuja la UI de filtros y la lista de resultados.
class RecipeView {
    constructor() {
        this.resultsContainer = document.getElementById('resultsContainer');
        this.categorySelect = document.getElementById('categoryFilter');
        this.ingredientsInput = document.getElementById('ingredientsFilter');
        this.maxTimeInput = document.getElementById('maxTimeFilter');
    }

    // Dibuja la lista de recetas filtradas
    displayRecipes(recipes) {
        this.resultsContainer.innerHTML = '';
        
        if (recipes.length === 0) {
            this.resultsContainer.innerHTML = '<p>No se encontraron recetas con los criterios seleccionados.</p>';
            return;
        }

        recipes.forEach(recipe => {
            const saveBtnText = recipe.saved ? '⭐ Guardada' : 'Guardar';
            
            const recipeDiv = document.createElement('div');
            recipeDiv.className = 'recipe-card';
            recipeDiv.innerHTML = `
                <h3>${recipe.name}</h3>
                <p>Categoría: ${recipe.category.toUpperCase()}</p>
                <p>Tiempo de Preparación: ${recipe.time} min</p>
                <p>Ingredientes clave: ${recipe.ingredients.join(', ')}</p>
                <div class="actions">
                    <button class="save-btn" data-id="${recipe.id}">${saveBtnText}</button>
                    <button class="share-btn" data-name="${recipe.name}">Compartir</button>
                </div>
            `;
            this.resultsContainer.appendChild(recipeDiv);
        });
    }

    // Devuelve los parámetros de filtro actuales (para la BÚSQUEDA y el FILTRADO)
    getFilterParams() {
        return {
            category: this.categorySelect.value,
            ingredientsQuery: this.ingredientsInput.value,
            maxTime: parseInt(this.maxTimeInput.value) || 0
        };
    }

    // Enlazar evento: Cuando el usuario cambia cualquier filtro
    bindFilterChange(handler) {
        this.categorySelect.addEventListener('change', handler);
        this.ingredientsInput.addEventListener('input', handler);
        this.maxTimeInput.addEventListener('input', handler);
    }
    
    // Enlazar eventos: Botones de Guardar/Compartir
    bindActions(toggleSaveHandler) {
        this.resultsContainer.addEventListener('click', event => {
            const id = event.target.dataset.id;
            
            if (event.target.classList.contains('save-btn')) {
                toggleSaveHandler(id); // Llama al controlador para guardar
            } else if (event.target.classList.contains('share-btn')) {
                const name = event.target.dataset.name;
                alert(`Simulación de Compartir: ¡Echa un vistazo a la receta de ${name}!`);
            }
        });
    }
}