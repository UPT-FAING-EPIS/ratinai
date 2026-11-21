describe('RF-12: almacenamiento institucional', () => {
    it('muestra la conexión y permite reintentar una sincronización fallida', () => {
        cy.env(['ADM_EMAIL', 'ADM_PASSWORD', 'RF12_ESTABLISHMENT_ID', 'RF12_SYNC_ID']).then(({ ADM_EMAIL: email, ADM_PASSWORD: password, RF12_ESTABLISHMENT_ID: establishment, RF12_SYNC_ID: sync }) => {
            if (!email || !password || !establishment || !sync) {
                throw new Error('Defina ADM_EMAIL, ADM_PASSWORD, RF12_ESTABLISHMENT_ID y RF12_SYNC_ID de pruebas.');
            }
            cy.visit('/views/auth/login.php');
            cy.get('#email').type(email);
            cy.get('#password').type(password, { log: false });
            cy.get('#login-form').submit();
            cy.intercept('POST', '**/IntegracionController.php?action=probar', {
                success: true, mensaje: 'Conexión correcta con proveedor de prueba.',
            }).as('conexion');
            cy.intercept('POST', '**/IntegracionController.php?action=reintentar', {
                success: true, mensaje: 'Informe sincronizado correctamente.',
            }).as('reintento');
            cy.visit(`/views/admin/integraciones.php?establecimiento=${establishment}`);
            cy.contains('h1', 'Almacenamiento de informes').should('be.visible');
            cy.contains('Sincronizaciones de informes').should('be.visible');
            cy.clock();
            cy.get('#probar-conexion').click();
            cy.wait('@conexion');
            cy.get('#toast').should('contain.text', 'Conexión correcta');
            cy.get(`.reintentar[data-id="${sync}"]`).click();
            cy.wait('@reintento').its('request.body').then(body => {
                expect(JSON.stringify(body)).to.include(String(sync));
            });
            cy.get('#toast').should('contain.text', 'sincronizado');
        });
    });

    it('muestra al Super Admin solo estadísticas agregadas', () => {
        cy.env(['SAD_EMAIL', 'SAD_PASSWORD']).then(({ SAD_EMAIL: email, SAD_PASSWORD: password }) => {
            if (!email || !password) throw new Error('Defina SAD_EMAIL y SAD_PASSWORD de pruebas.');
            cy.visit('/views/auth/login.php');
            cy.get('#email').type(email);
            cy.get('#password').type(password, { log: false });
            cy.get('#login-form').submit();
            cy.visit('/views/superadmin/calidad_modelo.php');
            cy.contains('h1', 'Seguimiento del modelo').should('be.visible');
            cy.contains('Estado del almacenamiento de informes').should('be.visible');
            cy.get('body').should('not.contain', 'DNI');
        });
    });
});
