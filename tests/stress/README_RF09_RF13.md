# Rendimiento RF-09 a RF-13

Ejecute estos scripts únicamente contra una instalación de pruebas con base de datos y cuentas ficticias. Defina `BASE_URL` explícitamente. Cada script exige un inicio de sesión válido y comprueba el resultado de la operación medida. Los límites p95 predeterminados son criterios de prueba configurables, no cifras del SRS: 5000 ms para RF-09 y RF-10, 2000 ms para RF-11 y RF-13, y 10000 ms para RF-12. Se cambian con `RF09_MAX_P95_MS` a `RF13_MAX_P95_MS`.

| RF | Script | Variables adicionales | Preparación |
| --- | --- | --- | --- |
| 09 | `RF09_TestRendimiento_GenerarBorrador.js` | `RF09_MED_EMAIL`, `RF09_MED_PASSWORD`, `RF09_ANALYSIS_IDS`, `RF09_TEST_DATA_OK=1` | Lista CSV de al menos dos análisis evaluables **sin informe**. Cada iteración crea un borrador. Configure `REPORT_AI_ENABLED` según se quiera medir el servicio remoto o el respaldo local. |
| 10 | `RF10_TestRendimiento_ValidarImagen.js` | `RF10_MED_EMAIL`, `RF10_MED_PASSWORD` | CNN v2 de pruebas operativa; la JPG incluida debe superar contenido y calidad. No crea análisis. |
| 11 | `RF11_TestRendimiento_CompararControles.js` | `RF11_MED_EMAIL`, `RF11_MED_PASSWORD`, `RF11_FIRST_ID`, `RF11_SECOND_ID` | Dos controles del mismo paciente, médico, carpeta y ojo. Solo lectura. |
| 12 | `RF12_TestRendimiento_ReintentarSincronizacion.js` | `RF12_ADM_EMAIL`, `RF12_ADM_PASSWORD`, `RF12_ESTABLISHMENT_ID`, `RF12_SYNC_IDS`, `RF12_TEST_DATA_OK=1` | Lista CSV de al menos dos sincronizaciones **fallidas** de informes aprobados; proveedor Google Drive u OneDrive de pruebas conectado al centro. Cada iteración reintenta un ID distinto. |
| 13 | `RF13_TestRendimiento_ValorarResultado.js` | `RF13_MED_EMAIL`, `RF13_MED_PASSWORD`, `RF13_ANALYSIS_ID`, `RF13_TEST_DATA_OK=1` | Análisis ficticio propio del médico. Se repite la valoración «Coincido» sobre el mismo registro mediante actualización idempotente. |

Ejemplo de configuración en PowerShell:

```powershell
$env:BASE_URL = 'http://ratinai.local'
$env:RF11_MED_EMAIL = 'medico-prueba@example.test'
$env:RF11_MED_PASSWORD = '<clave de prueba>'
$env:RF11_FIRST_ID = '101'
$env:RF11_SECOND_ID = '102'
k6 run tests/stress/RF11_TestRendimiento_CompararControles.js
```

Para RF-09 y RF-12, el número de iteraciones es el número de ID en la lista. Para RF-10, RF-11 y RF-13 se usan dos usuarios virtuales durante 30 segundos. Registre fecha, versión desplegada, URL, configuración, cantidad de iteraciones, p95 de `rfXX_operacion_ms` y porcentaje de `rfXX_correcto`. `k6 inspect` valida sintaxis y opciones; no genera resultados de rendimiento.

Las colecciones Postman `tests/integration/RF09` a `RF13` usan variables de colección para credenciales e ID de datos de prueba. RF-09 aprueba y crea PDF, RF-10 exige CNN v2, RF-12 reintenta almacenamiento externo y RF-13 modifica una valoración. Ejecútelas en una base aislada y prepare sus fixtures antes de cada corrida. Para RF-10 configure las rutas de los dos archivos locales en Postman.

Las pruebas funcionales Cypress usan `CYPRESS_baseUrl` para apuntar al entorno de pruebas y variables de Cypress pasadas con `--env`. RF-09, RF-10 y RF-13 requieren `MED_EMAIL,MED_PASSWORD`; RF-11 añade `RF11_DNI` con dos controles del mismo ojo. RF-12 requiere `ADM_EMAIL,ADM_PASSWORD,RF12_ESTABLISHMENT_ID,RF12_SYNC_ID` y, para el panel agregado, `SAD_EMAIL,SAD_PASSWORD`. RF-10 necesita que la vista tenga habilitado el servicio CNN v2, aunque sus respuestas HTTP se intercepten en el navegador. Evite pasar contraseñas reales en la línea de comandos o guardarlas en archivos versionados.
