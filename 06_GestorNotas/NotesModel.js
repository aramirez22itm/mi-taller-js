// MODELO: Almacena el estado de las notas y maneja la lógica de búsqueda/filtrado.
class NotesModel {
    constructor() {
        // Carga de notas desde el almacenamiento local
        this.notes = JSON.parse(localStorage.getItem('notes')) || [];
    }
    
    // Propiedad que será asignada por el Controlador para notificar cambios
    bindNotesListChanged(callback) {
        this.onNotesListChanged = callback;
    }

    _commit(notes) {
        this.notes = notes;
        localStorage.setItem('notes', JSON.stringify(notes));
        // NOTIFICACIÓN: Llama a la función que el Controlador le ha proporcionado
        if (this.onNotesListChanged) {
            this.onNotesListChanged();
        }
    }

    addNote(title, content, category) {
        if (!title || !content) return;
        
        const newNote = {
            id: Date.now(),
            title,
            content,
            category: category.toLowerCase(),
            timestamp: new Date().toLocaleDateString('es-ES') // Formato legible
        };
        // Agregamos la nota al inicio de la lista
        this._commit([newNote, ...this.notes]); 
    }

    deleteNote(id) {
        const noteId = parseInt(id);
        const notes = this.notes.filter(note => note.id !== noteId);
        this._commit(notes);
    }
    
    // Lógica de Negocio: Búsqueda y Filtrado
    searchNotes(query, categoryFilter) {
        let results = this.notes;
        
        // 1. Filtrar por categoría (Organización)
        if (categoryFilter && categoryFilter !== 'all') {
            results = results.filter(note => note.category === categoryFilter.toLowerCase());
        }
        
        // 2. Filtrar por término de búsqueda
        if (query) {
            const lowerQuery = query.toLowerCase();
            results = results.filter(note =>
                note.title.toLowerCase().includes(lowerQuery) ||
                note.content.toLowerCase().includes(lowerQuery)
            );
        }

        return results;
    }
}