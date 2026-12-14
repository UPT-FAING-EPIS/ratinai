import http from 'k6/http';
import { fail } from 'k6';
import { Rate, Trend } from 'k6/metrics';

export const baseUrl = (__ENV.BASE_URL || '').replace(/\/+$/, '');

export function required(...names) {
    if (!/^https?:\/\/[^/]+/.test(baseUrl)) fail('Defina BASE_URL del entorno de pruebas.');
    for (const name of names) if (!__ENV[name]) fail(`Falta ${name}.`);
}

export function location(response) {
    return response.headers.Location || response.headers.location || '';
}

export function login(role, email, password) {
    http.cookieJar().clear(`${baseUrl}/controllers/AuthController.php`);
    const response = http.post(`${baseUrl}/controllers/AuthController.php?action=login`,
        { email, password }, { redirects: 0, tags: { paso: 'login' } });
    const path = { SAD: 'views/superadmin/index.php', ADM: 'views/admin/index.php', MED: 'views/medico/index.php' }[role];
    return response.status === 302 && !!path && String(location(response)).endsWith(path);
}

export function metrics(rf, defaultP95Ms = 2000) {
    const limit = Number(__ENV[`${rf}_MAX_P95_MS`] || defaultP95Ms);
    if (!Number.isFinite(limit) || limit <= 0) fail(`${rf}_MAX_P95_MS debe ser positivo.`);
    const duration = new Trend(`${rf.toLowerCase()}_operacion_ms`, true);
    const success = new Rate(`${rf.toLowerCase()}_correcto`);
    return {
        duration,
        success,
        thresholds: {
            [`${rf.toLowerCase()}_operacion_ms`]: [`p(95)<${limit}`],
            [`${rf.toLowerCase()}_correcto`]: ['rate>0.98'],
        },
    };
}

export function record(result, response, ok) {
    result.duration.add(response.timings.duration);
    result.success.add(ok);
}
