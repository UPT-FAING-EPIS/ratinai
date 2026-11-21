import http from 'k6/http';
import { check, fail, sleep } from 'k6';
import { baseUrl, login, metrics, record, required } from './lib/retinai.js';

// Cada ID corresponde a un análisis evaluable, propio del médico y sin informe.
const ids = (__ENV.RF09_ANALYSIS_IDS || '').split(',').map(x => x.trim()).filter(Boolean);
const result = metrics('RF09', 5000);
export const options = { vus: 1, iterations: ids.length || 1, thresholds: result.thresholds };

export function setup() {
    required('RF09_MED_EMAIL', 'RF09_MED_PASSWORD', 'RF09_ANALYSIS_IDS', 'RF09_TEST_DATA_OK');
    if (__ENV.RF09_TEST_DATA_OK !== '1' || ids.length < 2 || ids.some(x => !/^\d+$/.test(x)) || new Set(ids).size !== ids.length) {
        fail('Prepare al menos dos ID únicos sin informe y RF09_TEST_DATA_OK=1.');
    }
}

export default function () {
    if (!login('MED', __ENV.RF09_MED_EMAIL, __ENV.RF09_MED_PASSWORD)) {
        result.success.add(false); return;
    }
    const id = ids[__ITER];
    const before = http.get(`${baseUrl}/controllers/AnalisisController.php?action=datos_pdf&id_analisis=${id}`,
        { redirects: 0, tags: { rf: 'RF09', paso: 'precondicion' } });
    let precondition = false;
    try { precondition = before.status === 200 && before.json().success === true && !before.json().analisis.estado_informe; }
    catch (_) { /* respuesta inválida */ }
    if (!precondition) { result.success.add(false); return; }

    const response = http.post(`${baseUrl}/controllers/AnalisisController.php?action=generar_borrador`,
        { id_analisis: id }, { redirects: 0, tags: { rf: 'RF09', paso: 'generar_borrador' } });
    let body = {};
    try { body = response.json(); } catch (_) { /* respuesta inválida */ }
    const ok = response.status === 200 && body.success === true && body.informe?.estado === 'borrador'
        && String(body.informe?.texto_editado || '').length > 0;
    check(response, { 'RF09: borrador generado y persistido': () => ok });
    record(result, response, ok);
    sleep(1);
}
