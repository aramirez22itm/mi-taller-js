// CONTROLADOR: Conecta los filtros de la Vista con la lógica de filtrado del Modelo.
class RecipeController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // 1. Inicializa la vista con todas las recetas
        this.updateView();

        // 2. Enlaza los manejadores de eventos (cambios de filtros y acciones)
        this.view.bindFilterChange(this.handleFilterChange);
        this.view.bindActions(this.handleToggleSave);
    }
    
    // Función central: Pide los datos al Modelo (con filtros) y actualiza la Vista
    updateView = () => {
        // 1. Obtener los parámetros de filtrado (incluyendo tipo de comida e ingredientes)
        const { category, ingredientsQuery, maxTime } = this.view.getFilterParams();
        
        // 2. Llamar al Modelo para aplicar la lógica de filtrado/búsqueda
        const filteredRecipes = this.model.filterRecipes(category, ingredientsQuery, maxTime);
        
        // 3. Actualizar la Vista con los resultados del Modelo
        this.view.displayRecipes(filteredRecipes);
    }

    // Manejador de eventos: Si algo cambia en los filtros, actualiza la Vista
    handleFilterChange = () => {
        this.updateView();
    }
    
    // Manejador para la acción de Guardar (simulada)
    handleToggleSave = (id) => {
        const isSaved = this.model.toggleSaved(id);
        
        // No necesitamos que el Modelo nos notifique, simplemente actualizamos la vista
        this.updateView(); 
        
        alert(isSaved ? 'Receta guardada!' : 'Receta eliminada de guardados.');
    }
}