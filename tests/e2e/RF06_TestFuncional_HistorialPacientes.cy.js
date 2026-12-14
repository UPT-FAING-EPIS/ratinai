/** RF-06: consultar el historial de un paciente con análisis registrados. */
describe('RF-06: Gestión de historial de pacientes', () => {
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

    it('abre el detalle y los análisis del primer paciente del médico', () => {
        cy.get('.paciente-card').first().within(() => {
            cy.get('.paciente-header').click();
            cy.get('.paciente-detalle-wrapper').should('be.visible');
            cy.get('.paciente-detalle-container', { timeout: 10000 }).should('be.visible');
            cy.get('.carpeta-box').first().within(() => {
                cy.get('.carpeta-header').click();
                cy.get('.carpeta-analisis').should('be.visible').and('not.contain.text', 'Carpeta vacía.');
            });
        });
    });
});
