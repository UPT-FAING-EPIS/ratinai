import http from 'k6/http';
import { check, sleep } from 'k6';
import { baseUrl, login, metrics, record, required } from './lib/retinai.js';

// Consulta CNN v2 sin generar análisis ni archivos persistidos.
const result = metrics('RF10', 5000);
const image = open('../../assets/images/retinopatia_normal.jpg', 'b');
export const options = { vus: 2, duration: '30s', thresholds: result.thresholds };

export function setup() { required('RF10_MED_EMAIL', 'RF10_MED_PASSWORD'); }

export default function () {
    if (!login('MED', __ENV.RF10_MED_EMAIL, __ENV.RF10_MED_PASSWORD)) {
        result.success.add(false); return;
    }
    const response = http.post(`${baseUrl}/controllers/AnalisisController.php?action=validar_imagen`,
        { imagen: http.file(image, 'retinopatia_normal.jpg', 'image/jpeg') },
        { redirects: 0, tags: { rf: 'RF10', paso: 'validacion_cnn' } });
    let body = {};
    try { body = response.json(); } catch (_) { /* respuesta inválida */ }
    const validation = body.data?.validacion;
    const ok = response.status === 200 && body.success === true
        && validation?.es_retinografia === true && validation?.es_evaluable === true;
    check(response, { 'RF10: contenido retinal y calidad aprobados': () => ok });
    record(result, response, ok);
    sleep(1);
}
