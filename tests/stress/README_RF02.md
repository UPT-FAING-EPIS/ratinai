# Prueba de rendimiento RF-02 Inicio de sesión

El script `RF02_TestRendimiento_IniciarSesion.js` mide por separado el inicio de sesión con contraseña permanente y temporal. Cada iteración confirma la redirección y abre la vista correspondiente con la sesión recién creada. Usa hasta cuatro usuarios virtuales durante 40 segundos. No crea cuentas ni cambia contraseñas.

## Preparación

- Instalar k6 y disponer de un entorno de pruebas con base de datos propia.
- Preparar una cuenta activa con contraseña permanente y otra activa con `es_password_temporal=1`. La segunda debe conservar su contraseña temporal durante la prueba.
- Definir `RF02_USER_ROLE` con el rol de la cuenta permanente: `SAD`, `ADM` o `MED`.
- Elegir el criterio `RF02_MAX_P95_MS` para la latencia del POST de login. Su valor predeterminado es 2000 ms; es un criterio de esta prueba, no un límite establecido por el SRS.

Ejemplo en PowerShell, sustituyendo los valores por credenciales de prueba:

```powershell
$env:BASE_URL = 'http://ratinai.local'
$env:RF02_USER_EMAIL = 'administrador-de-prueba@example.test'
$env:RF02_USER_PASSWORD = '<clave permanente de prueba>'
$env:RF02_USER_ROLE = 'ADM'
$env:RF02_TEMP_EMAIL = 'medico-temporal@example.test'
$env:RF02_TEMP_PASSWORD = '<clave temporal de prueba>'
$env:RF02_MAX_P95_MS = '2000'
k6 run tests/stress/RF02_TestRendimiento_IniciarSesion.js
```

## Interpretación

- `rf02_login_ms`: duración del POST de autenticación, separada por `tipo:permanente` y `tipo:temporal`. El percentil 95 debe estar bajo `RF02_MAX_P95_MS`.
- `rf02_flujo_ms`: tiempo observado para autenticarse y abrir la vista autorizada. Se informa sin un límite contractual, porque el SRS no define uno para el login.
- `rf02_inicio_correcto`: porcentaje de iteraciones con redirección correcta y vista accesible. Debe superar el 98 % en ambos tipos.

Para documentar el resultado, registrar fecha, URL y configuración del entorno de pruebas, versión desplegada, número de iteraciones, percentiles 95, tasas de éxito y salida de k6. La expiración a los cinco minutos se verifica con la prueba unitaria y la aceptación manual de RF-02; esta carga breve mide el rendimiento del inicio de sesión.
