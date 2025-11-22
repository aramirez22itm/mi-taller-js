/* ============= MODELO ============= */

class SurveyModel {
  constructor() {
    this.surveys = [];
    this.nextId = 1;
  }

  createSurvey(title, question, optionsTexts) {
    const cleanOptions = optionsTexts
      .map(t => t.trim())
      .filter(t => t.length > 0);

    if (!title.trim() || !question.trim() || cleanOptions.length < 2) {
      throw new Error("Debe tener título, pregunta y al menos 2 opciones.");
    }

    const survey = {
      id: this.nextId++,
      title: title.trim(),
      question: question.trim(),
      options: cleanOptions.map(text => ({
        text,
        votes: 0
      })),
      createdAt: new Date()
    };

    this.surveys.push(survey);
    return survey;
  }

  getSurveys() {
    return this.surveys;
  }

  getSurveyById(id) {
    return this.surveys.find(s => s.id === id) || null;
  }

  addResponse(surveyId, optionIndex) {
    const survey = this.getSurveyById(surveyId);
    if (!survey) throw new Error("Encuesta no encontrada.");
    if (optionIndex < 0 || optionIndex >= survey.options.length) {
      throw new Error("Opción inválida.");
    }
    survey.options[optionIndex].votes += 1;
  }

  getResults(surveyId) {
    const survey = this.getSurveyById(surveyId);
    if (!survey) throw new Error("Encuesta no encontrada.");
    const totalVotes = survey.options.reduce((acc, o) => acc + o.votes, 0);

    const options = survey.options.map(o => ({
      text: o.text,
      votes: o.votes,
      percentage: totalVotes ? (o.votes * 100) / totalVotes : 0
    }));

    return { survey, totalVotes, options };
  }
}

/* ============= VISTA ============= */

class SurveyView {
  constructor() {
    // Crear
    this.titleInput = document.getElementById("surveyTitle");
    this.questionInput = document.getElementById("surveyQuestion");
    this.optionsContainer = document.getElementById("optionsContainer");
    this.addOptionBtn = document.getElementById("addOptionBtn");
    this.saveSurveyBtn = document.getElementById("saveSurveyBtn");
    this.createMessageEl = document.getElementById("createMessage");

    // Responder
    this.surveySelect = document.getElementById("surveySelect");
    this.questionContainer = document.getElementById("questionContainer");
    this.submitAnswerBtn = document.getElementById("submitAnswerBtn");
    this.answerMessageEl = document.getElementById("answerMessage");

    // Resultados
    this.resultsContainer = document.getElementById("resultsContainer");
    this.chartCanvas = document.getElementById("resultsChart");
    this.chartCtx = this.chartCanvas.getContext("2d");

    // Callbacks que seteará el controlador
    this.onAddOption = null;
    this.onSaveSurvey = null;
    this.onSelectSurvey = null;
    this.onSubmitAnswer = null;

    this._attachEvents();

    // Agregar dos opciones por defecto
    this.renderOptionsInputs(["Opción 1", "Opción 2"]);
  }

  _attachEvents() {
    this.addOptionBtn.addEventListener("click", () => {
      if (this.onAddOption) this.onAddOption();
    });

    this.saveSurveyBtn.addEventListener("click", () => {
      if (this.onSaveSurvey) this.onSaveSurvey();
    });

    this.surveySelect.addEventListener("change", () => {
      if (this.onSelectSurvey) {
        const id = parseInt(this.surveySelect.value, 10);
        this.onSelectSurvey(isNaN(id) ? null : id);
      }
    });

    this.submitAnswerBtn.addEventListener("click", () => {
      if (this.onSubmitAnswer) this.onSubmitAnswer();
    });
  }

  /* ==== Crear encuesta ==== */

  getOptionsTexts() {
    const inputs = this.optionsContainer.querySelectorAll(".option-row input");
    return Array.from(inputs).map(inp => inp.value);
  }

  renderOptionsInputs(initialValues = []) {
    this.optionsContainer.innerHTML = "";
    const values = initialValues.length ? initialValues : [ "", "" ];
    values.forEach(text => this._addOptionRow(text));
  }

  addEmptyOptionInput() {
    this._addOptionRow("");
  }

  _addOptionRow(text) {
    const row = document.createElement("div");
    row.classList.add("option-row");

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Texto de opción";
    input.value = text || "";

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.classList.add("remove-option-btn");
    removeBtn.textContent = "✕";
    removeBtn.title = "Eliminar opción";

    removeBtn.addEventListener("click", () => {
      row.remove();
    });

    row.appendChild(input);
    row.appendChild(removeBtn);
    this.optionsContainer.appendChild(row);
  }

  clearCreateForm() {
    this.titleInput.value = "";
    this.questionInput.value = "";
    this.renderOptionsInputs(["Opción 1", "Opción 2"]);
  }

  showCreateMessage(msg, isError = false) {
    this.createMessageEl.textContent = msg;
    this.createMessageEl.style.color = isError ? "#fecaca" : "#a5b4fc";
  }

  /* ==== Listado y responder ==== */

  renderSurveyList(surveys) {
    this.surveySelect.innerHTML = "";

    if (!surveys.length) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "-- No hay encuestas --";
      this.surveySelect.appendChild(opt);
      this.questionContainer.innerHTML = "";
      this.submitAnswerBtn.disabled = true;
      this.clearResults();
      return;
    }

    const defaultOpt = document.createElement("option");
    defaultOpt.value = "";
    defaultOpt.textContent = "-- Selecciona una encuesta --";
    this.surveySelect.appendChild(defaultOpt);

    surveys.forEach(s => {
      const opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = `${s.id}. ${s.title}`;
      this.surveySelect.appendChild(opt);
    });
  }

  renderSurveyQuestion(survey) {
    if (!survey) {
      this.questionContainer.innerHTML = "";
      this.submitAnswerBtn.disabled = true;
      return;
    }

    this.questionContainer.innerHTML = "";

    const questionEl = document.createElement("div");
    questionEl.classList.add("question-title");
    questionEl.textContent = survey.question;

    const optionsEl = document.createElement("div");
    optionsEl.classList.add("answer-options");

    survey.options.forEach((opt, idx) => {
      const label = document.createElement("label");
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "answerOption";
      radio.value = idx;
      label.appendChild(radio);
      label.appendChild(document.createTextNode(" " + opt.text));
      optionsEl.appendChild(label);
    });

    this.questionContainer.appendChild(questionEl);
    this.questionContainer.appendChild(optionsEl);

    this.submitAnswerBtn.disabled = false;
  }

  getSelectedAnswerIndex() {
    const radios = this.questionContainer.querySelectorAll("input[type=radio][name=answerOption]");
    const selected = Array.from(radios).find(r => r.checked);
    if (!selected) return null;
    return parseInt(selected.value, 10);
  }

  showAnswerMessage(msg, isError = false) {
    this.answerMessageEl.textContent = msg;
    this.answerMessageEl.style.color = isError ? "#fecaca" : "#a5b4fc";
  }

  /* ==== Resultados ==== */

  renderResults(results) {
    if (!results) {
      this.clearResults();
      return;
    }

    const { survey, totalVotes, options } = results;

    this.resultsContainer.innerHTML = "";

    const summary = document.createElement("p");
    summary.textContent = `Total de respuestas: ${totalVotes}`;
    this.resultsContainer.appendChild(summary);

    const table = document.createElement("table");
    table.classList.add("results-table");

    const thead = document.createElement("thead");
    thead.innerHTML = `
      <tr>
        <th>Opción</th>
        <th>Votos</th>
        <th>%</th>
      </tr>`;
    table.appendChild(thead);

    const tbody = document.createElement("tbody");
    options.forEach(o => {
      const tr = document.createElement("tr");
      const pct = o.percentage.toFixed(1) + "%";
      tr.innerHTML = `
        <td>${o.text}</td>
        <td>${o.votes}</td>
        <td>${pct}</td>
      `;
      tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    this.resultsContainer.appendChild(table);

    this.drawBarChart(options);
  }

  clearResults() {
    this.resultsContainer.innerHTML = "<p>Sin resultados aún.</p>";
    this.clearChart();
  }

  clearChart() {
    this.chartCtx.clearRect(0, 0, this.chartCanvas.width, this.chartCanvas.height);
  }

  drawBarChart(options) {
    this.clearChart();
    const ctx = this.chartCtx;
    const width = this.chartCanvas.width;
    const height = this.chartCanvas.height;

    const maxVotes = Math.max(1, ...options.map(o => o.votes));
    const barWidth = width / (options.length * 1.4);
    const gap = barWidth * 0.4;
    const originX = 30;
    const originY = height - 25;

    ctx.fillStyle = "#e5e7eb";
    ctx.font = "11px system-ui";

    // Eje X
    ctx.beginPath();
    ctx.moveTo(originX, originY);
    ctx.lineTo(width - 10, originY);
    ctx.strokeStyle = "#4b5563";
    ctx.stroke();

    options.forEach((o, idx) => {
      const x = originX + idx * (barWidth + gap);
      const barHeight = maxVotes ? (o.votes / maxVotes) * (height - 60) : 0;
      const y = originY - barHeight;

      // Barra
      ctx.fillStyle = "#3b82f6";
      ctx.fillRect(x, y, barWidth, barHeight);

      // Valor
      ctx.fillStyle = "#e5e7eb";
      ctx.textAlign = "center";
      ctx.fillText(o.votes, x + barWidth / 2, y - 4);

      // Etiqueta (texto recortado)
      const label = o.text.length > 10 ? o.text.slice(0, 10) + "…" : o.text;
      ctx.save();
      ctx.translate(x + barWidth / 2, originY + 12);
      ctx.rotate(-Math.PI / 8);
      ctx.fillText(label, 0, 0);
      ctx.restore();
    });
  }
}

/* ============= CONTROLADOR ============= */

class SurveyController {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    // Bind callbacks
    this.view.onAddOption = this.handleAddOption.bind(this);
    this.view.onSaveSurvey = this.handleSaveSurvey.bind(this);
    this.view.onSelectSurvey = this.handleSelectSurvey.bind(this);
    this.view.onSubmitAnswer = this.handleSubmitAnswer.bind(this);

    this.refreshSurveyList();
  }

  handleAddOption() {
    this.view.addEmptyOptionInput();
  }

  handleSaveSurvey() {
    try {
      const title = this.view.titleInput.value;
      const question = this.view.questionInput.value;
      const options = this.view.getOptionsTexts();

      const survey = this.model.createSurvey(title, question, options);
      this.view.showCreateMessage(`Encuesta "${survey.title}" creada con éxito.`);
      this.view.clearCreateForm();

      this.refreshSurveyList();
    } catch (err) {
      this.view.showCreateMessage(err.message, true);
    }
  }

  handleSelectSurvey(id) {
    if (!id) {
      this.view.renderSurveyQuestion(null);
      this.view.clearResults();
      return;
    }
    const survey = this.model.getSurveyById(id);
    this.view.renderSurveyQuestion(survey);

    const results = this.model.getResults(id);
    this.view.renderResults(results);
    this.view.showAnswerMessage("");
  }

  handleSubmitAnswer() {
    const id = parseInt(this.view.surveySelect.value, 10);
    if (isNaN(id)) {
      this.view.showAnswerMessage("Selecciona una encuesta primero.", true);
      return;
    }

    const optionIndex = this.view.getSelectedAnswerIndex();
    if (optionIndex === null) {
      this.view.showAnswerMessage("Selecciona una opción para responder.", true);
      return;
    }

    try {
      this.model.addResponse(id, optionIndex);
      const results = this.model.getResults(id);
      this.view.renderResults(results);
      this.view.showAnswerMessage("¡Respuesta registrada! Gracias por participar.");
    } catch (err) {
      this.view.showAnswerMessage(err.message, true);
    }
  }

  refreshSurveyList() {
    const surveys = this.model.getSurveys();
    this.view.renderSurveyList(surveys);
  }
}

/* INICIALIZACIÓN  */

document.addEventListener("DOMContentLoaded", () => {
  const model = new SurveyModel();
  const view = new SurveyView();
  new SurveyController(model, view);
});
