# RF-07 Recuperar código de historial

RF-07 es el requerimiento más cercano a completar con el entorno disponible. La prueba unitaria y la funcional ya pasaron; k6 tiene un sondeo de 3/3 comprobaciones. La colección de integración también es de consulta y puede ejecutarse con una cuenta médica de prueba y un paciente de su historial. **La aceptación manual se cuenta como realizada según lo acordado.**

Esta guía usa PowerShell en Windows. Ejecuta los bloques en **la misma ventana** para conservar las variables de entorno. No pegues contraseñas ni DNI de pacientes reales en las capturas.

## 1. Preparar el entorno

```powershell
Set-Location 'D:\CICLO 10\ratinai'

$env:TEST_BASE_URL = 'https://retinai-ehcadnergkbkd9dr.eastus2-01.azurewebsites.net'
$env:CYPRESS_baseUrl = $env:TEST_BASE_URL
$env:BASE_URL = $env:TEST_BASE_URL

$env:CYPRESS_MED_EMAIL = 'hfamiliagutierrez@gmail.com'
$env:RF07_MED_EMAIL = $env:CYPRESS_MED_EMAIL

$claveSegura = Read-Host 'Clave del médico de prueba' -AsSecureString
$clave = [System.Net.NetworkCredential]::new('prueba', $claveSegura).Password
$env:CYPRESS_MED_PASSWORD = $clave
$env:RF07_MED_PASSWORD = $clave

$evidencia = Join-Path $env:USERPROFILE 'Pictures\RetinAI-Evidencias\RF07'
New-Item -ItemType Directory -Force -Path $evidencia | Out-Null
```

Elige un **DNI ficticio de ocho dígitos** que aparezca en **Médico → Historial de pacientes** y tenga al menos un análisis asociado a esa misma cuenta. Escríbelo solo en tu consola:

```powershell
$env:RF07_PATIENT_DNI = Read-Host 'DNI ficticio del paciente del médico'
if ($env:RF07_PATIENT_DNI -notmatch '^\d{8}$') { throw 'El DNI debe tener exactamente 8 dígitos.' }
```

Antes de ejecutar Cypress, Newman o k6, comprueba que las credenciales abran el historial y que ese DNI figure en él. Si aparece un error, corrige las variables y detente; un `0 %` de k6 después de fallar el login no mide el rendimiento de RF-07.

```powershell
$sesionRF07 = New-Object Microsoft.PowerShell.Commands.WebRequestSession
Invoke-WebRequest "$env:TEST_BASE_URL/controllers/AuthController.php?action=login" `
  -Method Post -Body @{ email = $env:RF07_MED_EMAIL; password = $env:RF07_MED_PASSWORD } `
  -WebSession $sesionRF07 -UseBasicParsing | Out-Null
$historialRF07 = Invoke-WebRequest "$env:TEST_BASE_URL/views/medico/pacientes.php" `
  -WebSession $sesionRF07 -UseBasicParsing
if ($historialRF07.Content -notmatch 'paciente-card' -or
    -not $historialRF07.Content.Contains($env:RF07_PATIENT_DNI)) {
  throw 'No se abrió el historial médico o el DNI no aparece. Revisa correo, clave y DNI.'
}
'Preparación OK: cuenta médica e historial disponibles'
```

Comprueba que las herramientas estén disponibles:

```powershell
php --version
npx cypress --version
& 'C:\Program Files\k6\k6.exe' version
```

## 2. UT Prueba unitaria RF-07

Verifica DNI inválido, autorización médica y recuperación del código mediante mocks. No usa la BD.

```powershell
php .\phpunit-9.phar .\tests\unit\RF07_TestUnitaria_RecuperarCodigoHistorialTest.php
```

**Resultado esperado:** `OK (2 tests, 6 assertions)`. Haz una captura de la terminal con el comando y el `OK`. Guárdala como `RF07-UT01.png` en la carpeta de evidencia.

## 3. FT Prueba funcional RF-07 con Cypress

Inicia sesión como médico, recupera el código de un DNI presente en su historial y muestra el mensaje de ausencia para un DNI inexistente. Esta prueba consulta la aplicación; no crea pacientes.

```powershell
npx cypress run --browser electron --spec 'tests/e2e/RF07_TestFuncional_RecuperarCodigoHistorial.cy.js'
```

**Resultado esperado:** `2 passing` y `0 failing`. Captura el resumen de Cypress como `RF07-FT01.png`. Para capturar también la interfaz, ejecuta `npx cypress open`, selecciona el spec de RF-07 y, al finalizar, pulsa el paso **Buscar** en el panel izquierdo para mostrar la pantalla correspondiente. Si `00000000` existe en tu base, configura otro DNI inexistente de ocho dígitos con `$env:CYPRESS_RF07_DNI_INEXISTENTE = '<DNI ficticio inexistente>'` antes de ejecutar.

## 4. AT Aceptación manual RF-07

Esta prueba ya se considera realizada por acuerdo. Si necesitas su captura para el informe:

1. Entra al sitio con el médico de prueba.
2. Abre **Historial de pacientes**, escribe el DNI ficticio y pulsa **Buscar**.
3. Comprueba `Paciente encontrado. Código de historial: PAC-...` y captura la pantalla como `RF07-AT01-valido.png`.
4. Repite con un DNI ficticio inexistente y captura `RF07-AT01-inexistente.png`.

Oculta el DNI en las capturas que vayas a compartir.

## 5. IT Integración RF-07 con Newman

La colección autentica al médico, rechaza un DNI con letras y recupera el código de un DNI válido. Usa el mismo DNI ficticio configurado arriba. Newman mantiene la cookie entre las tres solicitudes.

```powershell
npx --yes newman run '.\tests\integration\RF07_TestIntegracion_RecuperarCodigo.postman_collection.json' `
  --env-var "base_url=$env:TEST_BASE_URL" `
  --env-var "doctor_email=$env:RF07_MED_EMAIL" `
  --env-var "doctor_password=$env:RF07_MED_PASSWORD" `
  --env-var "history_dni=$env:RF07_PATIENT_DNI" `
  --reporters cli
```

**Resultado esperado:** dos aserciones aprobadas, ninguna fallida. Captura el resumen como `RF07-IT01.png`. Si falla, conserva la captura del error; **no lo marques aprobado**. Evita exportar el JSON completo de Newman porque puede contener la clave de prueba. En Postman puedes importar el mismo archivo de colección, llenar `base_url`, `doctor_email`, `doctor_password` y `history_dni`, ejecutar **Collection Runner** y capturar **Test Results**.

## 6. PT Rendimiento RF-07 con k6

En Azure realiza solo el sondeo breve de lectura. Repite el login y la recuperación tres veces y guarda el resumen JSON:

```powershell
& 'C:\Program Files\k6\k6.exe' run --vus 1 --iterations 3 `
  --summary-export (Join-Path $evidencia 'RF07-PT01-sondeo.json') `
  '.\tests\stress\RF07_TestRendimiento_RecuperarCodigo.js'
```

**Resultado esperado:** `rf07_correcto = 100 %` y p95 de `rf07_operacion_ms` bajo 2000 ms. Captura el resumen como `RF07-PT01-sondeo.png`. La repetición verificada del 21/11/2026 obtuvo **3/3 y p95 196,93 ms**; tu resultado puede variar.

Si `rf07_correcto = 0 %` y `rf07_operacion_ms = 0 s`, falló el inicio de sesión y no se midió la operación. Revisa la preparación y repite solo el sondeo.

Cuando tengas una instalación **aislada**, cambia `TEST_BASE_URL`, `CYPRESS_baseUrl` y `BASE_URL` a esa URL y ejecuta la carga definida por el script (2 usuarios virtuales durante 30 segundos):

```powershell
if ($env:BASE_URL -like '*azurewebsites.net*') {
  throw 'La carga formal requiere una instalación aislada. Cambia BASE_URL antes de continuar.'
}
& 'C:\Program Files\k6\k6.exe' run `
  --summary-export (Join-Path $evidencia 'RF07-PT01-carga.json') `
  '.\tests\stress\RF07_TestRendimiento_RecuperarCodigo.js'
```

Guarda la captura como `RF07-PT01-carga.png`. **El sondeo en Azure no sustituye esta carga formal.**

## 7. Comprobar y cerrar la evidencia

Debes tener `RF07-UT01.png`, `RF07-FT01.png`, `RF07-AT01-valido.png`, `RF07-AT01-inexistente.png`, `RF07-IT01.png` y `RF07-PT01-sondeo.png`, además del resumen JSON de k6. Anota junto a cada archivo la fecha, URL del entorno, versión desplegada y resultado real.

Para cada captura pulsa **Win + Mayús + S**, selecciona el área con el nombre y resultado de la prueba, pega en Paint con **Ctrl + V** y guarda el PNG en `$evidencia`.

Después de terminar, limpia de la sesión de PowerShell la clave de prueba:

```powershell
Remove-Item Env:CYPRESS_MED_PASSWORD,Env:RF07_MED_PASSWORD -ErrorAction SilentlyContinue
$clave = $null
$claveSegura = $null
```
