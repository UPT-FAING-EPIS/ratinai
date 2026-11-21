describe('RF-09: borrador clínico editable y aprobación', () => {
    it('permite corregir, guardar y aprobar sin valorar la IA', () => {
        cy.env(['MED_EMAIL', 'MED_PASSWORD']).then(({ MED_EMAIL: email, MED_PASSWORD: password }) => {
            if (!email || !password) throw new Error('Defina MED_EMAIL y MED_PASSWORD de pruebas.');
            cy.visit('/views/auth/login.php');
            cy.get('#email').type(email);
            cy.get('#password').type(password, { log: false });
            cy.get('#login-form').submit();
        });
        cy.intercept('GET', '**/AnalisisController.php?action=datos_pdf&id_analisis=902', {
            success: true,
            analisis: {
                id: 902, version_modelo: 'cnn-v2-prueba', tiempo_analisis: 0.2,
                es_retinografia: 1, es_evaluable: 1, motivo_rechazo: null,
                resultado_principal: 'normal', probabilidad_normal: 80,
                probabilidad_diabetes: 10, probabilidad_glaucoma: 6,
                probabilidad_catarata: 4, imagen_path: null,
                estado_informe: 'borrador',
            },
        });
        cy.intercept('POST', '**/AnalisisController.php?action=generar_borrador', {
            success: true, informe: { estado: 'borrador', texto_editado: 'Salida referencial de RetinAI.' },
        }).as('borrador');
        cy.intercept('POST', '**/AnalisisController.php?action=guardar_borrador', { success: true }).as('guardar');
        cy.intercept('POST', '**/AnalisisController.php?action=aprobar_informe', {
            success: true, id_informe: 91, estado_sincronizacion: 'local',
        }).as('aprobar');
        cy.visit('/views/medico/nuevoanalisis.php?reanudar=902');
        cy.wait('@borrador');
        cy.get('#texto-informe').should('be.enabled').clear().type('Interpretación médica revisada.');
        cy.get('#btn-guardar-borrador').click();
        cy.wait('@guardar').its('request.body').then(body => {
            expect(JSON.stringify(body)).to.include('Interpretación médica revisada.');
        });
        cy.get('#btn-aprobar-informe').click();
        cy.wait('@aprobar').its('request.body').then(body => {
            expect(JSON.stringify(body)).to.include('Interpretación médica revisada.');
        });
        cy.get('#btn-pdf').should('be.visible');
        cy.get('#estado-borrador').should('contain.text', 'Informe aprobado');
    });
});
