import http from 'k6/http';
import { check, sleep } from 'k6';
import { baseUrl, login, metrics, record, required } from './lib/retinai.js';

// Recupera el código de un paciente que ya figura en el historial del médico.
const result = metrics('RF07');
export const options = { vus: 2, duration: '30s', thresholds: result.thresholds };

export function setup() { required('RF07_MED_EMAIL', 'RF07_MED_PASSWORD', 'RF07_PATIENT_DNI'); }

export default function () {
    if (!login('MED', __ENV.RF07_MED_EMAIL, __ENV.RF07_MED_PASSWORD)) {
        result.success.add(false); return;
    }
    const response = http.post(`${baseUrl}/controllers/PacienteController.php?action=recuperar_codigo`,
        { dni: __ENV.RF07_PATIENT_DNI }, { redirects: 0, tags: { rf: 'RF07', paso: 'recuperar_codigo' } });
    let body = {};
    try { body = response.json(); } catch (_) { /* respuesta inválida */ }
    const ok = response.status === 200 && body.success === true
        && body.paciente?.dni === __ENV.RF07_PATIENT_DNI
        && /^PAC-/.test(body.paciente?.codigo_paciente || '');
    check(response, { 'RF07: código del historial recuperado': () => ok });
    record(result, response, ok);
    sleep(1);
}
