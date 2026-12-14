# Guía de ejecución y capturas: RF-01 a RF-13

Esta guía corresponde a los archivos que existen en `tests/` el 21/11/2026. Hay cuatro tipos de prueba automatizada por requerimiento: **UT** (unitaria), **FT** (funcional con Cypress), **IT** (integración con Postman/Newman) y **PT** (rendimiento con k6). La aceptación manual se considera realizada por el acuerdo previo; si ya tienes sus capturas, consérvalas aparte.

> **Estado actual:** no hay una base de datos local de pruebas. Puedes ejecutar todas las unitarias y las funcionales sin escrituras indicadas abajo. Las pruebas que crean, editan, aprueban o sincronizan registros requieren una instalación aislada con datos ficticios. No ejecutes el conjunto completo de Cypress, Postman o k6 sobre el Azure actual: algunos archivos modifican datos reales. Una prueba fallida también es evidencia; guárdala como «Falló» y no cambies la aserción para hacerla pasar.

## 1. Preparación en PowerShell

Abre PowerShell en Windows y sitúate en el proyecto:

```powershell
Set-Location 'D:\CICLO 10\ratinai'
php --version
node --version
k6 version
Test-Path .\phpunit-9.phar
Test-Path .\node_modules\.bin\cypress.cmd
```

Si falta `node_modules`, ejecuta `npm install`. Si falta k6, instálalo antes de la PT. El PHP unitario usa el archivo `phpunit-9.phar` incluido en el proyecto. Para las pruebas contra una instalación aislada, configura su URL; **sustituye el ejemplo por la URL real**:

```powershell
$env:TEST_BASE_URL = 'http://ratinai.local'
$env:CYPRESS_baseUrl = $env:TEST_BASE_URL
$env:BASE_URL = $env:TEST_BASE_URL
```

Para las pruebas de solo lectura permitidas en Azure, usa `https://retinai-ehcadnergkbkd9dr.eastus2-01.azurewebsites.net` como `TEST_BASE_URL`. Antes de cada prueba, establece las variables de usuario que aparecen en la tabla del apartado 5. **No escribas contraseñas en este archivo ni en capturas.** Para introducir una clave en PowerShell sin mostrarla:

```powershell
function Set-TestSecret([string]$nombre) {
    $segura = Read-Host "Clave para $nombre" -AsSecureString
    [Environment]::SetEnvironmentVariable(
        $nombre,
        [System.Net.NetworkCredential]::new('prueba', $segura).Password,
        'Process'
    )
}

$env:CYPRESS_MED_EMAIL = '<correo médico de pruebas>'
Set-TestSecret 'CYPRESS_MED_PASSWORD'
```

Usa `CYPRESS_ADM_EMAIL`, `CYPRESS_ADM_PASSWORD`, `CYPRESS_SAD_EMAIL` y `CYPRESS_SAD_PASSWORD` para RF-12. Las variables de k6 llevan los nombres `RFXX_...` de la tabla; sus claves también se pueden establecer con `Set-TestSecret`.

Prepara una carpeta de capturas **fuera del repositorio**:

```powershell
$evidencia = Join-Path $env:USERPROFILE "Pictures\RetinAI-Evidencias\$(Get-Date -Format yyyy-MM-dd)"
New-Item -ItemType Directory -Force -Path $evidencia | Out-Null
```

Para cada requerimiento cambia `$rf`, por ejemplo `$rf = 'RF06'`, y crea su carpeta:

```powershell
$rf = 'RF06'
$carpeta = Join-Path $evidencia $rf
New-Item -ItemType Directory -Force -Path $carpeta | Out-Null
```

## 2. Comandos para las cuatro pruebas de cada RF

### UT: prueba unitaria

RF-01 y RF-05 tienen dos archivos PHP; el comando ejecuta ambos. RF-02 usa Jest en vez de PHPUnit.

```powershell
if ($rf -eq 'RF02') {
    npx jest tests/unit/RF02_TestUnitaria_ExpiracionSesion.test.js --runInBand
} else {
    Get-ChildItem tests/unit -Filter "${rf}_*Test.php" | ForEach-Object {
        php .\phpunit-9.phar $_.FullName
        if ($LASTEXITCODE -ne 0) { Write-Warning "Falló $($_.Name)" }
    }
}
```

**Captura UT:** terminal con el nombre del archivo y `OK` o el error. Guárdala como `RFXX-UT.png`. También puedes guardar la salida en texto con `Start-Transcript -Path (Join-Path $carpeta 'UT.txt')` antes del comando y `Stop-Transcript` al terminar.

### FT: prueba funcional Cypress

Comprueba primero en el apartado 5 si la FT escribe en la base o requiere datos especiales. Luego:

```powershell
$spec = (Get-ChildItem tests/e2e -Filter "${rf}_*.cy.js").FullName
npx cypress run --browser electron --spec $spec
```

Para capturar la pantalla de la aplicación y los pasos de cada caso, abre el runner interactivo y selecciona el archivo `RFXX_...cy.js`:

```powershell
npx cypress open
```

**Captura FT:** resultado final del spec (`passing`/`failing`) y, si necesitas evidencia visual de un paso, haz clic en ese paso en el panel izquierdo de Cypress y captura la vista de la derecha. Guarda `RFXX-FT.png`; si hay varios casos, `RFXX-FT-01.png`, `RFXX-FT-02.png`, etc. Cypress simula respuestas en RF-08, RF-09, RF-10, RF-12 y RF-13: esas capturas acreditan la interfaz, no la persistencia real.

### IT: integración Postman

1. Abre Postman e importa **todos** los archivos `tests/integration/RFXX_*.postman_collection.json` del requerimiento. RF-04 y RF-05 tienen dos colecciones.
2. Crea un entorno Postman de pruebas. Añade `base_url` y las variables de la colección indicadas en el apartado 5. Las claves de acceso deben ser variables sensibles. Postman reutiliza cookies dentro de la ejecución de la colección.
3. Abre **Collection Runner**, selecciona la colección y ejecuta sus solicitudes en orden. No marques como aprobado un resultado que solo tenga HTTP 200/302: revisa la pestaña **Test Results** de cada solicitud.
4. **RF-06:** su colección no incluye login; autentica primero al médico mediante la solicitud 01 de la colección RF-07, en la misma sesión/cookie de Postman, y después ejecuta RF-06.
5. **RF-08:** ejecuta solicitudes 01–03, copia de la bandeja de pruebas el OTP a `verification_code` y ejecuta 04–06 sin perder la sesión. No sirve lanzar la colección completa sin esa pausa.
6. **RF-05:** ejecuta la colección de éxito con CNN activa; la colección de indisponibilidad requiere otra configuración de pruebas con `ANALYSIS_AI_ENABLED=false`.

Si exportaste el entorno Postman a un archivo **fuera del repositorio**, puedes ejecutar con Newman y guardar JSON. Esta variante no sustituye la pausa manual de RF-08 ni el login previo de RF-06:

```powershell
$env:POSTMAN_ENV = '<ruta absoluta del entorno Postman de pruebas>'
$coleccion = (Get-ChildItem tests/integration -Filter "${rf}_*.json" | Select-Object -First 1).FullName
npx --yes newman run $coleccion -e $env:POSTMAN_ENV --reporters cli,json --reporter-json-export (Join-Path $carpeta 'IT.json')
```

En RF-04 y RF-05 repite Newman para la segunda colección después de preparar el estado que requiere. **Captura IT:** pantalla del Runner con el nombre de la colección, cantidad de aserciones aprobadas/fallidas y, para un fallo, la respuesta relevante. Guarda `RFXX-IT.png` o una captura por colección.

### PT: rendimiento k6

Configura `BASE_URL` y las variables `RFXX_...` del apartado 5. En RF-01 usa además `ADMIN_EMAIL`, `ADMIN_PASSWORD` y `ESTABLISHMENT_ID`. El siguiente comando localiza el script del RF, incluso el RF-01 cuyo nombre contiene `TestEstres`:

```powershell
$script = (Get-ChildItem tests/stress -Filter "${rf}_*.js").FullName
k6 run --summary-export (Join-Path $carpeta 'PT.json') $script
```

**Captura PT:** resumen final que muestre VUs/iteraciones, `rfXX_operacion_ms` p95, `rfXX_correcto` y umbrales. Guarda `RFXX-PT.png` junto con `PT.json`. En RF-01 el script muestra `http_req_duration` y `checks` en vez de esas métricas personalizadas. `k6 inspect` solo revisa la configuración; **no cuenta como ejecución de rendimiento**. Los resultados previos de RF-03/04/06/07/10 con 1 VU y 3 iteraciones son sondeos, no pruebas de carga completas.

## 3. Qué puedes capturar ahora sin una BD aislada

| Tipo | Pruebas disponibles ahora | Condición |
| --- | --- | --- |
| UT | RF-01 a RF-13 | Solo requieren PHP/Node; no usan BD real. |
| FT | RF-06, RF-07, RF-08, RF-09, RF-10, RF-12 y RF-13 | RF-06/07 leen datos existentes; RF-08/09/10/12/13 interceptan sus llamadas de escritura. Configura las cuentas del rol indicado. RF-12 necesita un centro/sincronización visible. |
| IT | RF-07 y RF-10; RF-11 si existen dos controles comparables | Son consultas/validación sin guardar análisis; requieren login y datos existentes. RF-10 tiene un fallo conocido en Azure. RF-02 solo hace login, si tienes una cuenta temporal. |
| PT | RF-03, RF-04, RF-06, RF-07 y RF-10 | Ya se hicieron sondeos de solo lectura en Azure. Para la medición completa, usa una instalación de pruebas y sus datos. |

**No ejecutes aún en Azure:** FT RF-01/02/03/04/05; IT RF-01/03/04/05/06/08/09/12/13; PT RF-01/05/08/09/12/13. RF-11 necesita dos controles adecuados. El resto puede requerir cuenta temporal, SMTP, CNN o un proveedor cloud de pruebas.

## 4. Lista de capturas por requerimiento

Para cada RF guarda como mínimo: una captura UT, una FT, una IT y una PT. Si la IT o FT tiene varios casos, captura el resumen general y el caso que falló. Anota junto a las capturas la **fecha, URL del entorno, versión o commit, datos ficticios usados, comando, resultado y motivo de cualquier bloqueo**. No incluyas contraseñas, OTP ni DNI reales en imágenes o archivos compartidos.

En Windows, pulsa **Win + Mayús + S**, selecciona el área con el resultado, pega con **Ctrl + V** en Paint y guarda el PNG en `$carpeta`. Deja visible el nombre de la prueba y su estado. Si el resultado está bloqueado por falta de datos, captura el mensaje de bloqueo y nombra el archivo `RFXX-IT-bloqueada.png` o `RFXX-PT-bloqueada.png`; no lo presentes como prueba aprobada.

## 5. Datos y pantalla que debes preparar por RF

En las variables de Cypress, el prefijo real del sistema es `CYPRESS_` (`MED_EMAIL` pasa a `CYPRESS_MED_EMAIL`). En Postman introduce las claves con el nombre exacto de la colección. En k6 usa el nombre exacto `RFXX_...`.

| RF | FT: pantalla/caso que conviene capturar | IT: variables y preparación | PT: variables y efecto |
| --- | --- | --- | --- |
| **01** Crear médico | Formulario y médico creado. El spec actual usa ADM codificado y **crea** una cuenta; solo entorno aislado. | `admin_email`, `admin_password`, `establishment_id`; crea un médico y comprueba el listado. | `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ESTABLISHMENT_ID`; **crea muchos médicos** durante 60 s. |
| **02** Login temporal | Login, error de campos y redirección a cambio de clave. El spec crea un médico temporal; solo entorno aislado. | `temp_doctor_email`, `temp_doctor_password`; cuenta con clave temporal existente. | `RF02_USER_EMAIL`, `RF02_USER_PASSWORD`, `RF02_USER_ROLE`, `RF02_TEMP_EMAIL`, `RF02_TEMP_PASSWORD`; no cambia claves. |
| **03** Gestionar médicos | Tabla, edición, reset y desactivación de médico ficticio con prefijo `cypress_doc_`. El spec modifica datos; solo entorno aislado. | `admin_email`, `admin_password`, `test_doctor_id`, `test_doctor_name`, `test_doctor_cmp`, `test_doctor_specialty`, `updated_email`; **edita** el médico. | `RF03_ADMIN_EMAIL`, `RF03_ADMIN_PASSWORD`, `RF03_DOCTOR_MARKER`; lectura del listado. |
| **04** Establecimientos | Lista y detalle del centro; el spec también modifica el centro id 1; solo entorno aislado. | Colección 1: `superadmin_email`, `superadmin_password`, `establishment_id`, `establishment_name`, `establishment_address`, `establishment_type`, `establishment_ruc`. Colección 2: `admin_email`, `admin_password`, `superadmin_email`, `superadmin_password`, `test_owner_dni`; **solicita, aprueba y asigna** centro. | `RF04_SAD_EMAIL`, `RF04_SAD_PASSWORD`, `RF04_ESTABLISHMENT_ID`, `RF04_ESTABLISHMENT_NAME`; lectura del detalle. |
| **05** Analizar retinografía | Validación, resultado y rechazo de imagen no retinal. `CYPRESS_RF05_TEST_DATA_OK=1`, `CYPRESS_MED_EMAIL`, `CYPRESS_MED_PASSWORD`, `CYPRESS_RF05_PATIENT_DNI`; **crea análisis** en entorno aislado. | Éxito: `doctor_email`, `doctor_password`, `test_patient_dni`; CNN activa y JPG local. Indisponible: mismas variables, CNN desactivada. **Crea análisis e imagen** en el caso positivo. | `RF05_MED_EMAIL`, `RF05_MED_PASSWORD`, `RF05_PATIENT_DNI`, `RF05_TEST_DATA_OK=1`; **crea cinco análisis**. |
| **06** Historial | Paciente, carpeta y análisis. `CYPRESS_MED_EMAIL`, `CYPRESS_MED_PASSWORD`; requiere paciente con análisis. | Autenticar MED antes; el script **crea un paciente** y consulta el código sin duplicarlo. | `RF06_MED_EMAIL`, `RF06_MED_PASSWORD`, `RF06_PATIENT_ID`; lectura del historial. |
| **07** Recuperar código | DNI válido y mensaje de DNI inexistente. `CYPRESS_MED_EMAIL`, `CYPRESS_MED_PASSWORD`; opcional `CYPRESS_RF07_DNI_INEXISTENTE`. | `doctor_email`, `doctor_password`, `history_dni`; prueba DNI inválido y válido. | `RF07_MED_EMAIL`, `RF07_MED_PASSWORD`, `RF07_PATIENT_DNI`; lectura del código. |
| **08** Solicitud pública | Errores de formulario y envío simulado; no crea solicitud. | `contact_email`, `superadmin_email`, `superadmin_password`; SMTP y bandeja de pruebas. Pausa para `verification_code`; **crea solicitud**. | `RF08_MAILPIT_URL`, `RF08_TEST_DATA_OK=1`; SMTP hacia Mailpit y BD aislada; **crea cinco solicitudes**. |
| **09** Informe clínico | Borrador, edición y aprobación simulados. `CYPRESS_MED_EMAIL`, `CYPRESS_MED_PASSWORD`. | `doctor_email`, `doctor_password`, `analysis_id`, `report_text`; análisis sin informe. **Guarda y aprueba PDF**. | `RF09_MED_EMAIL`, `RF09_MED_PASSWORD`, `RF09_ANALYSIS_IDS` (CSV de al menos dos), `RF09_TEST_DATA_OK=1`; **crea borradores**. |
| **10** Validar imagen | Bloqueo y habilitación de clasificación simulados. `CYPRESS_MED_EMAIL`, `CYPRESS_MED_PASSWORD`. | `doctor_email`, `doctor_password`; JPG retinal y PNG no retinal locales. **En Azure el caso negativo falla:** aceptó el logotipo. Captura ese fallo. | `RF10_MED_EMAIL`, `RF10_MED_PASSWORD`; valida JPG sin crear análisis. |
| **11** Comparar controles | Comparación visible. `CYPRESS_MED_EMAIL`, `CYPRESS_MED_PASSWORD`, `CYPRESS_RF11_DNI`; dos controles del mismo ojo. | `doctor_email`, `doctor_password`, `first_analysis_id`, `second_analysis_id`; mismo paciente, carpeta y ojo. | `RF11_MED_EMAIL`, `RF11_MED_PASSWORD`, `RF11_FIRST_ID`, `RF11_SECOND_ID`; solo lectura. |
| **12** Sincronizar informes | Panel ADM y agregado SAD; reintento simulado. `CYPRESS_ADM_EMAIL`, `CYPRESS_ADM_PASSWORD`, `CYPRESS_RF12_ESTABLISHMENT_ID`, `CYPRESS_RF12_SYNC_ID`, `CYPRESS_SAD_EMAIL`, `CYPRESS_SAD_PASSWORD`. | `admin_email`, `admin_password`, `establishment_id`, `sync_id`, `report_id`; proveedor cloud de pruebas conectado y sync fallida; **reintenta envío**. | `RF12_ADM_EMAIL`, `RF12_ADM_PASSWORD`, `RF12_ESTABLISHMENT_ID`, `RF12_SYNC_IDS` (CSV de al menos dos), `RF12_TEST_DATA_OK=1`; **reintenta cada sync**. |
| **13** Valorar resultado | Valoración posterior y discrepancia simuladas. `CYPRESS_MED_EMAIL`, `CYPRESS_MED_PASSWORD`. | `doctor_email`, `doctor_password`, `analysis_id`; análisis propio; **guarda valoración**. | `RF13_MED_EMAIL`, `RF13_MED_PASSWORD`, `RF13_ANALYSIS_ID`, `RF13_TEST_DATA_OK=1`; **actualiza repetidamente** la valoración. |

Los archivos `tests/stress/README_RF02.md`, `README_RF03_RF08.md` y `README_RF09_RF13.md` detallan los límites p95 y las condiciones de cada PT. El estado de la última ejecución está en `tests/results/README_2026-11-21.md`.

## 6. Captura de la aceptación manual, si necesitas adjuntarla de nuevo

La aceptación se cuenta como realizada según lo acordado. Si tu informe exige una imagen `RFXX-AT.png`, toma una captura del resultado final del recorrido manual con **datos ficticios**:

| RF | Pantalla final para la captura AT |
| --- | --- |
| 01 | Médico nuevo visible y correo de clave temporal en la bandeja de pruebas. |
| 02 | Redirección al cambio de clave temporal y, por separado, expiración de la sesión. |
| 03 | Médico editado/desactivado en el listado administrativo. |
| 04 | Solicitud aprobada y establecimiento asignado al ADM. |
| 05 | Resultado del análisis CNN y sus cuatro probabilidades. |
| 06 | Historial del paciente con carpeta y controles abiertos. |
| 07 | Código recuperado para un DNI ficticio. |
| 08 | Solicitud enviada y visible como pendiente para el SAD. |
| 09 | Informe aprobado y descarga PDF disponible. |
| 10 | Validación aprobada para imagen retinal y rechazo de imagen ajena. Si persiste el fallo actual, captura el fallo. |
| 11 | Comparación de dos controles del mismo ojo. |
| 12 | Estado de sincronización y archivo en el proveedor de pruebas. |
| 13 | Valoración médica guardada junto al resultado CNN original. |
