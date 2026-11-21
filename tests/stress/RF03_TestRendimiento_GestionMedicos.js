import http from 'k6/http';
import { check, sleep } from 'k6';
import { baseUrl, login, metrics, record, required } from './lib/retinai.js';

// Lectura del listado de médicos del administrador, con datos de prueba precargados.
const result = metrics('RF03');
export const options = {
    vus: 2, duration: '30s', thresholds: result.thresholds,
};

export function setup() { required('RF03_ADMIN_EMAIL', 'RF03_ADMIN_PASSWORD', 'RF03_DOCTOR_MARKER'); }

export default function () {
    if (!login('ADM', __ENV.RF03_ADMIN_EMAIL, __ENV.RF03_ADMIN_PASSWORD)) {
        result.success.add(false); return;
    }
    const response = http.get(`${baseUrl}/views/admin/doctor.php`, { redirects: 0, tags: { rf: 'RF03', paso: 'listar_medicos' } });
    const ok = response.status === 200 && response.body.includes(__ENV.RF03_DOCTOR_MARKER);
    check(response, { 'RF03: listado autorizado contiene médico de prueba': () => ok });
    record(result, response, ok);
    sleep(1);
}
