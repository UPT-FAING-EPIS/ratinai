import http from 'k6/http';
import { check, sleep } from 'k6';
import { baseUrl, login, metrics, record, required } from './lib/retinai.js';

// Consulta del detalle y métricas de un establecimiento precargado.
const result = metrics('RF04');
export const options = { vus: 2, duration: '30s', thresholds: result.thresholds };

export function setup() { required('RF04_SAD_EMAIL', 'RF04_SAD_PASSWORD', 'RF04_ESTABLISHMENT_ID', 'RF04_ESTABLISHMENT_NAME'); }

export default function () {
    if (!login('SAD', __ENV.RF04_SAD_EMAIL, __ENV.RF04_SAD_PASSWORD)) {
        result.success.add(false); return;
    }
    const id = encodeURIComponent(__ENV.RF04_ESTABLISHMENT_ID);
    const response = http.get(`${baseUrl}/views/superadmin/detalles_establecimientos.php?id=${id}`,
        { redirects: 0, tags: { rf: 'RF04', paso: 'detalle_establecimiento' } });
    const ok = response.status === 200 && response.body.includes(__ENV.RF04_ESTABLISHMENT_NAME);
    check(response, { 'RF04: detalle autorizado contiene establecimiento de prueba': () => ok });
    record(result, response, ok);
    sleep(1);
}
