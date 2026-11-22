# RF-05: imagen no retinal aceptada por la CNN

**Fecha:** 21/11/2026  
**Entorno:** Azure RetinAI  
**Archivo de prueba:** `tests/e2e/RF05_TestFuncional_AnalizarRetinografia.cy.js`  
**Estado:** defecto reproducido en Azure; corrección local pendiente de desplegar en la VM CNN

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

El test conserva la aserción de rechazo. La causa apunta al filtro remoto de contenido, cuyo umbral configurado en el repositorio es `0.38`.

## Corrección local

`ai_service/servidor_v2.py` ahora bloquea imágenes cuyo contenido es casi totalmente blanco o azul antes del filtro de calidad y del clasificador clínico. Conserva la probabilidad original del modelo para que el falso positivo sea visible. La misma validación se usa en `/api/validar` y `/api/analizar`.

Verificación local: los dos logotipos de `assets/images` se rechazaron; la retinografía de prueba y 27 imágenes retinales disponibles en el repositorio no se bloquearon. Se comprobó además que, para el logotipo, la respuesta indica `es_retinografia=false`, `es_evaluable=false` y no llama al modelo de calidad. Esto comprueba la barrera para estos archivos; no constituye una calibración general del filtro CNN.

**Pendiente:** copiar el servidor actualizado a la VM CNN, reiniciar el servicio y repetir RF-05 contra Azure. El despliegue de la aplicación PHP en Azure no actualiza por sí mismo esa VM.

## Imágenes anonimizadas añadidas al conjunto de pruebas

La validación directa en Azure devolvió:

| Archivo | Retinografía | Probabilidad de contenido | Evaluable | Probabilidad de calidad |
| --- | --- | ---: | --- | ---: |
| `tests/10003_left.jpeg` | Sí | 99,85 % | Sí | 93,14 % |
| `tests/10003_right.jpeg` | Sí | 99,83 % | Sí | 91,89 % |
| `tests/no retinografia images.jpg` | No | 28,62 % | No | 0 % |

RF-05 incluye estos casos, además del logotipo que continúa como regresión activa. La validación directa no creó análisis clínicos.

La captura automática del fallo queda en `cypress/screenshots/RF05_TestFuncional_AnalizarRetinografia.cy.js/`.
