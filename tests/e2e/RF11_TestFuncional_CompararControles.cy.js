describe('RF-11 — comparación de controles del mismo ojo', () => {
    it('compara dos controles y conserva la interpretación para el médico', () => {
        cy.env(['MED_EMAIL', 'MED_PASSWORD', 'RF11_DNI']).then(({ MED_EMAIL: email, MED_PASSWORD: password, RF11_DNI: dni }) => {
            if (!email || !password || (dni && !/^\d{8}$/.test(dni))) {
                throw new Error('Defina MED_EMAIL y MED_PASSWORD; RF11_DNI, si se usa, debe tener 8 dígitos.');
            }
            cy.visit('/views/auth/login.php');
            cy.get('#email').type(email);
            cy.get('#password').type(password, { log: false });
            cy.get('#login-form').submit();
            cy.visit('/views/medico/pacientes.php');
            if (dni) {
                cy.get('#hist-dni').type(dni);
                cy.contains('.paciente-card', dni).find('.paciente-header').click();
            } else {
                cy.get('.paciente-card').first().find('.paciente-header').click();
            }
        });
        cy.get('.paciente-detalle-wrapper').should('be.visible');
        cy.get('.paciente-detalle-container').then($detalle => {
            const derechos = $detalle.find('.selector-comparacion[data-ojo="derecho"]');
            const izquierdos = $detalle.find('.selector-comparacion[data-ojo="izquierdo"]');
            const controles = derechos.length >= 2 ? derechos : izquierdos;
            expect(controles.length, 'dos controles del mismo ojo para el paciente de prueba').to.be.at.least(2);

            const primero = controles[0];
            const segundo = controles[1];
            const carpetas = [...new Set([primero.closest('.carpeta-box'), segundo.closest('.carpeta-box')])];
            carpetas.forEach(carpeta => {
                cy.wrap(carpeta).find('.carpeta-analisis').then($analisis => {
                    if (!$analisis.is(':visible')) cy.wrap(carpeta).find('.carpeta-header').click();
                });
            });
            cy.wrap(primero).check();
            cy.wrap(segundo).check();
        });
        cy.get('#comparar-controles').should('not.be.disabled').click();

        cy.get('#resultado-comparacion').should('be.visible');
        cy.contains('Comparación de controles del mismo ojo').should('be.visible');
        cy.contains('la interpretación del cambio corresponde al médico').should('be.visible');
    });
});
