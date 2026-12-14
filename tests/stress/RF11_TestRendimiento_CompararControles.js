import http from 'k6/http';
import { check, sleep } from 'k6';
import { baseUrl, login, metrics, record, required } from './lib/retinai.js';

// Dos controles precargados del mismo paciente, carpeta y ojo.
const result = metrics('RF11');
export const options = { vus: 2, duration: '30s', thresholds: result.thresholds };

export function setup() { required('RF11_MED_EMAIL', 'RF11_MED_PASSWORD', 'RF11_FIRST_ID', 'RF11_SECOND_ID'); }

export default function () {
    if (!login('MED', __ENV.RF11_MED_EMAIL, __ENV.RF11_MED_PASSWORD)) {
        result.success.add(false); return;
    }
    const first = encodeURIComponent(__ENV.RF11_FIRST_ID);
    const second = encodeURIComponent(__ENV.RF11_SECOND_ID);
    const response = http.get(`${baseUrl}/controllers/AnalisisController.php?action=comparar&id_primero=${first}&id_segundo=${second}`,
        { redirects: 0, tags: { rf: 'RF11', paso: 'comparar' } });
    let body = {};
    try { body = response.json(); } catch (_) { /* respuesta inválida */ }
    const rows = body.controles || [];
    const ok = response.status === 200 && body.success === true && rows.length === 2
        && rows[0].ojo === rows[1].ojo && rows[0].id_paciente === rows[1].id_paciente;
    check(response, { 'RF11: dos controles comparables': () => ok });
    record(result, response, ok);
    sleep(1);
}
