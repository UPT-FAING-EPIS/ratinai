describe('RF-13: valoración médica opcional', () => {
    it('pospone y registra una discrepancia sin alterar la salida CNN', () => {
        cy.env(['MED_EMAIL', 'MED_PASSWORD']).then(({ MED_EMAIL: email, MED_PASSWORD: password }) => {
            if (!email || !password) throw new Error('Defina MED_EMAIL y MED_PASSWORD de una cuenta de pruebas.');
            cy.visit('/views/auth/login.php');
            cy.get('#email').type(email);
            cy.get('#password').type(password, { log: false });
            cy.get('#login-form').submit();
        });
        cy.intercept('GET', '**/AnalisisController.php?action=datos_pdf&id_analisis=901', {
            success: true,
            analisis: {
                id: 901, version_modelo: 'cnn-v2-prueba', tiempo_analisis: 0.2,
                es_retinografia: 1, es_evaluable: 1, motivo_rechazo: null,
                resultado_principal: 'normal', probabilidad_principal: 80,
                probabilidad_normal: 80, probabilidad_diabetes: 10,
                probabilidad_glaucoma: 6, probabilidad_catarata: 4,
                imagen_path: null, estado_informe: 'borrador',
            },
        });
        cy.intercept('POST', '**/AnalisisController.php?action=generar_borrador', {
            success: true, informe: { estado: 'borrador', texto_editado: 'Borrador de prueba.' },
        });
        cy.intercept('POST', '**/AnalisisController.php?action=valorar_resultado', req => {
            req.reply({ success: true });
        }).as('valoracion');
        cy.visit('/views/medico/nuevoanalisis.php?reanudar=901');
        cy.get('#result-col').should('be.visible');
        cy.get('#result-title').invoke('text').as('resultadoInicial');
        cy.get('[data-valoracion="evaluar_despues"]').click();
        cy.wait('@valoracion').its('request.body').then(body => {
            expect(JSON.stringify(body)).to.include('evaluar_despues');
        });
        cy.get('#estado-valoracion').should('contain.text', 'guardada');
        cy.get('[data-valoracion="discrepo"]').click();
        cy.get('#estado-valoracion').should('contain.text', 'motivo');
        cy.get('#motivo-discrepancia').type('Interpretación clínica diferente');
        cy.get('#comentario-discrepancia').type('Hallazgo de prueba.');
        cy.get('[data-valoracion="discrepo"]').click();
        cy.wait('@valoracion').its('request.body').then(body => {
            expect(JSON.stringify(body)).to.include('discrepo');
            expect(JSON.stringify(body)).to.include('Interpretación clínica diferente');
        });
        cy.get('#estado-valoracion').should('contain.text', 'guardada');
        cy.get('@resultadoInicial').then(texto => cy.get('#result-title').should('have.text', texto));
    });
});
