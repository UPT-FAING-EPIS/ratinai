/** RF-05: flujo real de análisis CNN, solo para una instalación de pruebas aislada. */
describe('RF-05: analizar retinografía', () => {
    beforeEach(() => {
        cy.env(['RF05_TEST_DATA_OK', 'MED_EMAIL', 'MED_PASSWORD', 'RF05_PATIENT_DNI']).then(env => {
            if (String(env.RF05_TEST_DATA_OK) !== '1' || !env.MED_EMAIL || !env.MED_PASSWORD || !/^\d{8}$/.test(String(env.RF05_PATIENT_DNI || ''))) {
                throw new Error('Configure RF05_TEST_DATA_OK=1, MED_EMAIL, MED_PASSWORD y RF05_PATIENT_DNI en un entorno aislado.');
            }
            if (new URL(Cypress.config('baseUrl')).hostname.endsWith('.azurewebsites.net')) {
                throw new Error('RF-05 crea un análisis: use una instalación aislada de pruebas.');
            }
            cy.visit('/views/auth/login.php');
            cy.get('#email').type(env.MED_EMAIL);
            cy.get('#password').type(env.MED_PASSWORD, { log: false });
            cy.get('#login-form').submit();
            cy.visit('/views/medico/nuevoanalisis.php');
            cy.get('#dni-input').type(env.RF05_PATIENT_DNI);
            cy.get('#btn-buscar-paciente').click();
            cy.get('#paciente-result').should('contain.text', 'Paciente');
            cy.get('#ojo-input').select('derecho');
        });
    });

    it('valida la imagen y guarda el resultado de la CNN', () => {
        cy.get('#file-input').selectFile('assets/images/retinopatia_normal.jpg', { force: true });
        cy.intercept('POST', '**/AnalisisController.php?action=validar_imagen').as('validar');
        cy.get('#validate-btn').click();
        cy.wait('@validar').its('response.body.data.validacion.es_evaluable').should('eq', true);
        cy.get('#resultado-validacion-cnn').should('have.class', 'aprobada');
        cy.get('#analysis-section').should('be.visible');

        cy.intercept('POST', '**/AnalisisController.php?action=analizar').as('analizar');
        cy.get('#analyze-btn').click();
        cy.wait('@analizar').then(({ response }) => {
            expect(response.statusCode).to.eq(200);
            expect(response.body.success).to.eq(true);
            expect(response.body.data.id_analisis).to.be.greaterThan(0);
            for (const categoria of ['normal', 'diabetes', 'glaucoma', 'catarata']) {
                expect(response.body.data.probabilidades[categoria]).to.be.a('number');
            }
        });
        cy.get('#result-col').should('be.visible');
        cy.get('#estado-retinografia').should('contain.text', 'Retinografía confirmada');
        cy.get('#estado-calidad').should('contain.text', 'Evaluable');
    });

    it('rechaza una imagen ajena a retina antes de analizar', () => {
        cy.get('#file-input').selectFile('assets/images/logo_retinai_fondo_blanco.png', { force: true });
        cy.intercept('POST', '**/AnalisisController.php?action=validar_imagen').as('validar');
        cy.get('#validate-btn').click();
        cy.wait('@validar').then(({ response }) => {
            expect(response.statusCode).to.eq(200);
            expect(response.body.data.validacion.es_retinografia && response.body.data.validacion.es_evaluable).to.eq(false);
        });
        cy.get('#resultado-validacion-cnn').should('have.class', 'rechazada');
        cy.get('#analysis-section').should('not.be.visible');
    });
});
