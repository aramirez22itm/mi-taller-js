// VISTA: Dibuja la UI de edición, listado, y gestiona los filtros.
class NotesView {
    constructor() {
        this.noteForm = document.getElementById('noteForm');
        this.notesContainer = document.getElementById('notesContainer');
        this.searchQuery = document.getElementById('searchQuery');
        this.categoryFilter = document.getElementById('categoryFilter');
    }

    // Dibuja las notas filtradas en el contenedor principal
    displayNotes(notes) {
        this.notesContainer.innerHTML = '';
        
        if (notes.length === 0) {
            this.notesContainer.innerHTML = '<p>No se encontraron notas.</p>';
            return;
        }

        notes.forEach(note => {
            const noteDiv = document.createElement('div');
            noteDiv.className = 'note';
            noteDiv.dataset.id = note.id;
            
            noteDiv.innerHTML = `
                <h3>${note.title} <span class="category-tag">(${note.category.toUpperCase()})</span></h3>
                <p>${note.content.substring(0, 200)}...</p>
                <small>Creada: ${note.timestamp}</small>
                <button class="delete-btn" data-id="${note.id}">Eliminar</button>
            `;
            this.notesContainer.appendChild(noteDiv);
        });
    }

    // Limpia el formulario
    _clearInputs() {
        this.noteForm.reset();
    }

    // Enlazar evento: Cuando se envía el formulario (Guardar nota)
    bindAddNote(handler) {
        this.noteForm.addEventListener('submit', event => {
            event.preventDefault();
            
            const title = document.getElementById('noteTitle').value.trim();
            const content = document.getElementById('noteContent').value.trim();
            const category = document.getElementById('noteCategory').value;
            
            if (title && content) {
                handler(title, content, category); // Llama al controlador para agregar
                this._clearInputs();
            } else {
                alert('El título y el contenido de la nota no pueden estar vacíos.');
            }
        });
    }

    // Enlazar evento: Cuando se hace clic en Eliminar
    bindDeleteNote(handler) {
        this.notesContainer.addEventListener('click', event => {
            if (event.target.classList.contains('delete-btn')) {
                // Confirmación simple antes de eliminar
                if (confirm('¿Estás seguro de que quieres eliminar esta nota?')) {
                    const id = event.target.dataset.id;
                    handler(id); // Llama al controlador para eliminar
                }
            }
        });
    }
    
    // Enlazar evento: Cuando el usuario escribe o cambia el filtro de categoría (Búsqueda y Organización)
    bindFilterChange(handler) {
        // Dispara la actualización al escribir en el campo de búsqueda
        this.searchQuery.addEventListener('input', handler); 
        // Dispara la actualización al cambiar la categoría seleccionada
        this.categoryFilter.addEventListener('change', handler);
    }
    
    // Devuelve los parámetros de filtro actuales que necesita el Controlador
    getFilterParams() {
        return {
            query: this.searchQuery.value.trim(),
            category: this.categoryFilter.value
        };
    }
}