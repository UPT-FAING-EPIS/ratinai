# Rendimiento RF-03 a RF-08

Cada archivo k6 ejecuta una operación real del requisito y comprueba el resultado, además de medir el percentil 95 de la respuesta. `BASE_URL` no tiene valor predeterminado: configure una instalación de pruebas con base de datos propia. Use cuentas y registros ficticios. Los límites predeterminados de 2000 ms (RF-03, 04, 06, 07 y 08) son criterios iniciales de estas pruebas, no valores del SRS. RF-05 usa 5000 ms para la respuesta HTTP del análisis; el tiempo de renderizado en pantalla se verifica aparte en la aceptación manual.

| Archivo | Operación medida | Datos requeridos |
| --- | --- | --- |
| `RF03_TestRendimiento_GestionMedicos.js` | Listado de médicos del Admin | `RF03_ADMIN_EMAIL`, `RF03_ADMIN_PASSWORD`, `RF03_DOCTOR_MARKER` (texto identificable de un médico precargado) |
| `RF04_TestRendimiento_Establecimientos.js` | Detalle y métricas de establecimiento | `RF04_SAD_EMAIL`, `RF04_SAD_PASSWORD`, `RF04_ESTABLISHMENT_ID`, `RF04_ESTABLISHMENT_NAME` |
| `RF05_TestRendimiento_AnalizarRetinografia.js` | POST de retinografía al CNN y persistencia | `RF05_MED_EMAIL`, `RF05_MED_PASSWORD`, `RF05_PATIENT_DNI` ficticio, `RF05_TEST_DATA_OK=1`; requiere CNN y almacenamiento de pruebas |
| `RF06_TestRendimiento_HistorialPaciente.js` | Historial de paciente con análisis | `RF06_MED_EMAIL`, `RF06_MED_PASSWORD`, `RF06_PATIENT_ID` asociado a ese médico |
| `RF07_TestRendimiento_RecuperarCodigo.js` | Recuperación de código por DNI | `RF07_MED_EMAIL`, `RF07_MED_PASSWORD`, `RF07_PATIENT_DNI` ya presente en el historial de ese médico |
| `RF08_TestRendimiento_SolicitudRegistro.js` | Formulario, envío de OTP, solicitud y confirmación | `RF08_MAILPIT_URL`, `RF08_TEST_DATA_OK=1`; SMTP de la aplicación dirigido a Mailpit y base aislada |

Ejemplo de ejecución en PowerShell (RF-03):

```powershell
$env:BASE_URL = 'http://ratinai.local'
$env:RF03_ADMIN_EMAIL = 'admin-prueba@example.test'
$env:RF03_ADMIN_PASSWORD = '<contraseña de prueba>'
$env:RF03_DOCTOR_MARKER = 'medico-carga@example.test'
k6 run tests/stress/RF03_TestRendimiento_GestionMedicos.js
```

Para los demás archivos, defina las variables de la tabla y ejecute `k6 run tests/stress/<archivo>.js`. Para cambiar el límite de un requisito, defina `RF03_MAX_P95_MS`, `RF04_MAX_P95_MS`, etc. con milisegundos positivos. Las métricas `rfXX_operacion_ms` y `rfXX_correcto` deben cumplir p95 bajo el límite y éxito mayor al 98 %.

RF-03 y RF-04 miden consultas repetibles; la integración y las pruebas funcionales cubren edición, restablecimiento, desactivación, actualización y asignación. RF-05 genera cinco análisis y archivos nuevos. RF-08 genera cinco solicitudes pendientes con RUC y correo únicos; el script lee el código de verificación del buzón Mailpit usando su [vista de último mensaje con filtro](https://mailpit.axllent.org/docs/integration/). El servidor Mailpit debe estar configurado para aceptar el SMTP autenticado con STARTTLS que usa RetinAI. No ejecutar RF-05 ni RF-08 contra Azure ni una base con datos reales.

Guarde fecha, versión desplegada, URL de pruebas, datos ficticios usados, VUs/iteraciones, p95, tasa de éxito y salida de k6 para documentar la ejecución. `k6 inspect` solo valida que el script pueda cargarse; no constituye un resultado de rendimiento.
