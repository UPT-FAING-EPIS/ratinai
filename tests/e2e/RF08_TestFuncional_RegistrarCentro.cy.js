describe('RF-08: solicitar registro de establecimiento', () => {
  const pngBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/lXcAAAAASUVORK5CYII=';

  beforeEach(() => {
    cy.visit('/views/auth/solicitud_registro.php');
  });

  it('muestra los campos obligatorios cuando el dueño intenta enviar el formulario vacío', () => {
    cy.get('#submit-btn').click();
    cy.get('#client-error-box').should('be.visible').and('contain', 'complete todos los campos requeridos');
    cy.get('#err-nombre').should('be.visible');
    cy.get('#err-ruc').should('be.visible');
    cy.get('#form-solicitud').should('exist');
  });

  it('rechaza RUC y DNI con formato inválido antes de enviar', () => {
    cy.get('#ruc').type('123');
    cy.get('#dni_titular').type('1234');
    cy.get('#submit-btn').click();
    cy.get('#err-ruc').should('be.visible').and('contain', '11 dígitos');
    cy.get('#err-dni').should('be.visible').and('contain', '8 dígitos');
    cy.get('#form-solicitud').should('exist');
  });

  it('prepara y envía los datos del centro para revisión', () => {
    cy.get('#nombre_centro').type('Centro RF08 de prueba');
    cy.get('#direccion').type('Av. Prueba 123');
    cy.get('#tipo_privado').check({ force: true });
    cy.get('#ruc').type('20123456789');
    cy.get('#dni_titular').type('87654321');
    cy.get('#nombres_titular').type('Titular');
    cy.get('#apellidos_titular').type('Prueba');
    cy.get('#telefono').type('999999999');
    cy.get('#correo_contacto').type('rf08.cypress@example.test');

    // Se simula el correo y se captura el POST final para no crear registros.
    cy.intercept('POST', '**/SolicitudController.php?action=send_code', {
      statusCode: 200,
      body: { success: true },
    }).as('sendCode');
    cy.get('#btn-send-code').click();
    cy.wait('@sendCode');
    cy.get('#code-input-wrap').should('have.class', 'show');
    cy.get('#codigo_verificacion').type('123456');

    cy.get('#file-input').selectFile({
      contents: Cypress.Buffer.from(pngBase64, 'base64'),
      fileName: 'evidencia-prueba.png',
      mimeType: 'image/png',
    }, { force: true });
    cy.get('#evidencia_1_b64').invoke('val').should('include', 'data:image/png;base64,');
    cy.get('#evidencia_1_nombre').should('have.value', 'evidencia-prueba.png');

    cy.intercept('POST', '**/SolicitudController.php', {
      statusCode: 200,
      headers: { 'content-type': 'text/html' },
      body: 'Solicitud RF08 capturada por Cypress',
    }).as('enviarSolicitud');
    cy.get('#submit-btn').click();
    cy.wait('@enviarSolicitud').then(({ request }) => {
      expect(request.method).to.equal('POST');
      const payload = typeof request.body === 'string' ? request.body : JSON.stringify(request.body);
      expect(payload).to.include('nombre_centro');
      expect(payload).to.include('Centro RF08 de prueba');
      expect(payload).to.include('20123456789');
      expect(payload).to.include('evidencia-prueba.png');
    });
  });
});
