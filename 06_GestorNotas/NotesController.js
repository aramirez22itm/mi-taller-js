// CONTROLADOR: Conecta la Vista (entrada/filtros) con el Modelo (datos/búsqueda).
class NotesController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // 1. Suscribe el controlador a los cambios internos del modelo
        this.model.bindNotesListChanged(this.updateView);

        // 2. Inicializa la vista con todas las notas
        this.updateView();

        // 3. Enlaza los manejadores de eventos (acciones y filtros)
        this.view.bindAddNote(this.handleAddNote);
        this.view.bindDeleteNote(this.handleDeleteNote);
        this.view.bindFilterChange(this.handleFilterChange);
    }
    
    // Función central: Pide los datos al Modelo (con filtros) y actualiza la Vista
    updateView = () => {
        // 1. Obtiene los parámetros de BÚSQUEDA y ORGANIZACIÓN de la Vista
        const { query, category } = this.view.getFilterParams();
        
        // 2. Pide al Modelo que ejecute la lógica de filtrado/búsqueda
        const filteredNotes = this.model.searchNotes(query, category);
        
        // 3. Actualiza la Vista con el resultado
        this.view.displayNotes(filteredNotes);
    }

    // Manejadores de eventos (interacción con el Modelo)
    handleAddNote = (title, content, category) => { 
        this.model.addNote(title, content, category);
        // updateView() es llamado implícitamente por el commit del Modelo
    }

    handleDeleteNote = (id) => {
        this.model.deleteNote(id);
        // updateView() es llamado implícitamente por el commit del Modelo
    }

    // Manejador de eventos de filtro/búsqueda: Dispara el redibujado
    handleFilterChange = () => {
        // Si el filtro o la búsqueda cambian, el controlador solo necesita actualizar la vista
        this.updateView();
    }
}