import http from 'k6/http';
import { check, fail, sleep } from 'k6';
import { baseUrl, login, metrics, record, required } from './lib/retinai.js';

// Cada sincronización fallida debe apuntar a un PDF aprobado y proveedor de pruebas.
const ids = (__ENV.RF12_SYNC_IDS || '').split(',').map(x => x.trim()).filter(Boolean);
const result = metrics('RF12', 10000);
export const options = { vus: 1, iterations: ids.length || 1, thresholds: result.thresholds };

export function setup() {
    required('RF12_ADM_EMAIL', 'RF12_ADM_PASSWORD', 'RF12_ESTABLISHMENT_ID', 'RF12_SYNC_IDS', 'RF12_TEST_DATA_OK');
    if (__ENV.RF12_TEST_DATA_OK !== '1' || ids.length < 2 || ids.some(x => !/^\d+$/.test(x)) || new Set(ids).size !== ids.length) {
        fail('Prepare al menos dos sincronizaciones fallidas distintas y RF12_TEST_DATA_OK=1.');
    }
}

export default function () {
    if (!login('ADM', __ENV.RF12_ADM_EMAIL, __ENV.RF12_ADM_PASSWORD)) {
        result.success.add(false); return;
    }
    const response = http.post(`${baseUrl}/controllers/IntegracionController.php?action=reintentar`, {
        id_establecimiento: __ENV.RF12_ESTABLISHMENT_ID,
        id_sincronizacion: ids[__ITER],
    }, { redirects: 0, tags: { rf: 'RF12', paso: 'reintentar_sincronizacion' } });
    let body = {};
    try { body = response.json(); } catch (_) { /* respuesta inválida */ }
    const ok = response.status === 200 && body.success === true && /sincronizado/i.test(body.mensaje || '');
    check(response, { 'RF12: envío remoto completado': () => ok });
    record(result, response, ok);
    sleep(1);
}
