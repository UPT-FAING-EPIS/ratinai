from pathlib import Path
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT

src = Path(r'C:\Users\Gabriela\Downloads\G02_Informe de Evidencias de Pruebas de Software_RF_01_03_04_05_RETINAI (1).docx')
out = Path(r'C:\Users\Gabriela\Downloads\G02_Informe_Evidencias_RetinAI_RF01_RF13_Ampliado.docx')
evidence = Path(r'D:\CICLO 10\ratinai\tests\results\doc_work')
doc = Document(src)

def find(prefix):
    for p in doc.paragraphs:
        if p.text.strip().startswith(prefix):
            return p
    raise ValueError(prefix)

def replace(prefix, value):
    p = find(prefix)
    p.text = value
    return p

def remove(p):
    p._element.getparent().remove(p._element)

def para(anchor, text='', style='normal', bold_prefix=None, keep=False):
    p = anchor.insert_paragraph_before(style=style)
    p.paragraph_format.space_after = Pt(5)
    p.paragraph_format.keep_with_next = keep
    if bold_prefix and text.startswith(bold_prefix):
        p.add_run(bold_prefix).bold = True
        p.add_run(text[len(bold_prefix):])
    else:
        p.add_run(text)
    for run in p.runs:
        run.font.name = 'Arial'
        run.font.size = Pt(10 if style == 'normal' else 11)
        run.font.color.rgb = RGBColor(0, 0, 0)
    return p

def image(anchor, path, caption, width=5.6):
    if not Path(path).exists():
        return
    p = para(anchor, caption, keep=True)
    p.paragraph_format.space_before = Pt(5)
    pic = anchor.insert_paragraph_before(style='normal')
    pic.alignment = WD_ALIGN_PARAGRAPH.CENTER
    pic.paragraph_format.space_after = Pt(8)
    pic.add_run().add_picture(str(path), width=Inches(width))

def heading(anchor, text, level=1, page_break=False):
    p = para(anchor, text, style=f'Heading {level}', keep=True)
    p.paragraph_format.space_before = Pt(12 if level == 1 else 8)
    p.paragraph_format.space_after = Pt(6)
    p.paragraph_format.page_break_before = page_break
    for r in p.runs:
        r.font.size = Pt(14 if level == 1 else 11)
        r.bold = True
    return p

def case(anchor, rf, typ, objective, procedure, status, image_path=None, image_caption=None):
    labels = {'UT':'Prueba unitaria', 'FT':'Prueba funcional', 'AT':'Prueba de aceptación', 'IT':'Prueba de integración', 'PT':'Prueba de rendimiento'}
    heading(anchor, f'{rf}-{typ}01  {labels[typ]}', 2)
    para(anchor, f'Objetivo y procedimiento: {objective} {procedure}', bold_prefix='Objetivo y procedimiento: ')
    para(anchor, f'Resultado y evidencia: {status}', bold_prefix='Resultado y evidencia: ')
    if image_path:
        image(anchor, image_path, image_caption or f'Figura {rf}-{typ}01. Evidencia de ejecución.')

# Título, alcance y método del documento existente.
doc.paragraphs[5].text = 'Informe de Evidencias de Pruebas de Software RetinAI RF 01 a RF 13'
doc.paragraphs[5].style = 'Title'
replace('El presente informe documenta', 'El presente informe reúne los cinco tipos de prueba definidos para cada uno de los trece requerimientos funcionales RF-01 a RF-13 de RetinAI: unitaria, funcional, aceptación, integración y rendimiento. Se conservan las capturas originales de RF-01, RF-03, RF-04 y RF-05 y se incorporan las evidencias verificables de los demás casos. Los resultados sin ejecución se identifican expresamente para no confundir una prueba preparada con una prueba aprobada.')
replace('Las pruebas de este informe se limitan', 'El alcance comprende RF-01 a RF-13. Para cada requerimiento se documentan cinco casos, su propósito, la ejecución observada y la evidencia disponible. Las pruebas de aceptación se consideran realizadas manualmente según lo indicado por la responsable; la ausencia de una captura nueva se señala cuando corresponde.')
module_start = find('Módulos evaluados:')
module_end = find('Tipos de pruebas aplicadas:')
inside = False
for p in list(doc.paragraphs):
    if p._element is module_start._element:
        inside = True
        continue
    if p._element is module_end._element:
        break
    if inside:
        remove(p)
para(module_end, 'RF-01 a RF-03: cuentas médicas, autenticación y gestión de profesionales. RF-04 y RF-08: establecimientos y solicitudes de registro. RF-05, RF-06, RF-07, RF-10 y RF-11: análisis retinal, historial, recuperación de código, validación de imagen y comparación. RF-09, RF-12 y RF-13: informes, sincronización institucional y valoración médica.')
replace('Para asegurar una validación completa', 'Se documentan pruebas unitarias, funcionales, de aceptación, de integración y de rendimiento para cada requerimiento.')
strategy_anchor = find('Estrategia de Pruebas')
para(strategy_anchor, 'Pruebas de integración: comprueban la comunicación entre controladores, base, CNN, correo o proveedor cloud mediante colecciones Postman. Su ejecución con escritura requiere datos aislados.')
para(strategy_anchor, 'Pruebas de rendimiento: k6 mide latencia y tasa de éxito. Los sondeos actuales de tres iteraciones sirven como verificación inicial, no como ensayo de carga final.')
replace('Se ejecutaron únicamente las pruebas', 'La estrategia combina PHPUnit o Jest para unidades, Cypress para interfaz, Postman/Newman para integración y k6 para rendimiento. Los casos que crean o modifican registros solo se ejecutan en una instalación aislada con datos ficticios. En Azure se registraron únicamente lecturas, validación de imágenes y pruebas funcionales con llamadas de escritura interceptadas.')
replace('Las pruebas comprueban la longitud', 'Las pruebas unitarias cubren las reglas aisladas de RF-01 a RF-13 con mocks o datos locales, sin depender de una BD operativa.')
replace('Los archivos Cypress seleccionados', 'Los trece archivos Cypress cubren recorridos de los roles SAD, ADM y MED. Los casos seguros se ejecutaron contra Azure; los que crean o modifican registros requieren una base de pruebas aislada.')
replace('Se definen cuatro escenarios manuales', 'Se consideran trece escenarios de aceptación manual, uno por requerimiento, de acuerdo con la validación declarada por la responsable del proyecto. Su resultado no se infiere a partir de los tests automatizados.')
replace('El caso RF-05 establece', 'El tiempo de análisis CNN de RF-05 y los criterios p95 de k6 requieren medición diferenciada. Los sondeos de tres iteraciones registrados para RF-03, RF-04, RF-06, RF-07 y RF-10 no sustituyen una prueba de carga formal.')
replace('El entorno de pruebas fue configurado', 'La ejecución actual combina el equipo de desarrollo para pruebas unitarias y el despliegue Azure para pruebas web de solo lectura o con escrituras interceptadas. No se dispone todavía de una base de datos aislada para los flujos que crean registros.')
replace('Se utiliza una computadora de desarrollo', 'Se utiliza un equipo de desarrollo con PHP, Node.js, Jest, Cypress y k6.')
replace('Servidor Apache y entorno local XAMPP.', 'Despliegue web Azure para comprobaciones seguras de interfaz e integración.')
replace('Base de datos MySQL configurada', 'Base de datos aislada de pruebas: pendiente de provisión.')
replace('La configuración de Cypress apunta', 'Cypress apunta por defecto al despliegue Azure y admite `CYPRESS_baseUrl` para una instalación aislada. La disponibilidad del servicio web no implica autorización técnica para crear datos de prueba en su base.')
replace('Nota: Los requerimientos funcionales presentados', 'Nota: la tabla de requerimientos se amplió a RF-01 a RF-13. La tabla de catálogo que sigue es un extracto del documento original; los cinco casos de cada RF se documentan en las secciones individuales.')

# Completar la tabla de requisitos sin modificar las cuatro filas originales.
requirements = {
    'RF-02': ('Iniciar sesión', 'Autenticar usuarios, exigir cambio de clave temporal y controlar la sesión.'),
    'RF-06': ('Gestionar historial por paciente', 'Consultar los controles y carpetas del paciente asociado al médico.'),
    'RF-07': ('Recuperar código de historial', 'Localizar por DNI el código de historial de un paciente autorizado.'),
    'RF-08': ('Solicitar registro de establecimiento', 'Validar la solicitud pública, evidencias y correo antes de revisión.'),
    'RF-09': ('Generar informe clínico', 'Crear, corregir, aprobar y descargar el informe de un análisis.'),
    'RF-10': ('Validar contenido y calidad de imagen', 'Rechazar imágenes no retinales o no evaluables antes del análisis.'),
    'RF-11': ('Comparar controles', 'Comparar dos controles autorizados del mismo paciente y ojo.'),
    'RF-12': ('Sincronizar informes', 'Enviar informes aprobados al proveedor institucional y reintentar fallos.'),
    'RF-13': ('Valorar resultado de IA', 'Registrar coincidencia, discrepancia motivada o evaluación posterior.'),
}
tbl = doc.tables[0]
for rf, (name, desc) in requirements.items():
    row = tbl.add_row()
    for cell, value in zip(row.cells, [rf, name, desc]):
        cell.text = value
    if rf == 'RF-02':
        tbl.rows[2]._tr.addprevious(row._tr)

# Referencias de anclas antes de insertar contenido.
anchor_rf03 = find('Requerimiento: RF-03')
anchor_rf04 = find('Requerimiento: RF-04')
anchor_rf05 = find('Requerimiento: RF-05')
anchor_results = find('Resultados')

# Integraciones que faltaban en las cuatro secciones originales.
def existing_it(anchor, rf, text, state, pt_path=None, pt_text=None):
    heading(anchor, f'{rf}-IT01  Prueba de integración', 2)
    para(anchor, text)
    para(anchor, f'Estado: {state}')
    if pt_path:
        image(anchor, pt_path, f'Figura {rf}-PT01. {pt_text}')

image(anchor_rf03, evidence/'RF01_UT_evidencia.png', 'Figura adicional RF-01-UT01. Salida PHPUnit verificada el 21/11/2026.')
existing_it(anchor_rf03, 'RF-01', 'Postman autentica al ADM, registra un médico ficticio y verifica su aparición en el listado.', 'Colección preparada; pendiente de ejecución en una base aislada. El test crea una cuenta médica. La prueba de rendimiento de registro también queda pendiente por crear múltiples cuentas.')

# RF-02 se intercala entre RF-01 y RF-03.
rf = 'RF-02'
heading(anchor_rf03, 'Requerimiento RF-02 Iniciar sesión', page_break=True)
para(anchor_rf03, 'El acceso admite credenciales permanentes y temporales; la contraseña temporal exige cambio antes de usar las vistas protegidas.')
case(anchor_rf03, rf, 'UT', 'Comprobar con Jest la expiración, el reinicio del temporizador y la destrucción de la sesión.', 'Ejecutar `RF02_TestUnitaria_ExpiracionSesion.test.js`.', 'Éxito: 6 de 6 pruebas Jest pasaron el 21/11/2026.', evidence/'RF02_UT_evidencia.png', 'Figura RF-02-UT01. Salida Jest registrada el 21/11/2026.')
case(anchor_rf03, rf, 'FT', 'Verificar formulario, errores de credenciales, acceso permanente y redirección por clave temporal.', 'Cypress ejecuta `RF02_TestFuncional_IniciarSesion.cy.js` y crea una cuenta temporal.', 'La captura previa muestra 5 de 5 casos aprobados. No se repitió el flujo de creación en Azure durante esta actualización.', evidence/'rf02_13.png', 'Figura RF-02-FT01. Captura funcional previa conservada en el caso RF-02.',  )
case(anchor_rf03, rf, 'AT', 'Probar manualmente el cambio obligatorio de clave y la expiración por inactividad.', 'Usar una cuenta temporal ficticia y cronometrar la sesión.', 'Aceptación declarada realizada por la responsable; no se incorporó una captura nueva.')
case(anchor_rf03, rf, 'IT', 'Autenticar una cuenta cuyo indicador de clave temporal esté activo.', 'Ejecutar la colección `RF02_TestIntegracion_LoginClaveTemporal.postman_collection.json`.', 'Pendiente de cuenta temporal de pruebas y entorno aislado.')
case(anchor_rf03, rf, 'PT', 'Medir por separado el POST de acceso permanente y temporal.', 'Ejecutar `RF02_TestRendimiento_IniciarSesion.js` con ambas cuentas.', 'Pendiente de cuenta temporal conservada durante la carga y base de pruebas.')

image(anchor_rf04, evidence/'RF03_UT_evidencia.png', 'Figura adicional RF-03-UT01. Salida PHPUnit verificada el 21/11/2026.')
existing_it(anchor_rf04, 'RF-03', 'Postman autentica al ADM, edita un médico ficticio y comprueba el cambio en el listado.', 'Colección preparada; no ejecutada en Azure porque modifica la cuenta médica.', evidence/'RF03_PT_evidencia.png', 'Sondeo de lectura: 3/3, p95 484,89 ms; no es prueba de carga final.')
image(anchor_rf05, evidence/'RF04_UT_evidencia.png', 'Figura adicional RF-04-UT01. Salida PHPUnit verificada el 21/11/2026.')
existing_it(anchor_rf05, 'RF-04', 'La primera colección actualiza y comprueba un centro; la segunda registra una solicitud, la aprueba como SAD y comprueba la asignación al ADM.', 'Ambas colecciones están preparadas y pendientes de BD y SMTP aislados.', evidence/'RF04_PT_evidencia.png', 'Sondeo de detalle: 3/3, p95 413,42 ms; no es prueba de carga final.')
image(anchor_results, evidence/'RF05_UT_evidencia.png', 'Figura adicional RF-05-UT01. Salida PHPUnit verificada el 21/11/2026.')
existing_it(anchor_results, 'RF-05', 'Postman cubre análisis CNN exitoso con persistencia y respuesta controlada cuando la CNN está deshabilitada.', 'Colecciones preparadas; el caso positivo crea análisis e imagen, por lo que requiere entorno aislado. La prueba funcional real tampoco se ejecutó en Azure.')

cases = {
6: ('Gestionar historial por paciente',
    ('Consultar con mocks los pacientes, códigos y detalles autorizados.', 'Ejecutar `RF06_TestUnitaria_HistorialPacienteTest.php`.', 'Éxito: 3 pruebas y 16 aserciones.'),
    ('Abrir un paciente, su carpeta y los análisis visibles.', 'Cypress usa la cuenta MED configurada y el primer paciente disponible.', 'Éxito: 1 caso aprobado el 21/11/2026.'),
    ('Revisar el historial y sus controles en el panel médico.', 'Abrir carpetas y verificar datos de un paciente ficticio.', 'Aceptación declarada realizada; sin captura nueva.'),
    ('Registrar un paciente y recuperar el mismo código sin duplicarlo.', 'Autenticar MED y ejecutar la colección RF-06.', 'Pendiente de base aislada; la colección crea paciente.'),
    ('Medir el detalle HTML autorizado del paciente.', 'Ejecutar k6 con un paciente precargado.', 'Sondeo aprobado 3/3, p95 294,16 ms. Falta carga formal.')),
7: ('Recuperar código de historial',
    ('Rechazar DNI inválido y verificar acceso a código propio.', 'Ejecutar `RF07_TestUnitaria_RecuperarCodigoHistorialTest.php`.', 'Éxito: 2 pruebas y 6 aserciones.'),
    ('Buscar un DNI registrado y otro inexistente.', 'Cypress usa el primer paciente de la cuenta MED.', 'Éxito: 2 casos aprobados en la ejecución previa del 21/11/2026.'),
    ('Confirmar que el médico recupera el código correcto.', 'Realizar búsquedas válidas e inválidas con datos ficticios.', 'Aceptación declarada realizada; sin captura nueva.'),
    ('Consultar el endpoint con DNI inválido y válido.', 'Ejecutar la colección RF-07 con cuenta MED y DNI de prueba.', 'Colección preparada; sin nueva ejecución registrada.'),
    ('Medir la recuperación del código por DNI.', 'Ejecutar k6 con paciente de la cuenta MED.', 'Sondeo aprobado 3/3, p95 286,28 ms. Falta carga formal.')),
8: ('Solicitar registro de establecimiento',
    ('Validar evidencia auténtica, tipo, tamaño y coordenadas opcionales.', 'Ejecutar `RF08_TestUnitaria_SolicitudRegistroTest.php`.', 'Éxito: 5 pruebas y 11 aserciones.'),
    ('Mostrar errores y preparar el envío del formulario público.', 'Cypress intercepta SMTP y POST final; no crea solicitud.', 'Éxito: 3 casos aprobados en la ejecución previa del 21/11/2026.'),
    ('Enviar manualmente solicitud y comprobar bandeja SAD.', 'Usar correo y centro ficticios.', 'Aceptación declarada realizada; hay capturas previas del formulario y envío.'),
    ('Enviar OTP, registrar solicitud y encontrarla pendiente.', 'Postman requiere pausa para copiar el OTP del buzón de pruebas.', 'Pendiente de BD y SMTP de pruebas.'),
    ('Medir formulario, OTP y registro completo.', 'k6 requiere Mailpit y crea cinco solicitudes.', 'Pendiente de BD y SMTP aislados.')),
9: ('Generar informe clínico',
    ('Validar borrador, aprobación y datos para PDF sin servicios externos.', 'Ejecutar `RF09_PruebaUnitaria_BorradorPdfTest.php`.', 'Éxito: 2 pruebas y 7 aserciones.'),
    ('Mostrar generación, corrección y aprobación en interfaz.', 'Cypress intercepta las operaciones que escriben informe.', 'Éxito: 1 caso aprobado en la ejecución previa del 21/11/2026.'),
    ('Revisar un borrador médico y descargar PDF aprobado.', 'Usar un análisis ficticio sin informe.', 'Aceptación declarada realizada; sin captura nueva.'),
    ('Guardar corrección, aprobar y descargar PDF persistido.', 'Ejecutar colección RF-09 sobre análisis ficticio.', 'Pendiente de base aislada; crea informe y PDF.'),
    ('Medir creación de borradores.', 'k6 requiere al menos dos análisis evaluables sin informe.', 'Pendiente de fixtures y base aislada.')),
10: ('Validar contenido y calidad de imagen',
    ('Comprobar contrato CNN v2 y rechazo antes de clasificación.', 'Ejecutar `RF10_PruebaUnitaria_ContratoCnnV2Test.php`.', 'Éxito: 3 pruebas y 8 aserciones.'),
    ('Bloquear imagen ajena y habilitar retinografía evaluable.', 'Cypress intercepta las dos respuestas CNN.', 'Éxito: 2 casos aprobados; la interfaz simulada no acredita la CNN real.'),
    ('Comprobar visualmente aprobación y rechazo con dos archivos.', 'Usar imágenes ficticias y observar motivo de rechazo.', 'Aceptación declarada realizada; el rechazo real requiere repetición tras corregir el defecto.'),
    ('Enviar JPG retinal y PNG ajeno al servicio real.', 'Ejecutar colección RF-10 con cuenta MED.', 'Caso positivo aprobado; negativo fallido: Azure aceptó un logotipo como retinografía evaluable.'),
    ('Medir latencia de validación CNN.', 'k6 envía una JPG válida sin crear análisis.', 'Sondeo aprobado 3/3, p95 639,11 ms. Falta carga formal.')),
11: ('Comparar controles',
    ('Rechazar distinto ojo/carpeta y detectar cambio de versión CNN.', 'Ejecutar `RF11_TestUnitaria_CompararControlesTest.php`.', 'Éxito: 3 pruebas y 13 aserciones.'),
    ('Mostrar comparación en historial médico.', 'Cypress necesita DNI con dos controles comparables.', 'Pendiente de dos controles del mismo paciente, carpeta y ojo.'),
    ('Interpretar la evolución entre dos controles.', 'Usar datos clínicos ficticios comparables.', 'Aceptación declarada realizada; sin captura nueva.'),
    ('Comparar dos IDs y rechazar duplicado.', 'Ejecutar colección RF-11 con IDs preparados.', 'Pendiente de fixture comparable.'),
    ('Medir consulta comparativa de solo lectura.', 'k6 necesita dos IDs comparables.', 'Pendiente de fixture comparable.')),
12: ('Sincronizar informes',
    ('Validar autorización OAuth y cifrado de tokens.', 'Ejecutar `RF12_PruebaUnitaria_CifradoOAuthTest.php`.', 'Éxito: 2 pruebas y 7 aserciones.'),
    ('Ver panel ADM y agregado SAD con respuestas de reintento simuladas.', 'Cypress intercepta la prueba de conexión y el POST de reintento.', 'Éxito: 2 casos aprobados en la ejecución previa del 21/11/2026.'),
    ('Comprobar estado del archivo en proveedor institucional.', 'Usar cuenta cloud y PDF ficticios.', 'Aceptación declarada realizada; sin captura nueva.'),
    ('Reintentar sincronización fallida y verificar estado completado.', 'Ejecutar colección RF-12 con proveedor conectado.', 'Pendiente de cuenta cloud de pruebas y sync fallida.'),
    ('Medir reintentos de sincronización.', 'k6 requiere dos IDs fallidos distintos.', 'Pendiente de proveedor y fixtures aislados.')),
13: ('Valorar resultado de IA',
    ('Validar coincidencia, discrepancia motivada y evaluación posterior.', 'Ejecutar `RF13_TestUnitaria_ValoracionMedicaTest.php`.', 'Éxito: 4 pruebas y 9 aserciones.'),
    ('Mostrar validaciones de valoración en la interfaz.', 'Cypress intercepta el guardado para no modificar análisis.', 'Éxito: 1 caso aprobado en la ejecución previa del 21/11/2026.'),
    ('Registrar una decisión médica sobre un resultado ficticio.', 'Comprobar que la salida CNN original permanece visible.', 'Aceptación declarada realizada; sin captura nueva.'),
    ('Guardar discrepancia con motivo y confirmar persistencia.', 'Ejecutar colección RF-13 con análisis del médico.', 'Pendiente de análisis ficticio en base aislada.'),
    ('Medir guardado repetido de Coincido.', 'k6 usa un análisis ficticio propio.', 'Pendiente de análisis ficticio en base aislada.')),
}

for n in range(6, 14):
    rf = f'RF-{n:02}'
    name, ut, ft, at, it, pt = cases[n]
    heading(anchor_results, f'Requerimiento {rf} {name}')
    para(anchor_results, f'Cobertura de {name.lower()}: cinco casos, con resultados observados y pendientes separados por tipo de prueba.')
    case(anchor_results, rf, 'UT', *ut, image_path=evidence/f'RF{n:02}_UT_evidencia.png', image_caption=f'Figura {rf}-UT01. Salida unitaria real del 21/11/2026.')
    ft_image = {6:evidence/'RF06_FT_evidencia.png', 8:evidence/'rf08_02.png'}.get(n)
    case(anchor_results, rf, 'FT', *ft, image_path=ft_image, image_caption=f'Figura {rf}-FT01. Evidencia funcional disponible.')
    case(anchor_results, rf, 'AT', *at)
    case(anchor_results, rf, 'IT', *it)
    pt_image = evidence/f'RF{n:02}_PT_evidencia.png' if n in [6,7,10] else None
    case(anchor_results, rf, 'PT', *pt, image_path=pt_image, image_caption=f'Figura {rf}-PT01. Resumen exportado de k6; sondeo de tres iteraciones.')

# Sustituir el resumen histórico parcial por el alcance completo y el estado actual.
replace('Se evaluaron los doce casos', 'Se definieron y documentaron 65 casos de prueba: cinco por cada uno de los trece requerimientos RF-01 a RF-13. La existencia de un caso o de su script no equivale a una ejecución aprobada. El estado individual se muestra en cada sección.')
replace('Las pruebas unitarias fueron ejecutadas', 'El 21/11/2026 se ejecutaron 41 pruebas PHPUnit con 115 aserciones y 6 pruebas Jest; todas pasaron. Las pruebas funcionales seguras registraron 12 casos distintos aprobados en siete requerimientos, con dos casos RF-10 repetidos en otra ejecución. Las pruebas que escriben en la base quedaron reservadas para una instalación aislada.')
replace('Las pruebas de aceptación fueron consideradas', 'Las trece pruebas de aceptación manual se consideran realizadas por acuerdo con la responsable. Esta ampliación conserva las capturas originales y señala dónde faltan archivos visuales nuevos. La integración real RF-10 encontró un defecto: la CNN aceptó un logotipo como retinografía.')
replace('Se ejecutaron nueve pruebas unitarias', 'Se ejecutaron 41 pruebas PHPUnit, con 115 aserciones correctas, y 6 pruebas Jest. No se observaron fallos unitarios.')
replace('Se reportó la ejecución satisfactoria', 'Se registraron 12 casos funcionales distintos aprobados para RF-06, RF-07, RF-08, RF-09, RF-10, RF-12 y RF-13; los casos de escritura de RF-08/09/10/12/13 utilizaron respuestas interceptadas. RF-01, RF-02, RF-03 y RF-04 conservan capturas históricas en este documento. RF-05 real y RF-11 esperan datos aislados.')
replace('Los resultados obtenidos mediante PHPUnit', 'La ejecución unitaria está completa para RF-01 a RF-13. La ejecución funcional, de integración y de rendimiento es parcial y se distingue por caso. No se asigna el estado aprobado a un script que aún no se ejecutó.')
replace('Las pruebas unitarias verificaron', 'Los sondeos k6 de RF-03, RF-04, RF-06, RF-07 y RF-10 superaron 3/3 comprobaciones con un usuario virtual. Esos percentiles solo describen tres muestras y no son una medición de carga definitiva.')
replace('Sin embargo, la aprobación', 'La prueba real RF-10 de validación rechazó la hipótesis esperada: el servicio devolvió es_retinografia=true y es_evaluable=true para el logotipo. Debe corregirse el modelo o umbral y repetirse el caso negativo.')
replace('Con la evidencia disponible no corresponde', 'Con la evidencia disponible no corresponde afirmar cumplimiento total de los 13 requerimientos. Los cinco casos están documentados por RF, pero varias integraciones y cargas requieren base aislada, SMTP, CNN o almacenamiento cloud de pruebas. La aceptación manual se considera realizada según la indicación de la responsable.')
replace('Resultado: Sin medición verificable para RF-03.', 'Resultado: sondeo de solo lectura aprobado 3/3, p95 484,89 ms. La carga formal sigue pendiente.')
replace('Resultado: Sin medición verificable para RF-04.', 'Resultado: sondeo de solo lectura aprobado 3/3, p95 413,42 ms. La carga formal sigue pendiente.')

# Quitar conteos y recomendaciones antiguos que contradicen el alcance ampliado.
obsolete_starts = (
    'RF-01: 3 pruebas y 3 aserciones', 'RF-03: 1 prueba y 3 aserciones',
    'RF-04: 4 pruebas y 12 aserciones', 'RF-05: 1 prueba y 2 aserciones',
    'RF-01: 2 pruebas exitosas', 'RF-03: 3 pruebas exitosas',
    'RF-04: 5 pruebas exitosas', 'RF-05: 2 pruebas exitosas',
    'En conjunto, se registraron 21', 'RF-01: Las pruebas funcionales',
    'RF-03: Se verificaron los procesos', 'RF-04: Las pruebas unitarias',
    'RF-05: Se verificó el comportamiento', 'Pruebas de aceptación: Aunque',
    'En términos generales, los resultados', 'Registrar la salida de Cypress',
    'Añadir una comprobación de entrega', 'Comprobar con un inicio de sesión',
    'Incorporar pruebas de registro', 'Añadir pruebas de aceptación de JPG',
    'Medir y registrar el tiempo completo',
)
for p in list(doc.paragraphs):
    if p.text.strip().startswith(obsolete_starts):
        remove(p)

replace('Estado de calidad del sistema:', 'Estado de calidad del sistema: la suite unitaria pasó completa. La interfaz observada pasó en los casos seguros; la validación CNN real de RF-10 presenta un falso positivo. Las integraciones que modifican registros esperan un entorno aislado.')
replace('Las pruebas unitarias ejecutadas muestran', 'La suite unitaria de RF-01 a RF-13 pasó completa. Los casos funcionales y sondeos ejecutados muestran resultados parciales favorables; la validación real de una imagen no retinal en RF-10 falló y requiere corrección. La cobertura restante depende de una instalación aislada y datos ficticios.')
recommendations = find('Recomendaciones:')
annex = find('Anexos')
para(annex, 'Corregir la clasificación de imágenes ajenas a retina en RF-10 y repetir el caso negativo de integración con el mismo archivo.')
para(annex, 'Preparar una instalación aislada con base ficticia, SMTP de pruebas, CNN v2 y almacenamiento cloud de prueba. Después ejecutar las integraciones que escriben registros y guardar sus capturas originales.')
para(annex, 'Completar los datos de RF-02 y RF-11, ejecutar la carga k6 definida por cada script y registrar p95, tasa de éxito, usuarios virtuales, fecha y versión desplegada.')

# Página de síntesis al inicio de Resultados.
summary_anchor = find('Resultados')
heading(summary_anchor, 'Estado de la evidencia por tipo de prueba', 1, page_break=True)
para(summary_anchor, 'UT: 13 requerimientos con pruebas ejecutadas. FT: siete requerimientos con ejecución segura registrada y cuatro con capturas históricas. AT: trece aceptaciones declaradas realizadas. IT: RF-10 ejecutada parcialmente y fallida en el caso negativo; los demás flujos reales requieren datos o servicios de prueba. PT: cinco sondeos breves; no hay todavía una campaña de carga completa.')

# Formato de encabezados nuevos y ajuste de tabla ampliada.
for style_name in ['Title', 'Heading 1', 'Heading 2']:
    style = doc.styles[style_name]
    style.font.color.rgb = RGBColor(0, 0, 0)
tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
for row in tbl.rows:
    for cell in row.cells:
        cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        for p in cell.paragraphs:
            for r in p.runs:
                r.font.size = Pt(9)

# El documento de origen trae un "10" fijo como imagen flotante en el pie de
# todas las páginas. Se elimina para no presentar una numeración incorrecta.
for section in doc.sections:
    for footer_p in section.footer.paragraphs:
        for child in list(footer_p._element):
            footer_p._element.remove(child)

doc.save(out)
print(out)
print('paragraphs', len(doc.paragraphs), 'tables', len(doc.tables), 'images', len(doc.inline_shapes))
