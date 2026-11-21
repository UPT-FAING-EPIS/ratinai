import http from 'k6/http';
import { check, fail, sleep } from 'k6';
import { Trend } from 'k6/metrics';
import { baseUrl, location, metrics, required } from './lib/retinai.js';

// Envío público real con OTP leído de Mailpit. Solo para DB y SMTP aislados.
const result = metrics('RF08');
const flowMs = new Trend('rf08_flujo_ms', true);
const evidence = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/lXcAAAAASUVORK5CYII=';
const mailpit = (__ENV.RF08_MAILPIT_URL || '').replace(/\/+$/, '');
export const options = { vus: 1, iterations: 5, thresholds: result.thresholds };

export function setup() {
    required('RF08_MAILPIT_URL', 'RF08_TEST_DATA_OK');
    if (__ENV.RF08_TEST_DATA_OK !== '1' || !/^https?:\/\/[^/]+/.test(mailpit)) {
        fail('RF08 requiere RF08_TEST_DATA_OK=1 y la URL de Mailpit de un entorno aislado.');
    }
}

export default function () {
    http.cookieJar().clear(`${baseUrl}/controllers/SolicitudController.php`);
    const started = Date.now();
    const email = `rf08-${__VU}-${__ITER}-${started}@example.test`;
    const ruc = `20${String(started % 10000000).padStart(7, '0')}${String(__VU).padStart(2, '0')}`;
    const form = http.get(`${baseUrl}/views/auth/solicitud_registro.php`, { redirects: 0, tags: { rf: 'RF08', paso: 'formulario' } });
    if (form.status !== 200 || !form.body.includes('nombre_centro')) {
        result.success.add(false); return;
    }

    const sent = http.post(`${baseUrl}/controllers/SolicitudController.php`,
        { action: 'send_code', correo: email, nombres: 'Carga' },
        { redirects: 0, tags: { rf: 'RF08', paso: 'enviar_otp' } });
    let sentOk = false;
    try { sentOk = sent.status === 200 && sent.json().success === true; } catch (_) { /* respuesta inválida */ }
    if (!sentOk) { result.success.add(false); return; }

    let code = '';
    for (let attempt = 0; attempt < 10 && !code; attempt++) {
        const query = encodeURIComponent(`to:"${email}"`);
        const message = http.get(`${mailpit}/view/latest.html?query=${query}`, { tags: { rf: 'RF08', paso: 'leer_otp' } });
        if (message.status === 200) {
            const match = message.body.match(/>\s*(\d{6})\s*<\/span>/);
            if (match) code = match[1];
        }
        if (!code) sleep(1);
    }
    if (!code) { result.success.add(false); return; }

    const response = http.post(`${baseUrl}/controllers/SolicitudController.php?action=solicitar`, {
        nombre_centro: `Centro carga RF08 ${ruc}`,
        direccion: 'Av. Prueba 123', tipo: 'privado', ruc,
        dni_titular: '12345678', nombres_titular: 'Titular', apellidos_titular: 'Prueba',
        telefono: '999999999', correo_contacto: email, codigo_verificacion: code,
        evidencia_1_b64: evidence, evidencia_1_nombre: 'evidencia-prueba.png',
    }, { redirects: 0, tags: { rf: 'RF08', paso: 'registrar_solicitud' } });
    const redirectOk = response.status === 302 && String(location(response)).endsWith('views/auth/solicitud_registro.php');
    let confirmed = false;
    if (redirectOk) {
        const confirmation = http.get(`${baseUrl}/views/auth/solicitud_registro.php`,
            { redirects: 0, tags: { rf: 'RF08', paso: 'confirmacion' } });
        confirmed = confirmation.status === 200 && confirmation.body.includes('Su solicitud ha sido enviada correctamente.');
    }
    const ok = redirectOk && confirmed;
    check(response, { 'RF08: solicitud verificada y confirmada': () => ok });
    result.duration.add(response.timings.duration);
    result.success.add(ok);
    flowMs.add(Date.now() - started);
    sleep(1);
}
