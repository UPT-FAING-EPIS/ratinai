const { defineConfig } = require('cypress');

const testBaseUrl = process.env.CYPRESS_baseUrl;

if (!testBaseUrl) {
    throw new Error(
        'Ejecución bloqueada: define CYPRESS_baseUrl con la URL del entorno local de pruebas.'
    );
}

module.exports = defineConfig({
    allowCypressEnv: false,
    e2e: {
        baseUrl: testBaseUrl,
        const host = new URL(testBaseUrl).hostname.toLowerCase();

        if(host === 'retinai-ehcadnergkbkd9dr.eastus2-01.azurewebsites.net') {
    throw new Error(
        'Ejecución bloqueada: no se permiten pruebas contra Azure producción.'
    );
}

specPattern: 'tests/e2e/**/*.cy.js',
    supportFile: false,
        video: false,

            defaultCommandTimeout: 10000,
                pageLoadTimeout: 30000,

                    chromeWebSecurity: false,
    },
});
