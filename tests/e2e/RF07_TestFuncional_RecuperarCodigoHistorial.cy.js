/** RF-07: recuperar el código de historial por DNI. */
describe('RF-07: Recuperar código de historial', () => {
    beforeEach(() => {
        cy.env(['MED_EMAIL', 'MED_PASSWORD']).then(({ MED_EMAIL: email, MED_PASSWORD: password }) => {
            if (!email || !password) throw new Error('Defina MED_EMAIL y MED_PASSWORD de una cuenta de pruebas.');
            cy.visit('/views/auth/login.php');
            cy.get('#email').type(email);
            cy.get('#password').type(password, { log: false });
            cy.get('#login-form').submit();
        });
        cy.visit('/views/medico/pacientes.php');
    });

    it('muestra el código para un DNI registrado del médico', () => {
        cy.get('.paciente-card').first().invoke('attr', 'data-busqueda').then(value => {
            const dni = value.match(/\b\d{8}\b/)?.[0];
            expect(dni, 'DNI del paciente de prueba').to.match(/^\d{8}$/);
            cy.get('#hist-dni').type(dni);
        });
        cy.get('#buscar-historial').click();
        cy.get('#history-search-note')
            .should('be.visible')
            .and('contain.text', 'Paciente encontrado. Código de historial:');
        cy.get('#history-search-note .history-code').should('not.be.empty');
    });

    it('muestra un mensaje claro cuando el DNI no existe', () => {
        cy.env(['RF07_DNI_INEXISTENTE']).then(({ RF07_DNI_INEXISTENTE: dni = '00000000' }) => {
            cy.get('#hist-dni').type(dni);
        });
        cy.get('#buscar-historial').click();
        cy.get('#history-search-note')
            .should('be.visible')
            .and('contain.text', 'No se encontraron pacientes que coincidan con la búsqueda.');
    });
});
