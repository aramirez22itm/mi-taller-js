// MODELO: Almacena las recetas (base de datos) y gestiona la búsqueda avanzada.
class RecipeModel {
    constructor() {
        this.allRecipes = [
            { id: 1, name: "Pasta Boloñesa Clásica", category: "italiana", ingredients: ["carne", "tomate", "pasta", "cebolla"], time: 45, saved: false },
            { id: 2, name: "Ensalada César con Pollo", category: "ligera", ingredients: ["lechuga", "pollo", "pan", "queso"], time: 20, saved: false },
            { id: 3, name: "Curry de Garbanzos y Coco", category: "asiatica", ingredients: ["garbanzos", "leche de coco", "curry", "arroz"], time: 35, saved: false },
            { id: 4, name: "Tacos Al Pastor", category: "mexicana", ingredients: ["carne de cerdo", "piña", "tortillas", "cebolla"], time: 60, saved: false },
            { id: 5, name: "Smoothie de Fresa", category: "bebida", ingredients: ["fresa", "leche", "azúcar"], time: 5, saved: false },
        ];
        // Cargar estado de guardado desde localStorage
        this.loadSavedState();
    }
    
    // Simulación de persistencia de estado guardado
    loadSavedState() {
        const savedIds = JSON.parse(localStorage.getItem('savedRecipes')) || [];
        this.allRecipes.forEach(recipe => {
            recipe.saved = savedIds.includes(recipe.id);
        });
    }

    _commitSavedState() {
        const savedIds = this.allRecipes.filter(r => r.saved).map(r => r.id);
        localStorage.setItem('savedRecipes', JSON.stringify(savedIds));
    }

    // Lógica para GUARDAR/DESGUARDAR una receta
    toggleSaved(id) {
        const recipe = this.allRecipes.find(r => r.id === parseInt(id));
        if (recipe) {
            recipe.saved = !recipe.saved;
            this._commitSavedState();
            return recipe.saved;
        }
        return false;
    }

    // Lógica de Negocio: Filtrado por múltiples criterios
    filterRecipes(category, ingredientsQuery, maxTime) {
        let results = this.allRecipes;

        // 1. Filtrar por Categoría (Tipo de Comida)
        if (category && category !== 'all') {
            results = results.filter(r => r.category === category.toLowerCase());
        }

        // 2. Filtrar por Ingredientes (Búsqueda por Ingredientes)
        if (ingredientsQuery) {
            const requiredIngredients = ingredientsQuery.toLowerCase().split(',').map(i => i.trim()).filter(i => i.length > 0);
            
            if (requiredIngredients.length > 0) {
                 results = results.filter(r => 
                    // Verifica que la receta contenga TODOS los ingredientes requeridos
                    requiredIngredients.every(req => r.ingredients.includes(req))
                );
            }
        }

        // 3. Filtrar por Tiempo Máximo
        if (maxTime && maxTime > 0) {
            results = results.filter(r => r.time <= maxTime);
        }

        return results;
    }
}