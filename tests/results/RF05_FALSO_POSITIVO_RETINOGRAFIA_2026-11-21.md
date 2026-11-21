# RF-05: imagen no retinal aceptada por la CNN

**Fecha:** 21/11/2026  
**Entorno:** Azure RetinAI  
**Archivo de prueba:** `tests/e2e/RF05_TestFuncional_AnalizarRetinografia.cy.js`  
**Estado:** defecto reproducido; caso negativo fallido

## Reproducción

1. Entrar como médico de prueba y abrir **Nuevo análisis**.
2. Identificar a un paciente de prueba y seleccionar el ojo derecho.
3. Cargar `assets/images/logo_retinai_fondo_blanco.png`.
4. Pulsar **Validar contenido y calidad**.

La imagen es un logotipo azul sobre fondo blanco; no es una retinografía.

## Resultado esperado

`validacion.es_retinografia = false`, `validacion.es_evaluable = false` y clasificación deshabilitada.

## Resultado observado

La respuesta de `validar_imagen` devolvió `es_retinografia = true`, `probabilidad_retinografia = 70,01 %`, `es_evaluable = true` y `probabilidad_calidad = 51,47 %`. El caso negativo de Cypress falló. El caso positivo con `assets/images/retinopatia_normal.jpg` pasó y creó un análisis de prueba; su validación devolvió 99,94 % de probabilidad retinal y 87,04 % de calidad.

El test conserva la aserción de rechazo. La causa apunta al filtro remoto de contenido, cuyo umbral configurado en el repositorio es `0.38`. Cambiar el umbral solo para aprobar este archivo podría rechazar retinografías reales. Antes de modificarlo se necesita evaluar el filtro con un conjunto de imágenes retinales y no retinales, revisar sensibilidad y especificidad, y desplegar una versión validada.

La captura automática del fallo queda en `cypress/screenshots/RF05_TestFuncional_AnalizarRetinografia.cy.js/`.
