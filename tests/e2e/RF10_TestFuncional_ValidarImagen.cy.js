describe('RF-10: validación de contenido y calidad', () => {
    beforeEach(() => {
        cy.env(['MED_EMAIL', 'MED_PASSWORD']).then(({ MED_EMAIL: email, MED_PASSWORD: password }) => {
            if (!email || !password) throw new Error('Defina MED_EMAIL y MED_PASSWORD de una cuenta de pruebas.');
            cy.visit('/views/auth/login.php');
            cy.get('#email').type(email);
            cy.get('#password').type(password, { log: false });
            cy.get('#login-form').submit();
        });
        cy.intercept('POST', '**/PacienteController.php?action=buscar_registrar', {
            success: true, nuevo: false, paciente: { id: 901, dni: '12345678', codigo_paciente: 'PAC-PRUEBA' },
        });
        cy.intercept('POST', '**/CarpetaController.php?action=listar', { success: true, carpetas: [] });
        cy.visit('/views/medico/nuevoanalisis.php');
        cy.get('#dni-input').type('12345678');
        cy.get('#btn-buscar-paciente').click();
        cy.get('#paciente-result').should('contain.text', 'PAC-PRUEBA');
        cy.get('#ojo-input').select('derecho');
        cy.get('#file-input').selectFile('assets/images/retinopatia_normal.jpg', { force: true });
        cy.get('#validate-btn').should('not.be.disabled');
    });

    it('bloquea la clasificación cuando la imagen no es retinal', () => {
        cy.intercept('POST', '**/AnalisisController.php?action=validar_imagen', {
            success: true,
            data: { validacion: {
                es_retinografia: false, probabilidad_retinografia: 11.2,
                es_evaluable: false, probabilidad_calidad: 0,
                motivo_rechazo: 'La imagen no fue identificada como una retinografía.',
            } },
        }).as('validar');
        cy.get('#validate-btn').click();
        cy.wait('@validar');
        cy.get('#mensaje-validacion-cnn').should('contain.text', 'no fue identificada');
        cy.get('#analyze-btn').should('be.disabled');
        cy.get('#analysis-section').should('not.be.visible');
    });

    it('habilita la clasificación tras superar ambos filtros', () => {
        cy.intercept('POST', '**/AnalisisController.php?action=validar_imagen', {
            success: true,
            data: { validacion: {
                es_retinografia: true, probabilidad_retinografia: 99.4,
                es_evaluable: true, probabilidad_calidad: 96.2, motivo_rechazo: null,
            } },
        }).as('validar');
        cy.get('#validate-btn').click();
        cy.wait('@validar');
        cy.get('#mensaje-validacion-cnn').should('contain.text', 'aprobada');
        cy.get('#analysis-section').should('be.visible');
        cy.get('#analyze-btn').should('not.be.disabled');
    });
});
