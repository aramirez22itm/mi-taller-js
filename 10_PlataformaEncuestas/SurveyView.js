// VISTA: Dibuja la UI de la lista, el formulario de respuesta y los resultados.
class SurveyView {
    constructor() {
        this.surveyList = document.getElementById('surveyList');
        this.responseArea = document.getElementById('responseArea');
        this.resultsArea = document.getElementById('resultsArea');
    }

    // Dibuja la lista de encuestas disponibles
    displaySurveyList(surveys) {
        this.surveyList.innerHTML = '<h3>Encuestas Disponibles</h3>';
        if (surveys.length === 0) {
            this.surveyList.innerHTML += '<p>No hay encuestas creadas.</p>';
            return;
        }

        surveys.forEach(survey => {
            const div = document.createElement('div');
            div.innerHTML = `
                <h4>${survey.title} (${survey.responseCount} respuestas)</h4>
                <button class="respond-btn" data-id="${survey.id}">Responder</button>
                <button class="results-btn" data-id="${survey.id}">Ver Resultados</button>
            `;
            this.surveyList.appendChild(div);
        });
    }

    // Dibuja el formulario para responder una encuesta específica
    renderResponseForm(surveyId, surveyData) {
        let html = `<h2>Responder: ${surveyData.title}</h2><form id="responseForm" data-id="${surveyId}">`;
        
        surveyData.questions.forEach((q, index) => {
            html += `<p><strong>${index + 1}. ${q.text}</strong></p>`;
            q.options.forEach(option => {
                html += `
                    <input type="radio" name="q${index}" value="${option}" required>
                    <label>${option}</label><br>
                `;
            });
            html += '<br>';
        });
        
        html += '<button type="submit">Enviar Respuestas</button></form>';
        this.responseArea.innerHTML = html;
        this.resultsArea.innerHTML = '';
    }
    
    // Dibuja los resultados analizados por el Modelo
    displayResults(results) {
        this.responseArea.innerHTML = '';
        let html = `<h2>Resultados: ${results.title}</h2>`;
        html += `<p>Total de Respuestas: <strong>${results.totalResponses}</strong></p><hr>`;
        
        results.analysis.forEach((q, index) => {
            html += `<h3>Pregunta ${index + 1}: ${q.question}</h3><ul>`;
            
            for (const option in q.results) {
                const data = q.results[option];
                html += `<li>${option}: ${data.count} votos (${data.percentage})</li>`;
            }
            html += '</ul>';
        });

        this.resultsArea.innerHTML = html;
    }

    // Enlazar eventos de la lista
    bindListActions(handler) {
        this.surveyList.addEventListener('click', event => {
            const id = event.target.dataset.id;
            if (!id) return;
            
            if (event.target.classList.contains('respond-btn')) {
                handler('respond', id);
            } else if (event.target.classList.contains('results-btn')) {
                handler('results', id);
            }
        });
    }

    // Enlazar envío del formulario de respuesta
    bindSubmitResponse(handler) {
        document.body.addEventListener('submit', event => {
            if (event.target.id === 'responseForm') {
                event.preventDefault();
                const surveyId = event.target.dataset.id;
                const formData = new FormData(event.target);
                
                const answers = [];
                // Iteramos por las preguntas (asumiendo nombres q0, q1, q2...)
                for (let i = 0; i < event.target.elements.length; i++) {
                    const name = event.target.elements[i].name;
                    if (name.startsWith('q')) {
                        const value = formData.get(name);
                        if (value) answers.push(value);
                    }
                }
                
                handler(surveyId, answers);
            }
        });
    }
}