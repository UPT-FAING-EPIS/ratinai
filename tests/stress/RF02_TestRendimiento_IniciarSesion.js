import http from 'k6/http';
import { check, fail, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';

// RF-02: tiempo de autenticación y acceso a la vista autorizada bajo carga leve.
// Requiere dos cuentas activas de una base de pruebas: una con clave permanente
// y otra con es_password_temporal=1. No crea usuarios ni cambia contraseñas.
// El p95 de 2000 ms es un criterio configurable de esta prueba, no del SRS.

const baseUrl = (__ENV.BASE_URL || '').replace(/\/+$/, '');
const maxP95Ms = Number(__ENV.RF02_MAX_P95_MS || '2000');
const rolePaths = {
    SAD: { redirect: 'views/superadmin/index.php', protected: 'views/superadmin/index.php' },
    ADM: { redirect: 'views/admin/index.php', protected: 'views/admin/index.php' },
    MED: { redirect: 'views/medico/index.php', protected: 'views/medico/dashboard.php' },
};

const loginMs = new Trend('rf02_login_ms', true);
const flowMs = new Trend('rf02_flujo_ms', true);
const success = new Rate('rf02_inicio_correcto');

export const options = {
    scenarios: {
        permanente: {
            executor: 'ramping-vus',
            exec: 'loginPermanente',
            stages: [
                { duration: '10s', target: 1 },
                { duration: '20s', target: 2 },
                { duration: '10s', target: 0 },
            ],
        },
        temporal: {
            executor: 'ramping-vus',
            exec: 'loginTemporal',
            stages: [
                { duration: '10s', target: 1 },
                { duration: '20s', target: 2 },
                { duration: '10s', target: 0 },
            ],
        },
    },
    thresholds: {
        'rf02_login_ms{tipo:permanente}': [`p(95)<${maxP95Ms}`],
        'rf02_login_ms{tipo:temporal}': [`p(95)<${maxP95Ms}`],
        'rf02_inicio_correcto{tipo:permanente}': ['rate>0.98'],
        'rf02_inicio_correcto{tipo:temporal}': ['rate>0.98'],
    },
};

function locationOf(response) {
    const value = response.headers.Location || response.headers.location || '';
    return (Array.isArray(value) ? value[0] : value) || '';
}

function login(email, password, tipo, redirectPath, protectedPath, expectedText) {
    // Cada iteración comienza sin la cookie de una autenticación anterior.
    http.cookieJar().clear(`${baseUrl}/controllers/AuthController.php`);
    const started = Date.now();
    const response = http.post(
        `${baseUrl}/controllers/AuthController.php?action=login`,
        { email, password },
        { redirects: 0, tags: { rf: 'RF02', tipo, paso: 'login' } }
    );
    loginMs.add(response.timings.duration, { tipo });

    const redirected = response.status === 302 && locationOf(response).endsWith(redirectPath);
    check(response, {
        [`RF02 ${tipo}: redirección correcta`]: () => redirected,
    });

    let accessible = false;
    if (redirected) {
        const page = http.get(`${baseUrl}/${protectedPath}`, {
            redirects: 0,
            tags: { rf: 'RF02', tipo, paso: 'vista_protegida' },
        });
        accessible = page.status === 200 && (!expectedText || page.body.includes(expectedText));
        check(page, {
            [`RF02 ${tipo}: sesión habilita la vista esperada`]: () => accessible,
        });
    }

    flowMs.add(Date.now() - started, { tipo });
    success.add(redirected && accessible, { tipo });
    sleep(1);
}

export function setup() {
    const role = __ENV.RF02_USER_ROLE || '';
    if (!/^https?:\/\/[^/]+(?:\/.*)?$/.test(baseUrl)) {
        fail('Defina BASE_URL con la URL del entorno de pruebas.');
    }
    if (!__ENV.RF02_USER_EMAIL || !__ENV.RF02_USER_PASSWORD
        || !__ENV.RF02_TEMP_EMAIL || !__ENV.RF02_TEMP_PASSWORD
        || !rolePaths[role]) {
        fail('Defina las credenciales de prueba RF02_USER_*, RF02_TEMP_* y RF02_USER_ROLE (SAD, ADM o MED).');
    }
    if (!Number.isFinite(maxP95Ms) || maxP95Ms <= 0) {
        fail('RF02_MAX_P95_MS debe ser un número positivo.');
    }

    // Validación previa: evita interpretar credenciales erróneas como lentitud.
    const permanent = http.post(`${baseUrl}/controllers/AuthController.php?action=login`, {
        email: __ENV.RF02_USER_EMAIL,
        password: __ENV.RF02_USER_PASSWORD,
    }, { redirects: 0 });
    if (permanent.status !== 302 || !locationOf(permanent).endsWith(rolePaths[role].redirect)) {
        fail('La cuenta permanente no inició sesión con el rol indicado.');
    }

    http.cookieJar().clear(`${baseUrl}/controllers/AuthController.php`);
    const temporary = http.post(`${baseUrl}/controllers/AuthController.php?action=login`, {
        email: __ENV.RF02_TEMP_EMAIL,
        password: __ENV.RF02_TEMP_PASSWORD,
    }, { redirects: 0 });
    if (temporary.status !== 302 || !locationOf(temporary).endsWith('views/auth/change_password.php')) {
        fail('La cuenta temporal no fue dirigida al cambio obligatorio de contraseña.');
    }
}

export function loginPermanente() {
    const paths = rolePaths[__ENV.RF02_USER_ROLE];
    login(__ENV.RF02_USER_EMAIL, __ENV.RF02_USER_PASSWORD,
        'permanente', paths.redirect, paths.protected, null);
}

export function loginTemporal() {
    login(__ENV.RF02_TEMP_EMAIL, __ENV.RF02_TEMP_PASSWORD,
        'temporal', 'views/auth/change_password.php',
        'views/auth/change_password.php', 'id="cp-form"');
}
