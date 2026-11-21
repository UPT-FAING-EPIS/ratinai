describe('RF-11 — comparación de controles del mismo ojo', () => {
    it('compara dos controles y conserva la interpretación para el médico', () => {
        cy.env(['MED_EMAIL', 'MED_PASSWORD', 'RF11_DNI']).then(({ MED_EMAIL: email, MED_PASSWORD: password, RF11_DNI: dni }) => {
            if (!email || !password || !/^\d{8}$/.test(dni || '')) {
                throw new Error('Defina MED_EMAIL, MED_PASSWORD y RF11_DNI de pruebas.');
            }
            cy.visit('/views/auth/login.php');
            cy.get('#email').type(email);
            cy.get('#password').type(password, { log: false });
            cy.get('#login-form').submit();
            cy.visit('/views/medico/pacientes.php');
            cy.get('#hist-dni').type(dni);
            cy.contains('.paciente-card', dni).find('.paciente-header').click();
        });
        cy.get('.paciente-detalle-wrapper').should('be.visible');
        cy.contains('.carpeta-header', 'Análisis sin carpeta').click();
        cy.get('.selector-comparacion[data-ojo="derecho"]').should('have.length.at.least', 2);
        cy.get('.selector-comparacion[data-ojo="derecho"]').eq(0).check();
        cy.get('.selector-comparacion[data-ojo="derecho"]').eq(1).check();
        cy.get('#comparar-controles').should('not.be.disabled').click();

        cy.get('#resultado-comparacion').should('be.visible');
        cy.contains('Comparación de controles del mismo ojo').should('be.visible');
        cy.contains('la interpretación del cambio corresponde al médico').should('be.visible');
    });
});
