import http from 'k6/http';
import { check, fail, sleep } from 'k6';
import { baseUrl, login, metrics, record, required } from './lib/retinai.js';

// Genera análisis y archivos: ejecutar solo sobre BD, almacenamiento y CNN aislados.
const result = metrics('RF05', 5000);
const image = open('../../assets/images/retinopatia_normal.jpg', 'b');
export const options = { vus: 1, iterations: 5, thresholds: result.thresholds };

export function setup() {
    required('RF05_MED_EMAIL', 'RF05_MED_PASSWORD', 'RF05_PATIENT_DNI', 'RF05_TEST_DATA_OK');
    if (__ENV.RF05_TEST_DATA_OK !== '1' || !/^\d{8}$/.test(__ENV.RF05_PATIENT_DNI)) {
        fail('RF05 requiere RF05_TEST_DATA_OK=1 y un DNI ficticio de 8 dígitos.');
    }
}

export default function () {
    if (!login('MED', __ENV.RF05_MED_EMAIL, __ENV.RF05_MED_PASSWORD)) {
        result.success.add(false); return;
    }
    const response = http.post(`${baseUrl}/controllers/AnalisisController.php?action=analizar`, {
        imagen: http.file(image, 'retinopatia_normal.jpg', 'image/jpeg'),
        dni_paciente: __ENV.RF05_PATIENT_DNI,
        ojo: 'derecho',
    }, { redirects: 0, tags: { rf: 'RF05', paso: 'analizar' } });
    let body = {};
    try { body = response.json(); } catch (_) { /* respuesta inválida */ }
    const ok = response.status === 200 && body.success === true && Number(body.data?.id_analisis) > 0;
    check(response, { 'RF05: análisis CNN persistido': () => ok });
    record(result, response, ok);
    sleep(1);
}
