// MODELO: Almacena encuestas, respuestas y realiza el análisis estadístico.
class SurveyModel {
    constructor() {
        // Almacenamiento: { id: { title, questions: [], responses: [] } }
        this.surveys = JSON.parse(localStorage.getItem('surveys')) || {}; 
    }

    _commit() {
        localStorage.setItem('surveys', JSON.stringify(this.surveys));
    }

    createSurvey(title, questions) {
        const id = Date.now().toString();
        this.surveys[id] = { 
            title, 
            questions, 
            responses: [] 
        };
        this._commit();
        return id;
    }

    submitResponse(surveyId, answers) {
        if (this.surveys[surveyId]) {
            this.surveys[surveyId].responses.push({ timestamp: new Date().toISOString(), answers });
            this._commit();
            return true;
        }
        return false;
    }
    
    getSurveyList() {
        return Object.keys(this.surveys).map(id => ({
            id,
            title: this.surveys[id].title,
            responseCount: this.surveys[id].responses.length
        }));
    }

    // Lógica de Negocio: Análisis de resultados
    getResults(surveyId) {
        const survey = this.surveys[surveyId];
        if (!survey) return null;

        const totalResponses = survey.responses.length;
        
        const analysis = survey.questions.map((q, qIndex) => {
            const counts = {};
            
            // Contar las respuestas
            survey.responses.forEach(response => {
                const answer = response.answers[qIndex]; // Accede a la respuesta de la pregunta qIndex
                counts[answer] = (counts[answer] || 0) + 1;
            });
            
            // Calcular porcentajes
            const results = {};
            for (const option in counts) {
                results[option] = {
                    count: counts[option],
                    percentage: ((counts[option] / totalResponses) * 100).toFixed(1) + '%'
                };
            }
            return { question: q.text, results };
        });

        return { title: survey.title, totalResponses, analysis };
    }
}