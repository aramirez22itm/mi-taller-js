// CONTROLADOR: Gestiona la navegación (lista, responder, resultados) y la comunicación con el Modelo.
class SurveyController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // Crear una encuesta de ejemplo al inicio si no existe ninguna
        if (Object.keys(this.model.surveys).length === 0) {
            this.model.createSurvey(
                "¿Cuál es tu color favorito?",
                [{ text: "Color Favorito", options: ["Rojo", "Azul", "Verde"] }]
            );
        }

        // 1. Inicializa la vista con la lista
        this.updateSurveyList();

        // 2. Enlaza los manejadores de eventos
        this.view.bindListActions(this.handleListAction);
        this.view.bindSubmitResponse(this.handleSubmitResponse);

        // 3. Suscripción
        this.model._commit = this.updateSurveyList.bind(this);
    }

    // Función central: Muestra la lista de encuestas
    updateSurveyList = () => {
        const surveys = this.model.getSurveyList();
        this.view.displaySurveyList(surveys);
    }
    
    // Manejador: Cuando se hace clic en Responder o Ver Resultados
    handleListAction = (action, surveyId) => {
        const surveyData = this.model.surveys[surveyId];
        
        if (action === 'respond') {
            this.view.renderResponseForm(surveyId, surveyData);
        } else if (action === 'results') {
            const results = this.model.getResults(surveyId);
            this.view.displayResults(results);
        }
    }

    // Manejador: Cuando se envía una respuesta
    handleSubmitResponse = (surveyId, answers) => {
        this.model.submitResponse(surveyId, answers);
        alert('Respuesta enviada. La lista de encuestas se actualizará.');
        this.updateSurveyList();
        this.view.responseArea.innerHTML = ''; // Limpiar formulario
    }
}