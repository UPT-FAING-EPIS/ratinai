describe('RF-12: almacenamiento institucional', () => {
    it('muestra la conexión y permite reintentar una sincronización fallida', () => {
        cy.env(['ADM_EMAIL', 'ADM_PASSWORD']).then(({ ADM_EMAIL: email, ADM_PASSWORD: password }) => {
            if (!email || !password) {
                throw new Error('Defina ADM_EMAIL y ADM_PASSWORD de pruebas.');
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
            cy.visit('/views/admin/integraciones.php');
            cy.contains('h1', 'Almacenamiento de informes').should('be.visible');
            cy.contains('Sincronizaciones de informes').should('be.visible');
            cy.get('#establecimiento option:selected').invoke('val').should('match', /^\d+$/);
            cy.clock();
            cy.get('#probar-conexion').click();
            cy.wait('@conexion');
            cy.get('#toast').should('contain.text', 'Conexión correcta');
            cy.get('tbody').then($tbody => {
                const filaFallida = $tbody.find('td.estado-fallida').first().closest('tr');
                if (!filaFallida.length) {
                    throw new Error('RF-12 necesita una sincronización fallida visible para probar el reintento.');
                }
                const sync = filaFallida.find('.reintentar').attr('data-id');
                expect(sync, 'ID de sincronización fallida').to.match(/^\d+$/);
                cy.wrap(filaFallida).find('.reintentar').click();
                cy.wait('@reintento').its('request.body').then(body => {
                    expect(JSON.stringify(body)).to.include(String(sync));
                });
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
