import http from 'k6/http';
import { check, fail, sleep } from 'k6';
import { baseUrl, login, metrics, record, required } from './lib/retinai.js';

// Upsert repetible sobre un único análisis ficticio del médico de pruebas.
const result = metrics('RF13');
export const options = { vus: 2, duration: '30s', thresholds: result.thresholds };

export function setup() {
    required('RF13_MED_EMAIL', 'RF13_MED_PASSWORD', 'RF13_ANALYSIS_ID', 'RF13_TEST_DATA_OK');
    if (__ENV.RF13_TEST_DATA_OK !== '1' || !/^\d+$/.test(__ENV.RF13_ANALYSIS_ID)) {
        fail('RF13 requiere un análisis ficticio y RF13_TEST_DATA_OK=1.');
    }
}

export default function () {
    if (!login('MED', __ENV.RF13_MED_EMAIL, __ENV.RF13_MED_PASSWORD)) {
        result.success.add(false); return;
    }
    const response = http.post(`${baseUrl}/controllers/AnalisisController.php?action=valorar_resultado`,
        { id_analisis: __ENV.RF13_ANALYSIS_ID, valoracion: 'coincido' },
        { redirects: 0, tags: { rf: 'RF13', paso: 'valorar' } });
    let body = {};
    try { body = response.json(); } catch (_) { /* respuesta inválida */ }
    const ok = response.status === 200 && body.success === true;
    check(response, { 'RF13: valoración guardada': () => ok });
    record(result, response, ok);
    sleep(1);
}
