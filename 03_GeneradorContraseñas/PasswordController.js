// CONTROLADOR: Llama al Modelo con las opciones de la Vista.
class PasswordController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // Inicializa la primera contraseña
        this.handleGenerateRequest(this.view.getOptions());

        // Enlaza eventos
        this.view.bindGenerate(this.handleGenerateRequest);
    }

    handleGenerateRequest = (options) => {
        // 1. El controlador pasa las opciones de la Vista al Modelo
        this.model.setOptions(options);

        // 2. El controlador toma la contraseña generada
        const password = this.model.getPassword();

        // 3. El controlador actualiza la Vista
        this.view.displayPassword(password);
    }
}