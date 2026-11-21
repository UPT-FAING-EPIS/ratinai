import http from 'k6/http';
import { check, sleep } from 'k6';
import { baseUrl, login, metrics, record, required } from './lib/retinai.js';

// Carga el historial existente de un paciente asociado al médico de prueba.
const result = metrics('RF06');
export const options = { vus: 2, duration: '30s', thresholds: result.thresholds };

export function setup() { required('RF06_MED_EMAIL', 'RF06_MED_PASSWORD', 'RF06_PATIENT_ID'); }

export default function () {
    if (!login('MED', __ENV.RF06_MED_EMAIL, __ENV.RF06_MED_PASSWORD)) {
        result.success.add(false); return;
    }
    const id = encodeURIComponent(__ENV.RF06_PATIENT_ID);
    const response = http.get(`${baseUrl}/controllers/PacienteController.php?action=detalle_html&id_paciente=${id}`,
        { redirects: 0, tags: { rf: 'RF06', paso: 'historial_paciente' } });
    const ok = response.status === 200 && response.body.includes('paciente-detalle-container')
        && !response.body.includes('Sesión inválida') && !response.body.includes('No hay análisis para este paciente.');
    check(response, { 'RF06: historial con análisis visible': () => ok });
    record(result, response, ok);
    sleep(1);
}
