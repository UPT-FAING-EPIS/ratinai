# Cypress: ejecución y capturas de RF-01 a RF-13

Guía para PowerShell 5.1, revisada con la ejecución del 21/11/2026. Cada archivo `tests/e2e/RFXX_*.cy.js` prueba un requerimiento. Ejecuta los comandos en la **misma ventana** para conservar las variables.

## 1. Qué mostró `npm run cypress:run`

El comando ejecuta los **13** archivos. En la salida recibida pasaron RF-01, RF-02, RF-03, RF-04 y RF-08. Los otros ocho archivos se detuvieron principalmente porque faltaban variables `CYPRESS_...`; ese resultado no demuestra un defecto en sus funciones. Las pruebas de RF-01 a RF-04 crean o modifican datos, por lo que sus siguientes ejecuciones deben hacerse en una instalación aislada.

Con la cuenta médica de prueba configurada, repetimos en Azure RF-06, RF-07, RF-08, RF-09, RF-10 y RF-13: **10 casos aprobados de 10**. RF-08, RF-09, RF-10 y RF-13 simulan las llamadas de escritura: sus resultados validan la interfaz, no la persistencia real.

RF-11 necesita un paciente con **dos controles comparables del mismo ojo**. El test actualizado abre las carpetas que contienen los controles; pasó con una cuenta médica que sí tiene ese historial. RF-12 selecciona una sincronización fallida visible y pasó **2/2** con cuentas ADM y SAD de prueba. RF-05 realizó el análisis positivo en Azure con autorización explícita. Se añadieron las dos retinografías anonimizadas de `tests/` y una fotografía no retinal: la validación directa en Azure aprobó ambas retinografías y rechazó la fotografía. La prueba del logotipo sigue activa porque detecta un falso positivo de la CNN; permanecerá fallida hasta desplegar y verificar la corrección del servicio.

## 2. Preparar herramientas y cuenta médica

```powershell
Set-Location 'D:\CICLO 10\ratinai'
npm install
$env:CYPRESS_baseUrl = 'https://retinai-ehcadnergkbkd9dr.eastus2-01.azurewebsites.net'
$env:CYPRESS_MED_EMAIL = 'hfamiliagutierrez@gmail.com'
$claveSegura = Read-Host 'Clave de la cuenta médica de pruebas' -AsSecureString
$env:CYPRESS_MED_PASSWORD = [System.Net.NetworkCredential]::new('', $claveSegura).Password
```

Escribe la clave solo en el aviso de `Read-Host`. No la pongas en un archivo ni en una captura. Si el correo o la clave cambian, actualiza estas variables antes de continuar.

## 3. Ejecutar los seis archivos comprobados en Azure

```powershell
npm run cypress:run:azure
```

El resultado comprobado fue: RF-06 **1/1**, RF-07 **2/2**, RF-08 **3/3**, RF-09 **1/1**, RF-10 **2/2** y RF-13 **1/1**. Tu ejecución puede variar si cambian el despliegue, la cuenta o los datos existentes.

Para repetir solo un requerimiento, cambia el número y ejecuta:

```powershell
$rf = 'RF07'
$spec = (Get-ChildItem .\tests\e2e -Filter "${rf}_*.cy.js" | Select-Object -First 1).FullName
if (-not $spec) { throw "No existe un spec para $rf" }
npx cypress run --browser electron --spec $spec
```

Para ver los pasos en el navegador, ejecuta **otro comando** y selecciona el archivo en la interfaz:

```powershell
npm run cypress:open
```

`npm run cypress:run` y `npm run cypress:open` son dos comandos separados. `npm test` ejecuta Jest; no ejecuta Cypress.

## 4. Condiciones adicionales de RF-05, RF-11 y RF-12

| RF | Preparación | Comando cuando esté lista |
| --- | --- | --- |
| RF-05 | CNN activa, médico y paciente de prueba. Crea un análisis real. Las tres imágenes nuevas están en `tests/`. | Configura `CYPRESS_baseUrl`, `CYPRESS_MED_EMAIL`, `CYPRESS_MED_PASSWORD`, `CYPRESS_RF05_PATIENT_DNI` (8 dígitos) y `CYPRESS_RF05_TEST_DATA_OK=1`; ejecuta solo RF-05. El entorno aislado sigue siendo la opción normal. La ejecución en Azure requiere además `CYPRESS_RF05_ALLOW_PRODUCTION=1` y autorización explícita. La prueba del logotipo sigue fallando hasta actualizar la VM CNN. |
| RF-11 | Paciente del médico con dos análisis del **mismo ojo**, en cualquier carpeta. | Ejecuta solo RF-11 con la cuenta médica de prueba. Por defecto usa el primer paciente; si necesitas otro, define `CYPRESS_RF11_DNI`. Pasó **1/1** con una cuenta que tenía controles comparables. |
| RF-12 | Cuentas ADM y SAD; el ADM debe tener una cuenta documental conectada y al menos una sincronización fallida visible. | Define `CYPRESS_ADM_EMAIL`, `CYPRESS_ADM_PASSWORD`, `CYPRESS_SAD_EMAIL` y `CYPRESS_SAD_PASSWORD`; ejecuta solo RF-12. Ya no necesita IDs fijos: selecciona la primera sincronización fallida. Las llamadas de prueba y reintento se simulan. |

Para repetir RF-11 con la cuenta médica que tiene controles comparables:

```powershell
$env:CYPRESS_MED_EMAIL = 'victoraprendiendocon@gmail.com'
$segura = Read-Host 'Clave del médico de pruebas' -AsSecureString
$env:CYPRESS_MED_PASSWORD = [System.Net.NetworkCredential]::new('', $segura).Password
Remove-Item Env:CYPRESS_RF11_DNI -ErrorAction SilentlyContinue
npx cypress run --browser electron --spec 'tests/e2e/RF11_TestFuncional_CompararControles.cy.js'
```

Para RF-12, prepara las cuentas sin guardar sus claves en el repositorio:

```powershell
$env:CYPRESS_ADM_EMAIL = 'admin@hospital.com'
$seguraAdm = Read-Host 'Clave ADM de pruebas' -AsSecureString
$env:CYPRESS_ADM_PASSWORD = [System.Net.NetworkCredential]::new('', $seguraAdm).Password
$env:CYPRESS_SAD_EMAIL = 'superadmin@ratinai.com'
$seguraSad = Read-Host 'Clave SAD de pruebas' -AsSecureString
$env:CYPRESS_SAD_PASSWORD = [System.Net.NetworkCredential]::new('', $seguraSad).Password
npx cypress run --browser electron --spec 'tests/e2e/RF12_TestFuncional_Integraciones.cy.js'
```

Para RF-01 a RF-04, prepara una instalación aislada con cuentas y registros ficticios antes de repetir los specs. La ejecución recibida los marcó como aprobados, pero sus flujos crean o editan datos.

## 5. Capturas y resultado

1. Captura la terminal al terminar cada spec: nombre `RFXX_...cy.js`, total `passing` y `failing`. Guarda `RFXX-FT-resumen.png`.
2. Para una pantalla del flujo, usa `npm run cypress:open`, ejecuta el spec y selecciona el paso en el panel de comandos. Guarda `RFXX-FT-pantalla.png`.
3. Ante un fallo, Cypress guarda una captura en `cypress/screenshots/`. Conserva el error y la captura como **fallo**, sin cambiar aserciones para forzar un aprobado.
4. Oculta credenciales y DNI en capturas destinadas al informe.

Las capturas automáticas de Cypress aparecen por defecto en los fallos; `0 Screenshots` en un spec aprobado es normal.

## 6. Azure y CI

El archivo `.github/workflows/main_retinai.yml` actual despliega la aplicación y verifica rutas publicadas. **No contiene pasos de `npm test` ni de Cypress.** La descripción anterior que decía que Jest corre en `build` y Cypress después del despliegue no corresponde a este workflow. Para obtener evidencia hoy, ejecuta los comandos locales anteriores y guarda las capturas.

Al terminar, borra la clave de la sesión de PowerShell:

```powershell
Remove-Item Env:CYPRESS_MED_PASSWORD,Env:CYPRESS_ADM_PASSWORD,Env:CYPRESS_SAD_PASSWORD,Env:CYPRESS_RF05_ALLOW_PRODUCTION -ErrorAction SilentlyContinue
$claveSegura = $null
$segura = $null
$seguraAdm = $null
$seguraSad = $null
```
