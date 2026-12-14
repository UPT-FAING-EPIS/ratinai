![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.001.png)		**RetinAI**

![C:\Users\EPIS\Documents\upt.png](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.002.png)

**UNIVERSIDAD PRIVADA DE TACNA**

**FACULTAD DE INGENIERÍA**

**Escuela Profesional de Ingeniería de Sistemas**


` `**Proyecto “*Sistema web para el diagnóstico de anomalías oculares en el servicio de oftalmología de Tacna, 2026”***

Curso: Construcción de Software II


Docente: *Mag. Ricardo Eduardo Valcarcel Alvarado*


Integrantes:

***Gutierrez Mamani, Gabriela Luzkalid	2022074263***

***Fuentes Avalos, Sebastian Nicolas	2022073902***





**Tacna – Perú**

***2026***


|CONTROL DE VERSIONES||||||
| :-: | :- | :- | :- | :- | :- |
|Versión|Hecha por|Revisada por|Aprobada por|Fecha|Motivo|
|1\.0|SFA|GGM|GGM|08/04/2026|Versión Original|
|2\.0|SFA|GGM|GGM|01/05/2026|Versión 2.0|
|3\.0|SFA|GGM|GGM|11/05/2026|Versión 3.0. Narrativa a nivel de análisis del requerimiento 2|
|4\.0|GGM / SFA|GGM|GGM|03/10/2026|Actualización a 13 RF, nueva CNN, casos de uso CU-09 a CU-13 y trazabilidad funcional|
|4\.1|GGM / SFA|GGM|GGM|12/11/2026|Concordancia RF–CF–CU; actualización de los requisitos no funcionales y reglas de negocio; incorporación de las narrativas CU-09 a CU-13 y precisión de ambientes, datos y limitaciones.|












<a name="_heading=h.mq8hbfe99sz"></a>***Sistema web para el diagnóstico de anomalías oculares en el servicio de oftalmología de Tacna, 2026***

**Versión {4.1}**



|CONTROL DE VERSIONES||||||
| :-: | :- | :- | :- | :- | :- |
|Versión|Hecha por|Revisada por|Aprobada por|Fecha|Motivo|
|1\.0|SFA|GGM|GGM|08/04/2026|Versión Original|
|2\.0|SFA|GGM|GGM|24/04/2026|Versión 2.0|
|3\.0|SFA|GGM|GGM|11/05/2026|Versión 3.0. Narrativa a nivel de análisis del requerimiento 2|
|4\.0|GGM / SFA|GGM|GGM|03/10/2026|Actualización a 13 RF, nueva CNN, casos de uso CU-09 a CU-13 y trazabilidad funcional|
|4\.1|GGM / SFA|GGM|GGM|12/11/2026|Concordancia RF–CF–CU; actualización de los requisitos no funcionales y reglas de negocio; incorporación de las narrativas CU-09 a CU-13 y precisión de ambientes, datos y limitaciones.|





**ÍNDICE GENERAL**

[**INTRODUCCIÓN	4**](#_heading=h.c4fz35nf2fck)

[**1. Generalidades de la Empresa	4**](#_heading=h.ilhhsa6hfwys)

[a. Nombre de la Empresa	4](#_heading=h.20kq9gg1s04f)

[b. Visión	4](#_heading=h.orruturij04a)

[c. Misión	4](#_heading=h.gtywi321jq5y)

[d. Organigrama	4](#_heading=h.ube54r1v0wv7)

[**2. Visionamiento de la Empresa	4**](#_heading=h.kxeli94gk1l3)

[a. Descripcion del Problema	4](#_heading=h.51ahjdk3tj9y)

[b. Objetivos de Negocios	4](#_heading=h.xvzufuy6t3sn)

[c. Objetivos de Diseño	4](#_heading=h.tqwnn1f8hpnj)

[d. Alcance del proyecto	4](#_heading=h.d5xrb21b7r21)

[e. Viabilidad del Sistema	4](#_heading=h.ydwry7635wy)

[f. Informacion obtenida del Levantamiento de Informacion	4](#_heading=h.8y37qg1pkmm4)

[**3. Análisis de Procesos	4**](#_heading=h.z4688j81gk3)

[a. Diagrama del Proceso Actual – Diagrama de actividades	4](#_heading=h.byuepevwetcq)

[b. Diagrama del Proceso Propuesto – Diagrama de actividades Inicial	4](#_heading=h.w2eps68q7ywo)

[**4. Especificacion de Requerimientos de Software	4**](#_heading=h.9wo2wejqfro4)

[a. Cuadro de Requerimientos funcionales Inicial	4](#_heading=h.fmbyeok6i5d8)

[b. Cuadro de Requerimientos No funcionales	4](#_heading=h.h39i77qi9ptt)

[c. Cuadro de Requerimientos funcionales Final	4](#_heading=h.8fu0br5jubbf)

[d. Reglas de Negocio	9](#_heading=h.9zzam4o53sn0)

[**5. Fase de Desarrollo	9**](#_heading=h.5t41anr2lteh)

[a. Perfiles de Usuario	9](#_heading=h.ewxqeri4k8lz)

[b. Modelo Conceptual	9](#_heading=h.ljxn9qq0m6vx)

[i. Diagrama de Paquetes	9](#_heading=h.cy5q0z29ojbn)

[ii. Diagrama de Casos de Uso	9](#_heading=h.yfaon9se50yn)

[iii. Escenarios de Caso de Uso (narrativa)	11](#_heading=h.lx3agqtwbg3k)

[c. Modelo Logico	17](#_heading=h.h8sz2eogzdph)

[i. Analisis de Objetos	17](#_heading=h.7rss6ewfecm4)

[ii. Diagrama de Actividades con objetos	17](#_heading=h.9tb1rcf3n8wl)

[iii. Diagrama de Secuencia	18](#_heading=h.sqc42yupfv0u)

[iv. Diagrama de Clases	20](#_heading=h.62jk56mcib6l)

[**CONCLUSIONES	20**](#_heading=h.d3j6l422dw9o)

[**RECOMENDACIONES	20**](#_heading=h.xcl3sylx82ax)

[**BIBLIOGRAFIA	20**](#_heading=h.2rtz24mxzzhd)

[**WEBGRAFIA	20**](#_heading=h.usqumakp4j32)
#
#
# <a name="_heading=h.ouc9fd5emb3l"></a><a name="_heading=h.hldpu8pjgggz"></a><a name="_heading=h.c4fz35nf2fck"></a>I[NTRODUCCIÓN](#_heading=h.3ho70vlxmoq8)
1. # <a name="_heading=h.ilhhsa6hfwys"></a>[Generalidades de la Empresa](#_heading=h.e5v25xbxublq)
   1. ## <a name="_heading=h.20kq9gg1s04f"></a>Nombre de la Empresa
      CAPICODEX
   1. ## <a name="_heading=h.orruturij04a"></a>Visión
      En CAPICODEX aspiramos a desarrollar soluciones tecnológicas aplicadas al sector salud que sean accesibles, seguras y trazables. Con RetinAI buscamos facilitar la revisión de retinografías mediante inteligencia artificial sin sustituir la valoración profesional del médico.
   1. ## <a name="_heading=h.gtywi321jq5y"></a>Misión
      Nos comprometemos a brindar una solución de apoyo para médicos oftalmólogos y establecimientos de salud que permita analizar imágenes retinianas, generar informes PDF, identificar pacientes mediante un código de historial, consultar sus análisis anteriores y presentar alertas referenciales, manteniendo criterios de seguridad, usabilidad, trazabilidad y responsabilidad clínica.
1. ## <a name="_heading=h.ube54r1v0wv7"></a>Organigrama
**Imagen 01**

*Organigrama del equipo de CAPICODEX*
## ![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.003.png)
<a name="_heading=h.unbiwjskt20x"></a>Nota: Este organigrama funcional simple representa una estructura vertical de dos personas, donde la máxima autoridad supervisa directamente la ejecución técnica. Se basa en una relación de jerarquía directa (línea continua), con una división clara entre liderazgo estratégico y ejecución técnica. 
1. # <a name="_heading=h.kxeli94gk1l3"></a>[Visionamiento de la Empresa](#_heading=h.e5v25xbxublq)
   1. ## <a name="_heading=h.51ahjdk3tj9y"></a>Descripción del Problema
Los médicos oftalmólogos requieren herramientas tecnológicas que faciliten la revisión de retinografías, permitan consultar controles anteriores y reduzcan tareas manuales de documentación. RetinAI aborda esta necesidad mediante validación de imágenes, resultados referenciales de IA y revisión médica trazable.
1. ## <a name="_heading=h.xvzufuy6t3sn"></a>Objetivos de Negocios
- Evolución funcional: utilizar la versión v2 operativa en producción para identificar si la imagen corresponde a una retinografía y mantener la comprobación de evaluabilidad como condición requerida antes de presentar una clasificación clínica válida.
- Calidad técnica: ejecutar pruebas funcionales, de integración y regresión y medir las salidas de la versión efectivamente utilizada, sin atribuirle automáticamente resultados de versiones anteriores
- Sostenibilidad técnica: mantener una arquitectura cloud viable para el proyecto y registrar los costos reales cuando se disponga de las tarifas vigentes. 
- Trazabilidad: conservar la versión del modelo utilizada y relacionar resultados, controles, informes y valoración médica dentro del sistema.
  1. ## <a name="_heading=h.tqwnn1f8hpnj"></a>Objetivos de Diseño
- Garantizar una experiencia de usuario fluida, que permita tanto a jóvenes como adultos navegar fácilmente por la plataforma sin necesidad de conocimientos técnicos.
- Desarrollar interfaces específicas para médicos en Oftalmología adaptando las funcionalidades a sus necesidades particulares.
- Utilizar una paleta de colores amigable, íconos comprensibles y componentes visuales coherentes que refuercen la identidad de la marca y la confianza del usuario

1. ## <a name="_heading=h.d5xrb21b7r21"></a>Alcance del proyecto
RetinAI es una plataforma web de apoyo a la evaluación de retinografías. Las funciones clínicas y administrativas requieren autenticación y autorización por rol; el titular de un centro puede acceder al trámite público de solicitud de registro sin adquirir acceso al sistema clínico. El catálogo comprende RF-01 a RF-13 y conserva la distinción entre producción Azure + EC2 y el ensayo local híbrido XAMPP + EC2.

|Módulo|Descripción actualizada|
| :- | :- |
|Acceso y autenticación|Inicio de sesión por rol, contraseña temporal, cambio obligatorio y expiración tras cinco minutos de inactividad.|
|Gestión de establecimientos|Registro y edición de establecimientos y asignación de un administrador responsable.|
|Gestión de médicos|Creación, consulta, edición, restablecimiento de contraseña y desactivación de médicos por establecimiento.|
|Solicitud de registro|Registro de solicitudes enviadas por dueños de centros oftalmológicos para revisión administrativa.|
|Validación de imagen|Verificación de que el archivo corresponde a una retinografía y posee calidad suficiente antes de mostrar resultados.|
|Análisis retinal|Procesamiento mediante CNN y presentación de resultados referenciales por categoría, probabilidades y alertas.|
|Historial de pacientes|Registro y consulta cronológica de análisis mediante código único de paciente.|
|Comparación de controles|Comparación de imágenes y resultados del mismo ojo, incluyendo la versión del modelo utilizada.|
|Informes|Generación de borrador asistido por IA, revisión médica, aprobación y producción del PDF final.|
|Valoración médica|Identificación de contenido retinal mediante v2 operativa en producción y comprobación requerida de evaluabilidad antes de mostrar una clasificación clínica válida.|
|Informes|Preparación del borrador mediante un servicio de lenguaje habilitado, revisión y aprobación médica y generación del PDF final.|
|Sincronización|Conservación local del informe aprobado y sincronización con el destino institucional cuando la integración esté configurada y autorizada.|

Queda fuera del alcance de esta versión la integración con equipos físicos de retinografía, sistemas de historia clínica electrónica (HIS) o plataformas de telemedicina.

1. ## <a name="_heading=h.ydwry7635wy"></a>Viabilidad del Sistema
- Factibilidad Operativa

La factibilidad operativa evalúa si el sistema RetinAI puede ser adoptado de manera efectiva por los usuarios finales y si el entorno organizacional del servicio de oftalmología de Tacna tiene la capacidad de mantenerlo en funcionamiento de forma sostenida.

**Capacidad del Cliente para Mantener el Sistema**

La operación del prototipo se realizará en el entorno definido para el curso. Los usuarios acceden mediante navegador y el equipo CAPICODEX mantiene los componentes técnicos durante la fase académica.

La disponibilidad del sistema depende de los servicios cloud vigentes. La aplicación se ejecuta en Azure App Service y los servicios de datos e IA en Amazon EC2; los incidentes deberán gestionarse de forma remota y registrarse para trazabilidad.

**Impacto en los Usuarios**

**Tabla 01**

*Impacto del Sistema RetinAI en los Usuarios*

|Usuario|Impacto Esperado|Indicador de Éxito|
| :- | :- | :- |
|Médico oftalmólogo|Menos pasos manuales para validar, analizar, consultar controles y preparar informes.|<p>Tiempo de respuesta de extremo a extremo ≤ 5 segundos y puntuación SUS ≥ 70 puntos; ambos sujetos a medición documentada.</p><p></p>|
|Administrador|Gestión centralizada de médicos del establecimiento.|Ejecución correcta de RF-01 y RF-03.|
|Super Admin|Gestión de establecimientos y administradores responsables.|Ejecución correcta de RF-04.|
|Paciente (indirecto)|Información organizada para revisión por el médico.|No se atribuye diagnóstico al sistema.|

*Nota. Fuente: Elaboración propia (2026). Los indicadores expresan metas de evaluación de la experiencia y la operación del sistema; no representan mediciones ya obtenidas.*

- Factibilidad Legal

El presente análisis determina si el proyecto RetinAI presenta conflictos con las restricciones legales aplicables en el Perú en materia de protección de datos personales, confidencialidad de información clínica, ejercicio de la medicina y regulación de tecnologías de salud.

**Tabla 02**

*Cumplimiento de Normativas Legales Aplicables al Sistema RetinAI*
|**Norma Legal**|**Aplicación al Proyecto RetinAI**|**Medida de Cumplimiento**|
| - | - | - |
|Ley N.° 29733, Ley de Protección de Datos Personales, y su Reglamento aprobado por D. S. N.° 016-2024-JUS|La producción trata datos reales de pacientes y datos de usuarios, además de imágenes relacionadas con la atención de salud.|Identificar responsables del tratamiento y sustentar las autorizaciones, medidas de acceso, custodia, información a los titulares y demás controles aplicables mediante evidencia del ambiente productivo.|
|Ley N° 26842 — Ley General de Salud (1997)|El sistema procesa imágenes médicas y entrega resultados que podrían influir en decisiones clínicas. La ley establece principios de confidencialidad de información clínica y responsabilidad del profesional de salud.|Advertencia explícita en interfaz y reporte PDF: los resultados son referenciales y no reemplazan el diagnóstico médico definitivo. El médico tratante conserva la responsabilidad clínica.|
|Ley N° 30024 — Ley que crea el Registro Nacional de Historias Clínicas Electrónicas|El sistema no se integra con historias clínicas electrónicas (HIS) en esta versión, por lo que no aplica directamente. Sin embargo, los reportes PDF generados pueden ser adjuntados manualmente al expediente.|Fuera del alcance de esta versión. Se documenta como área de expansión futura.|
|Evaluación regulatoria de tecnologías de salud|El carácter referencial declarado para los resultados no determina, por sí solo, la clasificación regulatoria del producto.|Someter cualquier uso institucional o comercial que lo requiera a una evaluación especializada del alcance y la clasificación aplicable.|
|Ley N° 27269 — Ley de Firmas y Certificados Digitales|Los reportes PDF generados por el sistema son documentos de apoyo clínico, no documentos con firma digital de valor legal.|Los reportes incluyen nombre del médico y fecha, pero no requieren firma digital en esta versión académica.|

*Nota. La tabla identifica normas y controles que deben evaluarse para el tratamiento de datos reales y el uso previsto de RetinAI. No constituye una declaración de cumplimiento legal acreditado; ese cumplimiento requiere una revisión específica y sus evidencias.*

- Factibilidad Social

El valor del proyecto se centra en apoyar el trabajo de revisión y documentación del médico mediante una plataforma web accesible y trazable. Los resultados generados por la IA son referenciales y no sustituyen la decisión clínica final.

RetinAI busca facilitar la revisión de retinografías y la organización de la información asociada mediante un flujo web de apoyo. El alcance del proyecto de curso no atribuye resultados clínicos ni beneficios poblacionales que no hayan sido medidos.

- Factibilidad Ambiental

La factibilidad ambiental evalúa el impacto y la repercusión del proyecto RetinAI sobre el medio ambiente, considerando el ciclo de vida del sistema desde su desarrollo hasta su operación y posible discontinuación.

**Tabla 03**

*Cumplimiento de Normativas Ambientales al Sistema RetinAI*
|**Aspecto Ambiental**|**Descripción**|**Nivel de Impacto**|
| - | - | - |
|Consumo energético del servidor|La producción documentada utiliza Azure App Service y Amazon EC2. La evaluación de consumo requiere datos de configuración y utilización de ambos servicios.|No medido.|
|Entrenamiento del modelo|El entrenamiento del modelo se realiza en Google Colab con GPU. Es un proceso de corta duración (estimado en 2-6 horas para el dataset ODIR-5K), no continuo, y Google declara el uso de energías renovables en sus centros de datos.|No medido.|
|Documentación digital|Los informes PDF permiten su conservación y consulta digital. Una disminución efectiva de impresiones requiere comparar el proceso anterior y el actual.|Beneficio potencial no cuantificado.|
|Residuos electrónicos|El sistema es software puro y no requiere hardware adicional específico. No genera residuos electrónicos propios. El hardware de los consultorios (PCs existentes) es reutilizado sin modificación.|Neutro — no genera hardware adicional.|

Nota. La factibilidad ambiental del prototipo se limita a describir el uso de infraestructura cloud y documentación digital. Cualquier afirmación cuantitativa sobre consumo energético, energías renovables o reducción ambiental deberá incorporarse únicamente cuando exista evidencia específica que la sustente.
1. ## <a name="_heading=h.8y37qg1pkmm4"></a>Información obtenida del Levantamiento de Información
- Entrevistas con usuarios potenciales.
- Análisis de competidores.
- Revisión de estudios de mercado y tendencias tecnológicas.




1. # <a name="_heading=h.z4688j81gk3"></a>An[álisis de Procesos](#_heading=h.e5v25xbxublq)
   1. ## <a name="_heading=h.byuepevwetcq"></a>Diagrama del Proceso Actual – Diagrama de actividades
**Imagen 02**

*Diagrama de actividades actual del INSTITUTO DE EVALUACIÓN DE TECNOLOGÍAS EN SALUD E INVESTIGACIÓN*

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.004.png)

Nota: Flujograma del Diagnóstico y Tratamiento de la Retinopatía Diabética y el Edema Macular Diabético del informe de “GUÍA DE PRÁCTICA CLÍNICA PARA EL DIAGNÓSTICO Y TRATAMIENTO DE LA RETINOPATÍA DIABÉTICA Y EL EDEMA MACULAR DIABÉTICO 2019” del INSTITUTO DE EVALUACIÓN DE TECNOLOGÍAS EN SALUD E INVESTIGACIÓN

1. # <a name="_heading=h.9wo2wejqfro4"></a>[Especificación de Requerimientos de Software](#_heading=h.e5v25xbxublq)
   1. ## <a name="_heading=h.fmbyeok6i5d8"></a>Cuadro de Requerimientos funcionales Inicial
**Tabla 04**
#

|<a name="_heading=h.nzmy3xrdhiiy"></a>Código|Nombre|Descripción|Criticidad|Prioridad|
| :- | :- | :- | :- | :- |
|RF-01|Crear cuenta médica|El administrador registra al médico, activa su cuenta y le asigna una contraseña temporal para el primer acceso. El sistema comunica las credenciales mediante el servicio de correo configurado. La contraseña temporal debe cambiarse antes de utilizar otras funciones protegidas.|Alta|Must|
|RF-02|Iniciar sesión|El usuario activo accede según su rol; la sesión expira tras cinco minutos y una contraseña temporal obliga a cambiarla antes de continuar.|Alta|Must|
|RF-03|Gestionar médicos|El administrador consulta médicos de su establecimiento, edita sus datos, restablece contraseñas mediante claves temporales y desactiva accesos.|Alta|Must|
|RF-04|Gestionar establecimientos|El Super Admin registra establecimientos, asigna un administrador responsable y edita sus datos conforme al procedimiento de autorización establecido.|Alta|Must|
|RF-05|Analizar retinografía|El médico carga una imagen JPG o PNG y RetinAI presenta resultados referenciales por categoría, probabilidades y alertas dentro del tiempo máximo definido.|Alta|Must|
|RF-06|Consultar historial del paciente|RetinAI asigna un código único en el primer análisis y permite al médico consultar los análisis del paciente ordenados cronológicamente.|Media|Should|
|RF-07|Recuperar código de historial|El médico obtiene el código único de historial de un paciente mediante su DNI cuando el código se desconoce o se ha extraviado.|Media|Should|
|RF-08|Solicitar registro de establecimiento|El dueño de un centro oftalmológico envía los datos del establecimiento para que el administrador de la plataforma revise la solicitud.|Media|Should|
|RF-09|Generar borrador de informe|RetinAI genera mediante un servicio de lenguaje un borrador basado en resultados y controles previos; el médico lo revisa, edita y aprueba.|Alta|Must|
|RF-10|Validar imagen retinal|La CNN verifica que la imagen sea una retinografía evaluable; si falla, RetinAI informa el motivo y bloquea la presentación de resultados clínicos.|Alta|Must|
|RF-11|Comparar controles del paciente|El médico compara controles del mismo ojo; RetinAI muestra fechas, resultados y versiones del modelo, y advierte cuando las versiones son distintas.|Media|Should|
|RF-12|Sincronizar informes aprobados|RetinAI conserva el PDF aprobado y lo sincroniza con el almacenamiento institucional, mostrando el estado del envío y permitiendo reintentar los fallidos.|Media|Should|
|RF-13|Registrar valoración médica|El médico registra Coincido, Discrepo o Evaluar después; RetinAI conserva la valoración y calcula estadísticas solo con resultados efectivamente valorados.|Media|Should|


1. ## <a name="_heading=h.h39i77qi9ptt"></a>Cuadro de Requerimientos No funcionales
**Tabla 05**

|Código|Nombre|Descripción|
| - | - | - |
|RNF-01|Tiempo de respuesta|El análisis debe presentar su resultado en un máximo de 5 segundos de extremo a extremo, desde la confirmación de carga hasta la visualización por el médico. Es una meta pendiente de medición en el ambiente correspondiente.|
|RNF-02|Usabilidad|El flujo principal debe organizarse en un máximo de tres interacciones principales: preparación de la carga con identificación de paciente y ojo, confirmación del análisis y visualización del resultado. Los campos obligatorios forman parte de la primera etapa. El cumplimiento se comprobará mediante una prueba de usabilidad definida.|
|RNF-03|Seguridad de acceso|Las funciones protegidas deben exigir autenticación y autorización por rol, expirar la sesión después de cinco minutos de inactividad e impedir el uso de otras funciones protegidas mientras la contraseña sea temporal.|
|RNF-04|Compatibilidad|Las funciones principales deben funcionar en Chrome, Firefox y Edge, en las versiones y sistemas operativos definidos para la matriz de pruebas de esta entrega.|
|RNF-05|Escalabilidad|La solución debe admitir múltiples establecimientos, administradores y médicos. La capacidad y la degradación aceptable se determinarán mediante una carga de prueba y una configuración de infraestructura identificadas.|
|RNF-06|Disponibilidad|La meta de disponibilidad del sistema es ≥ 95 % durante un periodo de medición identificado. No constituye una disponibilidad observada hasta contar con registros del ambiente productivo.|
|RNF-07|Protección de datos|Los datos personales, imágenes e informes deben tratarse con confidencialidad y acceso restringido. Producción contiene datos reales de pacientes; las pruebas y demostraciones utilizan conjuntos sintéticos o desidentificados.|
|RNF-08|Advertencia clínica|Los resultados son referenciales. La interfaz y los informes deben indicar que la valoración y la decisión clínica final corresponden al médico.|

1. ## <a name="_heading=h.8fu0br5jubbf"></a>Matriz de trazabilidad entre necesidades y requerimientos funcionales
**Tabla 06**

|**ID**|**Título de necesidad**|**Código**|**Requerimiento**|**Descripción**|**Criticidad**|**Prioridad (MoSCoW)**|
| :-: | :- | :-: | :- | :- | :-: | :-: |
|N1|El establecimiento necesita habilitar cuentas médicas de forma controlada.|RF-01|Crear cuenta médica|El administrador registra al médico, activa su cuenta y le asigna una contraseña temporal para el primer acceso. El sistema comunica las credenciales mediante el servicio de correo configurado. La contraseña temporal debe cambiarse antes de utilizar otras funciones protegidas.|Alta|3 — M|
|N2|Los usuarios autorizados necesitan acceder al sistema de acuerdo con su rol.|RF-02|Iniciar sesión|El usuario activo accede según su rol; la sesión expira tras cinco minutos y una contraseña temporal obliga a cambiarla antes de continuar.|Alta|3 — M|
|N3|El administrador necesita gestionar las cuentas médicas de su establecimiento.|RF-03|Gestionar médicos|El administrador consulta médicos de su establecimiento, edita sus datos, restablece contraseñas mediante claves temporales y desactiva accesos.|Alta|3 — M|
|N4|La plataforma necesita administrar establecimientos y responsables.|RF-04|Gestionar establecimientos|El Super Admin registra establecimientos, asigna un administrador responsable y edita sus datos conforme al procedimiento de autorización establecido.|Alta|3 — M|
|N5|El médico necesita obtener resultados referenciales de una retinografía.|RF-05|Analizar retinografía|El médico carga una imagen JPG o PNG y RetinAI presenta resultados referenciales por categoría, probabilidades y alertas dentro del tiempo máximo definido.|Alta|3 — M|
|N6|El médico necesita consultar controles previos del paciente.|RF-06|Consultar historial del paciente|RetinAI asigna un código único en el primer análisis y permite al médico consultar los análisis del paciente ordenados cronológicamente.|Media|2 — S|
|N7|El médico necesita recuperar el código de historial mediante el DNI.|RF-07|Recuperar código de historial|El médico obtiene el código único de historial de un paciente mediante su DNI cuando el código se desconoce o se ha extraviado.|Media|2 — S|
|N8|El dueño de un centro necesita solicitar el registro de su establecimiento.|RF-08|Solicitar registro de establecimiento|El dueño de un centro oftalmológico envía los datos del establecimiento para que el administrador de la plataforma revise la solicitud.|Media|2 — S|
|N9|El médico necesita preparar un informe a partir de resultados y controles previos.|RF-09|Generar borrador de informe|RetinAI genera mediante un servicio de lenguaje un borrador basado en resultados y controles previos; el médico lo revisa, edita y aprueba.|Alta|3 — M|
|N10|El sistema debe impedir resultados clínicos sobre imágenes no retinales o no evaluables.|RF-10|Validar imagen retinal|La CNN verifica que la imagen sea una retinografía evaluable; si falla, RetinAI informa el motivo y bloquea la presentación de resultados clínicos.|Alta|3 — M|
|N11|El médico necesita comparar controles anteriores del mismo ojo.|RF-11|Comparar controles del paciente|El médico compara controles del mismo ojo; RetinAI muestra fechas, resultados y versiones del modelo, y advierte cuando las versiones son distintas.|Media|2 — S|
|N12|El establecimiento necesita conservar y sincronizar informes aprobados.|RF-12|Sincronizar informes aprobados|RetinAI conserva el PDF aprobado y lo sincroniza con el almacenamiento institucional, mostrando el estado del envío y permitiendo reintentar los fallidos.|Media|2 — S|
|N13|El médico necesita registrar su valoración frente al resultado de IA.|RF-13|Registrar valoración médica|El médico registra Coincido, Discrepo o Evaluar después; RetinAI conserva la valoración y calcula estadísticas solo con resultados efectivamente valorados.|Media|2 — S|

Fuente: Elaboración propia (2026). Prioridades según método MoSCoW: 3 = Must Have · 2 = Should Have · 1 = Could Have · 0 = Won't Have

Nota. Esta tabla resume el alcance funcional del sistema RetinAI, estructurado según las necesidades de los actores principales: médico oftalmólogo, Usuario establecimiento y Admin.

1. ## <a name="_heading=h.9zzam4o53sn0"></a>Reglas de Negocio
- El número de Colegio Médico del Perú (CMP) debe ser un identificador único; el sistema impedirá el registro de múltiples cuentas con el mismo número
- La gestión de usuarios es autónoma por institución: los Administradores de establecimiento solo tienen visibilidad y control sobre los médicos de su propia sede
- La sesión de cualquier usuario debe expirar automáticamente tras 5 minutos de inactividad, redirigiendo obligatoriamente a la pantalla de inicio de sesión
- El sistema sólo aceptará para el análisis retinografías en formato JPG o PNG que no superen un tamaño máximo de 10 MB
- Si la imagen no corresponde a una retinografía o no es evaluable, RetinAI debe informar el motivo y solicitar otra imagen sin mostrar una clasificación clínica como válida.
- Toda imagen cargada debe pasar obligatoriamente por un proceso de preprocesamiento automático (redimensionamiento a 224x224 px y normalización) antes de la inferencia
- Los resultados generados por el modelo son exclusivamente de carácter referencial y de apoyo clínico, no reemplazando el valoración y decisión clínica final
- Cada paciente será identificado mediante un código único de historial (UUID) generado automáticamente en su primer análisis para proteger su identidad
- El historial de análisis registrados en el sistema es de solo lectura, por lo que no puede ser modificado ni eliminado por ningún usuario
- Todo reporte generado en formato PDF debe incluir obligatoriamente la leyenda legal que deslinda responsabilidad y asigna la decisión final al médico tratante
- Cada establecimiento registrado en el sistema debe contar exactamente con un Administrador activo asignado por el Super Administrador
- La versión del modelo utilizada en cada análisis debe conservarse para trazabilidad; sus parámetros internos no serán modificables por los usuarios de la plataforma.
- El tiempo de respuesta desde la confirmación de carga hasta la presentación del resultado tendrá como meta un máximo de cinco segundos de extremo a extremo.
- La alerta visual se mostrará de acuerdo con el umbral configurado en los metadatos de la versión del modelo que produjo el resultado. El valor utilizado debe quedar identificado para interpretar la alerta; no se establece en este documento un porcentaje fijo no sustentado.
- Cada paciente se identificará en el sistema mediante un código único de historial con formato PAC- seguido de cinco dígitos. El DNI se utilizará para localizar el registro conforme a los permisos y no sustituirá el código interno.
- La versión del modelo utilizada en cada análisis se conservará para trazabilidad. Al comparar resultados de versiones distintas, el sistema advertirá que sus probabilidades pueden no ser directamente equivalentes.

Conservar las otras reglas, incluida la prohibición de presentar clasificación clínica válida para imágenes que no superen la validación requerida.

1. # <a name="_heading=h.5t41anr2lteh"></a>[Fase de Desarrollo](#_heading=h.e5v25xbxublq)
   1. ## <a name="_heading=h.ewxqeri4k8lz"></a>[Perfiles de Usuario](#_heading=h.o4jq2aq6vyt6)
**Tabla 07** . 

*Perfiles de Usuario del Sistema RetinAI*

|**Campo**|**Médico Oftalmólogo**|**Administrador del establecimiento**|**Admin**|
| - | - | - | - |
|**Descripción**|Médico oftalmólogo que utiliza RetinAI como herramienta de apoyo para revisar retinografías, historial, comparaciones e informes.|Personal técnico o directivo del establecimiento de salud responsable de gestionar el acceso de los médicos a la plataforma.|Responsable del sistema a nivel global, encargado de habilitar nuevos establecimientos y asignar administradores.|
|**Nivel de acceso**|Usuario operativo|Gestor institucional|Gestor del sistema|
|**Conocimiento técnico requerido**|Básico — manejo de navegador web y archivos de imagen. No requiere conocimientos de inteligencia artificial ni programación.|Básico-medio — manejo de navegador web y comprensión de roles de usuario dentro de la plataforma.|Medio — comprensión general del sistema, sus módulos y la jerarquía de establecimientos.|
|**Frecuencia de uso**|Alta — durante cada consulta clínica en la que se requiera análisis retinal.|Media — cuando existan solicitudes de registro pendientes o cambios en el personal médico.|Baja — únicamente al registrar un nuevo establecimiento o asignar un nuevo administrador.|
|**Funciones principales**|Cargar retinografías, revisar resultados e historial, comparar controles, preparar y aprobar informes y registrar la valoración.|Crear y gestionar las cuentas médicas de sus establecimientos, incluidos datos, contraseñas temporales y desactivación de accesos.|Gestionar establecimientos y responsables, y revisar las solicitudes de registro de centros.|
|**Motivaciones de uso**|Disponer de un flujo trazable de apoyo para revisar retinografías y documentar su valoración.|Garantizar que solo personal médico habilitado y verificado acceda a la plataforma de su institución.|Expandir el alcance del sistema a nuevos establecimientos de salud de Tacna de forma controlada.|
|**Restricciones**|No administra usuarios. La valoración y decisión clínica final corresponden al médico.|Solo puede gestionar médicos de su propio establecimiento. No puede registrar nuevos establecimientos.|No interviene en la operación diaria de cada establecimiento. Solo gestiona la habilitación inicial.|
|**Dispositivo de acceso**|PC de escritorio o laptop del consultorio, mediante navegador Chrome o Firefox.|PC de escritorio o laptop, mediante navegador Chrome o Firefox.|PC de escritorio o laptop, mediante navegador Chrome o Firefox.|

*Nota. Fuente: Elaboración propia (2026). Los perfiles corresponden a Médico, Administrador del establecimiento y Super Admin. El titular que solicita registrar un centro participa en el caso de uso CU-08 como actor externo; enviar la solicitud no le confiere acceso a las funciones protegidas.*

1. ## <a name="_heading=h.ljxn9qq0m6vx"></a>[Modelo Conceptual](#_heading=h.o4jq2aq6vyt6)
   1. ### <a name="_heading=h.cy5q0z29ojbn"></a>Diagrama de Paquetes
![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.005.png)

1. ### <a name="_heading=h.yfaon9se50yn"></a>Diagrama de Casos de Uso 
Un diagrama de casos de uso representa las interacciones entre los actores y el sistema, mostrando las funcionalidades principales que este ofrece y cómo los diferentes usuarios se relacionan con estas capacidades para lograr sus objetivos.

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.006.png)

Nota. El diagrama actualizado identifica los actores y los 13 requerimientos funcionales vigentes de RetinAI. La CNN forma parte interna del sistema; el servicio de lenguaje y el almacenamiento institucional se representan como sistemas externos cuando intervienen en RF-09 y RF-12.
1. ### <a name="_heading=h.lx3agqtwbg3k"></a>Escenarios de Caso de Uso (narrativa)
RF-01 — Crear cuenta médica
|CASO DE USO —Crear cuenta médica  |  CU-01||
| - | :- |
|Actor|Administrador|
|Descripción|RetinAI crea la cuenta activa y le asigna una contraseña temporal, generada por el sistema o proporcionada en el registro por el administrador. La comunica al médico mediante el servicio de correo configurado. El médico debe cambiarla antes de utilizar otras funciones protegidas.|
|Precondiciones|<p>El Administrador tiene sesión activa en la plataforma RetinAI.</p><p>El Administrador dispone del nombre completo, correo electrónico, número CMP y especialidad del médico a registrar.</p><p>El correo electrónico y el número CMP del médico no están registrados previamente en el sistema.</p><p>El sistema se encuentra operativo con conexión a base de datos y servicio de correo disponible.</p>|
|Postcondiciones|<p>La cuenta del médico queda creada con estado «Activo» en la base de datos del establecimiento.</p><p>El médico recibe un correo electrónico con su contraseña temporal de primer acceso.</p><p>La cuenta queda marcada como «Clave temporal», indicando que el médico deberá cambiarla en su primer ingreso.</p><p>El médico aparece en la tabla «Médicos activos» del panel del Administrador.</p>|
|FLUJO NORMAL||
|Acción del actor|Curso del sistema|
|1\. El Administrador, con sesión activa, selecciona la opción «Médicos» en el menú lateral izquierdo bajo la sección «GESTIÓN».|2\. El sistema carga la vista «Médicos activos» mostrando la tabla de médicos registrados en el establecimiento (Hospital de la Solidaridad). La tabla incluye las columnas: Médico (nombre + correo), CMP, Especialidad, Último Acceso, Estado y Acción. En la esquina superior derecha aparece el botón azul «Agregar Médico».|
|3\. El Administrador hace clic en el botón «Agregar Médico» ubicado en la parte superior derecha del panel.|4\. El sistema navega a la vista de registro. Aparece una tarjeta blanca centrada con el encabezado «Registrar nuevo médico» acompañado del subítulo «El médico recibirá una contraseña temporal para su primer acceso.» Sobre el formulario se muestra un banner informativo azul: «El médico se creará como Activo con contraseña temporal. Deberá cambiarla en su primer ingreso.»|
|5\. El Administrador completa los datos del médico: nombre completo, correo electrónico válido y no registrado, número CMP y especialidad. La contraseña temporal no se ingresa manualmente.|6\. El sistema valida los datos ingresados y muestra las ayudas de formato correspondientes. Al guardar el registro, RetinAI genera internamente la contraseña temporal.|
|7\. El Administrador presiona el botón «Guardar médico».|8\. El sistema valida que los campos obligatorios estén completos y que el correo electrónico tenga un formato válido. Si todo es correcto, continúa con la verificación de unicidad; si hay errores, ejecuta el Flujo Alternativo A.|
||9\. El sistema consulta la base de datos del establecimiento para verificar que el número CMP y el correo electrónico ingresados no existan previamente. Si alguno ya está registrado, ejecuta el Flujo Alternativo B. Si ambos son únicos,sigue.|
||10\. El sistema crea la cuenta del médico con estado «Activo» y la marca como «Clave temporal». Genera el registro en la base de datos del establecimiento y, de forma simultánea, envía un correo electrónico al correo registrado del médico. El correo tiene asunto «Acceso a RetinAI - Su cuenta ha sido creada» e incluye: banner de marca RetinAI en azul, saludo personalizado «¡Bienvenido, Dr. [Nombre]!», descripción del rol asignado «Médico Oftalmólogo», la contraseña temporal en formato destacado (tipografía monoespaciada), botón «Iniciar Sesión Ahora» y aviso en rojo: «Importante: Por razones de seguridad, el sistema le solicitará cambiar esta contraseña temporal por una nueva en su primer acceso.»|
||11\. El sistema muestra el mensaje de confirmación: «Cuenta creada exitosamente. Se ha enviado una contraseña temporal al correo del médico.» La vista regresa al panel «Médicos activos», donde el nuevo médico aparece en la tabla con estado «Activo» y la etiqueta «Clave temporal» en color naranja, indicando que aún no ha cambiado su contraseña.|
|FLUJO ALTERNATIVO — Datos Incompletos o Formato Inválido||
|Acción del actor|Curso del sistema|
|3A. El Administrador deja uno o más campos vacíos o ingresa un correo con formato inválido (ej. «kalid@» o «kalid.com»).|4A. El sistema detecta los campos con error al hacer clic en «Guardar médico» y muestra indicadores visuales en cada dato incorrecto. El registro no se crea mientras existan errores de validación.|
|5A. El Administrador corrige los campos indicados.|El sistema elimina los indicadores de error conforme el usuario corrige cada campo y los valida en tiempo real. Una vez todos los campos son válidos, el Administrador puede volver a hacer clic en «Guardar médico» para continuar con el Paso 4 del flujo normal.|
|FLUJO ALTERNATIVO — CMP o Correo ya Registrado||
|Acción del actor|Curso del sistema|
|3B. El Administrador ingresa un número CMP o correo electrónico que ya está registrado en el sistema (ej. el correo gg2022074263@virtual.upt.pe ya existe).|5B. El sistema muestra un banner de error en la parte superior del formulario con fondo rojo claro: «⚠ Ya existe un usuario con ese correo electrónico.» (o mensaje equivalente para CMP duplicado). Todos los campos previamente ingresados se conservan. El registro no se crea. El Administrador puede corregir el dato duplicado y reenviar el formulario.|
|5B.1 El Administrador corrige el correo o CMP por un valor único.|El sistema elimina el banner de error y permite que el Administrador vuelva a intentar el registro desde el Paso 4 del flujo normal.|
|EXCEPCIONES||
|Error al enviar correo: Si el sistema no puede enviar la contraseña temporal al correo del médico (por fallo en el servicio SMTP, tiempo de espera agotado u otro error de conectividad), la cuenta se crea igualmente con estado «Activo» y marca «Clave temporal». El sistema muestra al Administrador la contraseña temporal directamente en pantalla, dentro de un cuadro destacado, para que pueda entregársela al médico de forma manual. Se registra internamente el fallo de envío de correo para auditoría.||
|Error al guardar: Si el sistema no puede completar la escritura en la base de datos por un error técnico (fallo de conexión, timeout, error de servidor), muestra el mensaje: «No se pudo crear la cuenta. Intente nuevamente.» No se crea ningún registro parcial ni se envía ningún correo. Todos los datos ingresados en el formulario se conservan para que el Administrador pueda reintentar la operación sin tener que completar el formulario nuevamente.||


RF-02 — Iniciar sesión
|CASO DE USO — Iniciar Sesión  |  CU-02||
| - | :- |
|Actor|Usuarios · Sistema|
|Descripción|El sistema permite que un usuario registrado acceda a la plataforma RetinAI ingresando su correo electrónico y contraseña. El acceso se inicia desde la página principal pública y redirige al panel de trabajo correspondiente según el rol del usuario. Por seguridad, la sesión expira automáticamente tras 5 minutos de inactividad. Si el sistema detecta que un médico ingresa por primera vez con una contraseña provisional, lo obliga a establecer una contraseña permanente antes de continuar.|
|Precondiciones|<p>El usuario dispone de una cuenta activa y registrada. El servicio de autenticación y la base de datos están disponibles. El usuario accede a la pantalla de inicio de sesión.</p><p></p>|
|Postcondiciones|Si las credenciales son válidas, se registra el acceso y se habilita el panel correspondiente al rol. Si la contraseña es temporal, el usuario es dirigido al cambio obligatorio y no puede utilizar otras funciones protegidas hasta completarlo. Tras cinco minutos de inactividad, la sesión debe terminar y exigir un nuevo inicio de sesión.|
|FLUJO NORMAL||
|Acción del actor|Curso del sistema|
|1. ` `El usuario accede a la página principal de RetinAI y hace clic en el botón **«Ingresar a la Plataforma»** (sección principal) o en **«Iniciar Sesión en el Sistema»** (sección inferior de la página).|2. El sistema presenta la pantalla de inicio de sesión: una tarjeta blanca centrada sobre fondo azul oscuro con el logotipo RetinAI, un campo de correo electrónico, un campo de contraseña con opción de mostrar u ocultar los caracteres, el botón **«Iniciar sesión»** y el aviso «La sesión expira tras 5 minutos de inactividad por seguridad» en la parte inferior.|
|3. El usuario escribe su correo electrónico y su contraseña. Puede hacer clic en el ícono de ojo para ver los caracteres ingresados.|4. El sistema refleja el texto del correo en el campo correspondiente. El campo de contraseña oculta los caracteres por defecto y los muestra solo si el usuario activa el ícono de ojo.|
|5. El usuario hace clic en **«Iniciar sesión»**.|6. El sistema verifica que ambos campos estén completos y que las credenciales correspondan a una cuenta activa. Si son correctas, registra el acceso y redirige al usuario a su panel según su rol: **Super Administrador** → panel de gestión global de establecimientos y usuarios; **Administrador** → panel de solicitudes pendientes y médicos activos; **Médico** → panel de nuevo análisis e historial de pacientes. En todos los casos, la barra superior muestra el nombre del usuario, su rol y el botón «Salir». En la esquina inferior izquierda aparece el contador **«Sesión: 05:00»** que comienza a contar regresivamente.|
|SUB FLUJO  — Inicio de Sesión  (Rol Super Administrador)||
|Acción del actor|Curso del sistema|
|El Super Administrador ingresa su correo y contraseña, y hace clic en «Iniciar sesión». |El sistema valida las credenciales y detecta el rol Super Administrador. Registra la fecha y hora de último acceso. |
||El sistema redirige al panel global. La barra superior muestra el badge «Super Administrador», el nombre «Super Administrador», la etiqueta «Control Global» y el botón «Salir». En la esquina inferior izquierda aparece el contador «Sesión: 05:00» iniciando la cuenta regresiva. |
||El sistema presenta tres tarjetas de métricas globales: Establecimientos, Médicos activos y Administradores, cada una con su contador. |
||En el menú lateral bajo «Sistema Global» se muestran dos secciones: Establecimientos y Usuarios del Sistema. La vista por defecto carga Establecimientos, con una tabla que incluye las columnas: #, Nombre, Dirección, Médicos y Estado. |
|SUB FLUJO  — Inicio de Sesión  (Rol Administrador)||
|Acción del actor|Curso del sistema|
|El Administrador ingresa su correo y contraseña, y hace clic en «Iniciar sesión». |Administrador. Registra la fecha y hora de último acceso. |
||El sistema redirige al panel del establecimiento. La barra superior muestra el badge «Administrador», el nombre del usuario, la etiqueta «Mi Establecimiento» y el botón «Salir». En la esquina inferior izquierda aparece el contador «Sesión: 05:00» iniciando la cuenta regresiva. |
||El sistema presenta dos tarjetas de contadores: Pendientes y Activos, correspondientes al establecimiento del administrador. |
||En el menú lateral bajo «Gestión» se muestran dos secciones: Solicitudes pendientes y Médicos activos. La vista por defecto carga Médicos activos, con el mensaje «No hay médicos activos en este establecimiento» si la lista está vacía. |
|SUB FLUJO  — Inicio de Sesión  (Rol Médico)||
|Acción del actor|Curso del sistema|
|El Médico ingresa su correo y contraseña, y hace clic en «Iniciar sesión». |El sistema valida las credenciales, detecta el rol Médico y verifica si la contraseña es provisional. Si es permanente, registra la fecha y hora de último acceso y continúa el flujo normal. Si es provisional, ejecuta el Flujo Alternativo A. |
||El sistema redirige al panel médico. La barra superior muestra el badge «Médico», el nombre del doctor y el botón «Salir». En la esquina inferior izquierda del panel aparece el nombre completo del médico, su especialidad «Médico Oftalmólogo» y el contador «Sesión: 05:00» iniciando la cuenta regresiva. |
||El menú lateral muestra tres secciones bajo «Análisis»: Nuevo análisis e Historial de pacientes; y bajo «Sistema»: Información del modelo. La vista por defecto carga Nuevo análisis retinal. |
||El sistema presenta el formulario de análisis con una zona de carga drag-and-drop para retinografía (JPG o PNG, máximo 10 MB), un campo de DNI del paciente con el botón «Buscar / registrar paciente», y el stepper de progreso con tres etapas: Cargar imagen → Procesando → Resultado. |
|FLUJO ALTERNATIVO — Contraseña Temporal Detectada (Rol MED)||
|Acción del actor|Curso del sistema|
|5A.1. El usuario ingresa sus credenciales correctamente y hace clic en **«Iniciar sesión»**.|5A.2. El sistema detecta que el usuario ingresa con una contraseña provisional asignada por el administrador. Lo redirige a una pantalla de cambio de contraseña obligatorio. Esta pantalla mantiene el mismo diseño del login (tarjeta blanca sobre fondo azul oscuro) y muestra una alerta amarilla con el mensaje: **«Hola, Dr. [Nombre]. Debe establecer una contraseña permanente para continuar.»** El médico no puede acceder a ninguna otra sección hasta completar este paso. |
|5A.3. El usuario escribe su nueva contraseña en el campo **«NUEVA CONTRASEÑA»**. |5A.4. El sistema evalúa en tiempo real la seguridad de la contraseña y muestra una barra de progreso con su nivel: **Muy débil** (rojo) → **Débil** (naranja) → **Aceptable** (amarillo) → **Fuerte** (verde) → **Muy fuerte** (verde intenso). |
|5A.5. El usuario repite la contraseña en el campo **«CONFIRMAR CONTRASEÑA»** y hace clic en **«Establecer contraseña»**. También puede hacer clic en «Cerrar sesión» si desea cancelar el proceso. |5A.6. El sistema verifica que la contraseña tenga al menos 6 caracteres y que ambos campos coincidan. Si es válida, actualiza la contraseña, marca la cuenta como permanente y redirige al médico a su panel de trabajo. |
|FLUJO ALTERNATIVO B — Campos Vacíos||
|Acción del actor|Curso del sistema|
|1B. El usuario hace clic en «Iniciar sesión» sin haber completado el campo de correo o el de contraseña.|<p>2B. El sistema no envía el formulario y muestra el aviso: «Por favor ingrese correo y contraseña.» La pantalla permanece igual sin recargar la página.</p><p></p><p></p><p></p><p></p><p></p>|
|FLUJO ALTERNATIVO C — Credenciales Incorrectas||
|Acción del actor|Curso del sistema|
|1C. El usuario ingresa un correo no registrado o una contraseña que no corresponde a su cuenta. |2C. El sistema rechaza el acceso y muestra el mensaje: **«Credenciales incorrectas. Verifique su correo y contraseña.»** No se indica si el error es en el correo o en la contraseña, por razones de seguridad. |
|FLUJO ALTERNATIVO C — Credenciales Incorrectas||
|Acción del actor|Curso del sistema|
|1D. El usuario ingresa credenciales válidas de una cuenta que ha sido desactivada por el administrador. |2D. El sistema no encuentra la cuenta entre los usuarios activos y muestra el mismo mensaje de credenciales incorrectas, sin revelar que la cuenta existe pero está desactivada. |
|EXCEPCIONES— Expiración de Sesión||
|El sistema monitorea continuamente el tiempo de inactividad del usuario. El panel de trabajo muestra el contador «Sesión: 05:00» en la esquina inferior izquierda contando regresivamente. ||
|Si el usuario no realiza ninguna acción durante 5 minutos, el sistema cierra la sesión automáticamente y redirige a la pantalla de login. ||
|La pantalla de login muestra una alerta amarilla: **«Su sesión expiró por inactividad. Por favor ingrese nuevamente.»** ||
|Cada vez que el usuario realiza una acción dentro del sistema, el contador se reinicia automáticamente a 05:00. ||

RF-03 — Gestionar Médicos 
|CASO DE USO — Gestionar Médicos  |  CU-03||
| - | :- |
|Actor|Médico Oftalmólogo · Sistema|
|Descripción|Esta funcionalidad le permite al Administrador del Centro Oftalmológico tener el control total sobre quiénes pueden ingresar al sistema como médicos de su establecimiento. Desde una sola pantalla puede consultar la lista completa de sus médicos, actualizar sus datos personales, enviarles una nueva contraseña si la olvidaron, y bloquear el acceso a quienes ya no trabajan en el centro — todo de forma inmediata y sin depender de ningún soporte técnico externo.|
|Precondiciones|<p>El administrador debe haber iniciado sesión con su correo y contraseña.</p><p>Su contraseña no debe ser de primer acceso. Si todavía tiene la clave que le asignaron al crear su cuenta, el sistema lo llevará obligatoriamente a cambiarla antes de permitirle cualquier otra acción.</p><p>La sesión debe estar activa. Si el administrador lleva más de 5 minutos sin realizar ninguna acción en la plataforma, el sistema cierra su sesión automáticamente por seguridad y lo devuelve a la pantalla de inicio de sesión.</p>|
|Postcondiciones|<p>Tras editar datos: la información actualizada del médico es visible de inmediato en la tabla para el administrador.</p><p>Tras resetear contraseña: el médico recibe su nueva clave temporal por correo y la etiqueta amarilla "Clave temporal" aparece en su fila hasta que él mismo la cambie la próxima vez que ingrese.</p><p>Tras desactivar: el médico ya no aparece en la lista y no puede ingresar al sistema, pero todo su historial queda intacto y el administrador puede reactivarlo en cualquier momento siguiendo un proceso similar.</p>|
|FLUJO NORMAL||
|Acción del actor|Curso del sistema|
|1\. El administrador, desde cualquier pantalla del sistema, hace clic en la opción "Médicos" del menú lateral izquierdo.|<p>2\. La pantalla se organiza en tres zonas bien diferenciadas:</p><p>Barra superior (franja oscura, negro azulado, ancho completo):</p><p>A la izquierda aparece el logotipo "RetinAI" en blanco dentro de un círculo azul eléctrico, seguido de una pequeña etiqueta ovalada en verde oscuro con el texto "Administrador" en blanco. A la derecha se muestra un círculo verde agua con las iniciales "AH", el nombre "Admin Hospital" en blanco y debajo el nombre del establecimiento "Hospital de la Solidaridad" en gris claro. Junto a esto, el botón "Salir" con un ícono de flecha apuntando hacia afuera a la izquierda del texto.</p><p>Menú lateral izquierdo (franja blanca, aproximadamente una quinta parte del ancho):</p><p>En la parte superior dice "GESTIÓN" en texto muy pequeño y gris oscuro a modo de etiqueta de sección. Debajo hay dos opciones de navegación: "Dashboard" con un ícono de cuadrícula pequeño a su izquierda, y junto a su texto un círculo rojo pequeño con el número "1" que indica notificaciones pendientes. Debajo está "Médicos" con un ícono de silueta de persona con un símbolo médico. Esta opción aparece resaltada con un fondo azul claro y el texto en azul oscuro, indicando que es la sección activa. En la parte inferior del menú lateral, pegado al borde inferior izquierdo, hay un pequeño indicador con un ícono de reloj y el texto "Sesión: 04:27" en gris, que cuenta regresivamente los minutos disponibles antes del cierre automático por inactividad.</p><p>Zona principal (fondo gris muy claro, resto del ancho):</p><p>En la esquina superior izquierda aparece el título "Médicos activos" en texto grande y negro en negrita, y debajo en gris más pequeño la descripción: "Gestione el acceso de los médicos de Hospital de la Solidaridad." En el extremo superior derecho de esta zona se encuentra el botón "Agregar Médico" de color azul eléctrico intenso, con texto blanco en negrita y un ícono de silueta de persona con un símbolo "+" a su izquierda.</p><p>Debajo del encabezado hay una tarjeta blanca de bordes redondeados y sombra suave que contiene la tabla de médicos. La tabla tiene encabezados en mayúsculas y color gris medio:</p><p></p><p>MÉDICO — muestra en dos líneas el nombre del médico en negro y negrita (ej. "Dr. Cypress Test") y debajo su correo en gris más pequeño.</p><p>CMP — número de colegio médico en gris medio.</p><p>ESPECIALIDAD — nombre de la especialidad en gris medio.</p><p>ÚLTIMO ACCESO — fecha y hora del último ingreso en formato "23 May 2026 02:00". Si el médico nunca ha ingresado aparece un guion largo (—) en gris.</p><p>ESTADO — puede mostrar una o dos etiquetas apiladas verticalmente:</p><p></p><p>Etiqueta "Activo" con fondo verde muy claro y texto verde oscuro: el médico tiene acceso normal.</p><p>Etiqueta "Clave temporal" con fondo naranja muy claro y texto naranja oscuro: aparece debajo de "Activo" cuando el médico aún no ha cambiado su contraseña de primer acceso.</p><p></p><p></p><p>ACCIÓN — tres elementos en línea horizontal: un ícono de lápiz (editar) en gris, un ícono de flechas circulares (resetear contraseña) en gris, y un botón rectangular con borde rojo fino y texto rojo "Desactivar".</p><p></p><p>Cada médico ocupa una fila separada del siguiente por una línea horizontal gris muy fina.</p>|
|FLUJO ALTERNATIVO — Editar los Datos de un Médico||
|Acción del actor|Curso del sistema|
|El administrador identifica en la tabla al médico cuyos datos necesita corregir o actualizar, y hace clic en el ícono de lápiz de su fila, ubicado en la columna ACCIÓN.|<p>El fondo de toda la pantalla se oscurece con una capa gris semitransparente. Sobre ese fondo aparece una ventana emergente centrada, de fondo blanco y bordes redondeados. En la parte superior izquierda de la ventana se lee el título "Editar datos del médico" en texto negro mediano y en negrita.</p><p>Debajo hay cuatro campos de texto apilados verticalmente, cada uno con su etiqueta en gris pequeño encima:</p><p></p><p>Nombre completo — campo con borde gris claro, ya cargado con el nombre actual del médico (ej. "Dr. Cypress Test").</p><p>Correo electrónico — campo pre-cargado con el correo actual.</p><p>Número CMP — campo pre-cargado con el número actual (ej. "CMP4557").</p><p>Especialidad — campo pre-cargado con la especialidad actual (ej. "Oftalmología").</p><p></p><p>En la parte inferior de la ventana hay dos botones uno al lado del otro: "Cancelar" a la izquierda, con fondo gris claro y texto oscuro, y "Guardar cambios" a la derecha, con fondo azul eléctrico y texto blanco en negrita.</p>|
|El administrador modifica los campos necesarios y hace clic en "Guardar cambios".|<p>La ventana emergente se cierra. La tabla de la pantalla principal se actualiza de inmediato mostrando los datos ya corregidos del médico. En la parte superior de la pantalla, superpuesto sobre la barra oscura superior, aparece un mensaje flotante con fondo verde claro y el texto: "✓ Los datos del médico han sido actualizados correctamente." Este mensaje aparece centrado en la barra superior y desaparece solo después de unos segundos.</p><p></p><p></p><p></p>|
|FLUJO ALTERNATIVO — Resetear la Contraseña de un Médico||
|Acción del actor|Curso del sistema|
|<p>El administrador localiza al médico en la tabla y hace clic en el ícono de flechas circulares de su fila, ubicado entre el ícono de lápiz y el botón "Desactivar" en la columna ACCIÓN.</p><p></p>|<p>El fondo de la pantalla se oscurece con una capa gris semitransparente. Aparece una ventana emergente centrada de fondo blanco y bordes redondeados. En el centro superior de la ventana hay un ícono de triángulo de advertencia en amarillo con un signo de exclamación en su interior. Debajo, en texto negro y negrita centrado, se lee: "¿Está seguro de que desea resetear la contraseña de este médico?" Y en texto gris más pequeño y centrado debajo: "Se generará una nueva clave temporal y se enviará automáticamente al correo del médico."</p><p>En la parte inferior de la ventana hay dos botones: "Cancelar" a la izquierda con fondo gris claro y texto oscuro, y "Sí, resetear" a la derecha con fondo azul eléctrico y texto blanco en negrita.</p>|
|El administrador hace clic en "Sí, resetear".|<p>La ventana de confirmación se cierra. El sistema genera automáticamente una contraseña temporal nueva y segura, y envía de inmediato un correo al médico. En la parte superior de la pantalla aparece un mensaje flotante verde centrado en la barra superior con el texto: "✓ La contraseña ha sido reseteada y enviada al correo del médico." Este mensaje desaparece solo después de unos segundos.</p><p>En la tabla, la etiqueta naranja "Clave temporal" vuelve a aparecer junto al nombre del médico si es que no estaba ya presente, confirmando visualmente al administrador que el proceso fue exitoso y que el médico tiene pendiente cambiar su contraseña en su próximo ingreso.</p>|
||<p>→ Lo que recibe el médico en su correo</p><p>El médico recibe en su bandeja de entrada un correo con el asunto "Reseteo de contraseña de RetinAI" enviado desde "RetinAI Admins".</p><p>El correo tiene un diseño estructurado en tres bloques verticales:</p><p>Bloque superior (encabezado azul eléctrico, fondo sólido): Muestra el logo "RetinAI" en texto blanco con la palabra "Retin" en blanco y "AI" en negrita, y debajo en texto blanco más pequeño: "Sistema de Análisis Oftalmológico".</p><p>Bloque central (fondo blanco): Saludo personalizado en negro y negrita: "Hola, Dr. [Nombre del médico]." Debajo, en texto gris: "Su administrador ha reseteado su contraseña de acceso a nuestra plataforma." Y luego: "Su nueva contraseña temporal de acceso es:" Inmediatamente debajo aparece una caja rectangular de fondo negro con la contraseña temporal escrita en letras blancas grandes con tipografía de máquina de escribir (monoespaciada), ej. hlkhkMThcwGB, que hace muy fácil leerla y copiarla. Debajo de la caja hay un botón azul eléctrico con texto blanco: "Iniciar Sesión Ahora". Más abajo, un aviso en texto rojo que dice "Importante:" seguido del texto en gris: "Por razones de seguridad, deberá cambiar esta contraseña temporal por una nueva en su próximo ingreso."</p><p>Bloque inferior (pie de correo, fondo blanco, texto gris muy pequeño): "© 2026 RetinAI. Todos los derechos reservados. Este es un mensaje automático, por favor no responda a este correo."</p>|
|FLUJO ALTERNATIVO — Desactivar el Acceso de un Médico||
|Acción del actor|Curso del sistema|
|El administrador localiza al médico en la tabla y hace clic en el botón "Desactivar" de su fila — botón rectangular con borde rojo fino y texto rojo, en el extremo derecho de la columna ACCIÓN.|El fondo de la pantalla se oscurece. Aparece una ventana de confirmación centrada, de fondo blanco y bordes redondeados, con el mismo diseño que la ventana de reseteo: ícono de triángulo amarillo con signo de exclamación en la parte superior, pregunta en negro y negrita, descripción en gris, y dos botones "Cancelar" (gris) y "Sí, desactivar" (rojo) en la parte inferior.|
|El administrador hace clic en "Sí, desactivar".|<p>La ventana se cierra. La fila del médico desaparece de inmediato de la tabla. Aparece el mensaje flotante verde en la barra superior con el texto de confirmación. A partir de ese momento, si el médico intenta ingresar con sus credenciales, el sistema le mostrará un mensaje indicándole que su cuenta no está activa y que debe contactar al administrador de su establecimiento.</p><p>Es importante destacar que desactivar a un médico no borra ningún dato ni ningún análisis que haya realizado previamente en el sistema. Todo su historial de trabajo queda guardado de forma permanente. El administrador puede reactivar su acceso en cualquier momento.</p>|
|EXCEPCIONES||
|<p>El administrador solo gestiona los médicos de su propio establecimiento. Los médicos de otros centros no aparecen en su pantalla.</p><p>No pueden existir dos médicos con el mismo correo ni con el mismo número CMP en todo el sistema.</p><p>La contraseña temporal generada en el reseteo llega directamente al correo del médico; el administrador no la ve en pantalla, a menos que el servicio de correos falle en ese momento.</p><p>Desactivar a un médico no elimina su historial; únicamente bloquea su acceso hasta que el administrador decida reactivarlo.</p><p>El sistema cierra la sesión del administrador automáticamente tras 5 minutos de inactividad, visible en el contador regresivo en la esquina inferior izquierda del menú lateral.</p>||
|Si el administrador hace clic en "Guardar cambios" con un campo obligatorio vacío o con un dato que ya pertenece a otro médico, la ventana permanece abierta. El campo con el problema se resalta con borde rojo y debajo aparece un texto de advertencia en rojo indicando exactamente cuál es el error, para que el administrador pueda corregirlo sin perder los demás datos ya ingresados.||

RF-04 — Gestión establecimiento
|CASO DE USO — Gestionar establecimiento  |  CU-04||
| - | :- |
|Actor|Super Administrador · Sistema|
|Descripción|Permite al Super Administrador consultar y modificar los datos de un establecimiento oftalmológico ya registrado en la plataforma RetinAI. Desde la lista de centros, accede al formulario de detalle, realiza los cambios necesarios y los confirma. El sistema valida la información, guarda los cambios y notifica automáticamente al titular del establecimiento mediante un correo electrónico.|
|Precondiciones|<p>El Super Administrador debe tener sesión activa en la plataforma con contraseña permanente (no temporal).</p><p>El establecimiento a editar debe estar registrado previamente en el sistema con estado «Activo».</p><p>El sistema debe estar operativo y con servicio de correo disponible.</p>|
|Postcondiciones|<p>Los datos actualizados del establecimiento son visibles de inmediato en la pantalla de detalles y en la tabla principal de establecimientos.</p><p>El titular del establecimiento recibe un correo electrónico informando que los datos de su centro han sido actualizados.</p><p>El Super Administrador visualiza una alerta verde con el mensaje: «Establecimiento actualizado correctamente».</p>|
|FLUJO NORMAL ||
|Acción del actor|Curso del sistema|
|1\. El Super Administrador inicia sesión y hace clic en «Establecimientos» en el menú lateral izquierdo bajo «SISTEMA GLOBAL».|2\. El sistema muestra la vista Establecimientos con la tabla de centros registrados. La tabla incluye las columnas: #, NOMBRE, DIRECCIÓN, MÉDICOS (contador azul con el número de médicos activos), ESTADO y ACCIÓN. Cada fila incluye el botón verde «Ver/Editar» en la columna ACCIÓN.|
|3\. El Super Administrador visualiza la lista de centros registrados y hace clic en el botón «Ver/Editar» del establecimiento que desea modificar.|4\. El sistema recupera los datos del establecimiento seleccionado — incluyendo su información, titular y médicos asociados — y carga la vista Detalles del Establecimiento.|
||5\. La pantalla se organiza en dos columnas. A la izquierda, la tarjeta Información del Establecimiento muestra los campos pre-cargados con los datos actuales del centro: Nombre del Centro, Dirección, Tipo (selector desplegable: Público / Privado) y RUC, más el botón azul «Guardar Cambios» al pie. A la derecha se presentan dos tarjetas: Titular / Administrador (con nombre, correo y badge verde «Admin» del responsable actual) y Médicos Oftalmólogos (con el listado de médicos del establecimiento, o el mensaje «No hay médicos registrados en este establecimiento» si está vacía). En la esquina superior derecha aparece el botón «← Volver».|
|6\. El Super Administrador modifica los campos necesarios (Nombre del Centro, Dirección, Tipo o RUC) y hace clic en el botón azul «Guardar Cambios».|7\. El sistema recibe los datos modificados y valida que el campo Nombre del Centro no esté vacío. Si el nombre está vacío, ejecuta el Flujo Alternativo A. Si los datos son válidos, continúa al paso 8.|
||8\. El sistema guarda los cambios actualizando el registro del establecimiento en la base de datos.|
||9\. El sistema envía automáticamente un correo electrónico de notificación al titular del establecimiento informándole que los datos de su centro han sido actualizados.|
||10\. El sistema redirige al Super Administrador de vuelta a la vista Detalles del Establecimiento, donde se muestra una alerta verde de éxito con el mensaje: «Establecimiento actualizado correctamente». Los campos del formulario reflejan de inmediato los nuevos datos guardados.|
|FLUJO ALTERNATIVO A — Nombre del centro vacío||
|Acción del actor|Curso del sistema|
|6A. El Super Administrador deja el campo Nombre del Centro vacío y hace clic en «Guardar Cambios».|7A. El sistema detecta que el campo obligatorio está vacío y no guarda ningún cambio. Redirige al Super Administrador de vuelta a la vista Detalles del Establecimiento mostrando una alerta roja de error indicando el problema. Todos los demás datos ingresados se conservan en el formulario.|
|8A. El Super Administrador corrige el campo señalado.|9A. El Super Administrador puede volver a hacer clic en «Guardar Cambios» para reintentar desde el paso 6 del flujo normal.|
|EXCEPCIONES||
|<p>Error al guardar: Si el sistema no puede completar la actualización por un problema técnico, muestra una alerta roja de error en la vista de detalles. Ningún dato queda modificado parcialmente. El Super Administrador puede reintentar la operación sin necesidad de volver a ingresar los datos.</p><p>Error al enviar el correo de notificación: Si el sistema no puede enviar el correo al titular, los cambios en los datos del establecimiento quedan guardados igualmente. El fallo se registra internamente para seguimiento, pero no interrumpe ni revierte la operación.</p><p>Sesión expirada durante la edición: Si la sesión del Super Administrador expira mientras completa el formulario, el sistema cierra la sesión automáticamente al intentar guardar y redirige a la pantalla de inicio de sesión mostrando el mensaje: «Su sesión expiró por inactividad. Por favor ingrese nuevamente.» Ningún cambio queda guardado.</p>||

RF-05 — Analizar Retinografía

|Elemento|Descripción corregida|
| :-: | :-: |
|Caso de uso|CU-05 — Analizar retinografía|
|Actor principal|Médico oftalmólogo|
|Descripción|Permite al médico identificar o registrar un paciente mediante su DNI, seleccionar el ojo analizado y la fecha de captura, organizar opcionalmente el análisis en una carpeta, cargar una retinografía JPG o PNG, validar que corresponda a contenido retinal y que tenga calidad evaluable, clasificarla mediante el servicio CNN y consultar sus probabilidades clínicas. Después del análisis, el médico puede registrar una valoración opcional, revisar el borrador del informe, editarlo, guardarlo y aprobarlo para generar el PDF clínico.|
|Precondiciones|El médico debe haber iniciado sesión con una cuenta activa. El servicio CNN debe estar configurado y disponible. La imagen debe ser JPG o PNG y no superar los 10 MB. El médico debe identificar al paciente, seleccionar el ojo analizado y cargar una imagen antes de ejecutar la validación.|
|Postcondiciones|El análisis queda registrado automáticamente con el paciente, ojo, fecha de captura, imagen, carpeta opcional, validación retinal, probabilidades y versión del modelo. La valoración médica queda registrada si el médico utiliza esa opción. Se genera un borrador de informe editable. Cuando el médico aprueba el informe, se genera un PDF, se conserva una copia y se intenta sincronizar con el almacenamiento institucional configurado.|

|Acción del actor|Curso del sistema|
| :-: | :-: |
|1\. El médico selecciona “Nuevo análisis” en el menú lateral, dentro del apartado “Análisis”.|2\. El sistema muestra la página “Nuevo análisis retinal” con el texto: “Identifique al paciente, valide la captura y complete el informe.” También muestra cuatro etapas: “1 Validar contenido y calidad”, “2 Clasificar con CNN”, “3 Revisar resultado” y “4 Editar y aprobar”.|
|3\. El médico ubica la sección “Paciente y captura”.|4\. El sistema muestra los campos “DNI del paciente”, “Ojo analizado” y “Fecha y hora de captura”. El ojo puede ser “Derecho (OD)” o “Izquierdo (OI)”. La fecha y hora aparecen inicialmente con el valor actual, pero pueden modificarse.|
|5\. El médico ingresa un DNI de ocho dígitos, selecciona el ojo y presiona “Buscar o registrar”.|6\. El sistema valida el DNI. Si encuentra al paciente, muestra “Paciente encontrado · Código [código]”. Si no existe, lo registra y muestra “Paciente registrado · Código [código]”.|
|7\. El médico revisa la sección opcional “Carpeta del análisis”. Puede seleccionar una carpeta existente o presionar “Nueva carpeta”.|8\. El sistema muestra las carpetas disponibles con el formato “[nombre] · [cantidad] análisis”. Si todavía no existen carpetas, muestra “No hay carpetas para este paciente.”|
|9\. Si necesita una carpeta nueva, el médico completa “Nombre de carpeta”, puede ingresar una “Descripción opcional” y presiona “Crear y seleccionar”. También puede presionar “Cancelar”.|10\. El sistema registra la carpeta, la asocia con el paciente y la deja seleccionada. La carpeta es opcional; el médico puede continuar sin seleccionar ninguna.|
|11\. El médico se dirige a “Retinografía” y hace clic en la zona “Seleccione o arrastre la retinografía”, o arrastra el archivo sobre ella.|12\. El sistema acepta archivos JPG o PNG de hasta 10 MB, muestra la vista previa, conserva el nombre original del archivo y habilita “Cambiar imagen”.|
|13\. Cuando el paciente, el ojo y la imagen están definidos, el médico presiona “Validar contenido y calidad”.|14\. El botón cambia temporalmente a “Validando con CNN…”. El sistema muestra “Ejecutando filtros CNN de contenido y calidad…”, con los estados “Contenido: Procesando” y “Calidad: En espera”.|
|15\. El médico espera el resultado de la validación.|16\. Si la imagen supera ambos filtros, el sistema muestra “Imagen aprobada por ambos filtros CNN.”, los valores “Retinografía · [porcentaje]%” y “Evaluable · [porcentaje]%”, además de la notificación “Contenido retinal y calidad aprobados.”|
|17\. El médico revisa la sección “2. Clasificar con CNN” y presiona “Analizar imagen con CNN”.|18\. El botón cambia temporalmente a “Analizando con CNN…”. El sistema envía la imagen y registra el DNI, ojo, fecha de captura y carpeta seleccionada, si corresponde.|
|19\. El médico espera la clasificación.|20\. El sistema registra automáticamente el análisis y muestra la sección “3. Resultado referencial”. No existe un botón adicional llamado “Guardar análisis”.|
|21\. El médico revisa el resultado.|22\. El sistema muestra “Contenido”, “Calidad”, “Modelo” y “Tiempo CNN”. También muestra el resultado principal y las probabilidades de “Retinopatía diabética”, “Glaucoma”, “Catarata” y “Normal”. La imagen aparece en la sección “Retinografía analizada”.|
|23\. Opcionalmente, el médico presiona “Coincido”, “Discrepo” o “Evaluar después” en la sección “Valoración opcional”.|24\. El sistema guarda la decisión y muestra “Valoración guardada. No altera la salida de la CNN.”|
|25\. Si selecciona “Discrepo”, el médico completa “Motivo” y, opcionalmente, “Comentario opcional”. Después vuelve a presionar “Discrepo”.|26\. Si el motivo está vacío, el sistema muestra “Escriba un motivo y vuelva a seleccionar ‘Discrepo’.” Cuando se completa, registra la discrepancia.|
|27\. El médico revisa la sección “4. Editar y aprobar”.|28\. El sistema genera automáticamente un borrador clínico, lo guarda y habilita el área de texto junto con “Guardar borrador” y “Aprobar y generar PDF”. Normalmente muestra “Borrador guardado en el servidor.”|
|29\. El médico modifica el texto del informe.|30\. El sistema muestra “Cambios pendientes de guardar.”|
|31\. El médico presiona “Guardar borrador”.|32\. El botón cambia temporalmente a “Guardando…” y, al finalizar, el sistema muestra “Borrador guardado en el servidor.”|
|33\. Cuando el contenido es definitivo, el médico presiona “Aprobar y generar PDF”.|34\. El botón cambia temporalmente a “Generando PDF…”. El sistema aprueba el informe, registra al médico aprobador y la fecha, genera el PDF y oculta los botones de edición.|
|35\. El médico revisa el resultado de la aprobación.|36\. Según la configuración, el sistema muestra uno de estos mensajes: “Informe aprobado y PDF sincronizado con la cuenta documental.”, “Informe aprobado y PDF local guardado. Falló la sincronización; el administrador puede reintentarla.” o “Informe aprobado y PDF local guardado. El establecimiento aún no conectó una cuenta documental.”|
|37\. El médico presiona “Descargar informe aprobado”.|38\. El sistema descarga el PDF aprobado. El documento contiene el código del paciente, ojo y fecha de captura, médico aprobador, fecha y versión del informe, salida original del modelo, probabilidad principal, versión del modelo y conclusión médica aprobada.|
|39\. Para comenzar otro procedimiento, el médico presiona “Nuevo análisis”.|40\. El sistema recarga la página y restablece el flujo desde “1 Validar contenido y calidad”.|

|FLUJO ALTERNATIVO — Imagen con resolución baja||
| :-: | :-: |
|Acción del actor|Curso del sistema|
|11A. El médico selecciona o arrastra una imagen JPG o PNG cuya resolución es inferior al valor recomendado.|12A. El sistema muestra la vista previa, conserva el nombre del archivo y presenta el aviso: “La resolución es baja; el filtro CNN de calidad decidirá si es evaluable.”|
|13A. El médico completa la identificación del paciente, selecciona el ojo y presiona “Validar contenido y calidad”.|14A. El sistema envía la imagen a los filtros CNN. La baja resolución no se aprueba automáticamente: el filtro de calidad determina si la retinografía es “Evaluable” o “No evaluable”.|
|15A. Si la imagen es aprobada, el médico presiona “Analizar imagen con CNN”. Si es rechazada, puede presionar “Cambiar imagen” y seleccionar otra retinografía.|16A. Si ambos filtros son aprobados, el sistema muestra “Imagen aprobada por ambos filtros CNN.” y habilita “Analizar imagen con CNN”. Si la imagen no es evaluable, muestra el motivo comunicado por el servicio y mantiene bloqueada la clasificación.|
|EXCEPCIONES||
|Formato no válido: Si el médico selecciona un archivo que no es JPG ni PNG, el sistema muestra “Seleccione una imagen JPG o PNG.” El archivo no se carga y “Validar contenido y calidad” permanece deshabilitado.||
|Archivo demasiado grande: Si la imagen supera los 10 MB, el sistema muestra “La imagen supera el máximo de 10 MB.” El archivo no se carga ni se envía al servicio CNN.||
|DNI con formato inválido: Si el valor ingresado no contiene exactamente ocho dígitos, el sistema muestra “El DNI debe contener 8 dígitos.” y no ejecuta la búsqueda del paciente.||
|Paciente sin identificar: Si el médico todavía no ha presionado “Buscar o registrar”, o modifica el DNI después de identificarlo, el sistema muestra “Confirme nuevamente el paciente.” y mantiene deshabilitado “Validar contenido y calidad”.||
|Ojo no seleccionado: Si no se selecciona “Derecho (OD)” o “Izquierdo (OI)”, el botón “Validar contenido y calidad” permanece deshabilitado. Si la solicitud llega al servidor sin este dato, se muestra “Seleccione el ojo de la retinografía.”||
|Servicio CNN v2 sin configurar: El sistema muestra “El servicio CNN v2 no está configurado. No se realizará una validación simulada.” No habilita la clasificación ni genera un resultado clínico ficticio.||
|Imagen ajena a retina: Si el filtro determina que el archivo no corresponde a una retinografía, el sistema muestra “No retinal · [porcentaje]%” y el motivo de rechazo comunicado por la CNN. El botón “Analizar imagen con CNN” permanece deshabilitado.||
|Retinografía no evaluable: Si la imagen es retinal pero no tiene calidad suficiente, el sistema muestra “No evaluable · [porcentaje]%” y el motivo de rechazo. La clasificación clínica no continúa y el médico puede presionar “Cambiar imagen”.||

RF-06 — Consultar historial

|CASO DE USO — Consultar historial | CU-06||
| :- | :- |
|Actor|Médico oftalmólogo · Sistema|
|Descripción|Permite al médico consultar los análisis asociados al código único del paciente, ordenados cronológicamente, incluyendo información necesaria para revisar controles anteriores.|
|Precondiciones|<p>El médico debe tener sesión activa.</p><p>Deben existir pacientes con al menos un análisis registrado asociado al médico en sesión.</p>|
|Postcondiciones|<p>El médico visualiza el historial completo del paciente con sus carpetas y análisis ordenados cronológicamente.</p><p>El médico puede descargar el reporte PDF de cualquier análisis desde el historial.</p>|
|FLUJO NORMAL||
|Acción del actor|Curso del sistema|
|1\. El médico selecciona "Historial de pacientes" desde el menú lateral bajo la sección "ANÁLISIS".|2\. El sistema muestra la pantalla "Historial de pacientes" con el subtítulo "Consulte los pacientes atendidos y sus resultados de retinografías." Se presenta una barra de búsqueda con la etiqueta "Buscar paciente (Filtro local)" y debajo la sección "Pacientes recientes" con las tarjetas de cada paciente registrado. Cada tarjeta muestra: código del paciente (ej. Paciente #PAC-28337), DNI, fecha del último análisis, y los contadores de Carpetas, Análisis y Alertas. Las alertas aparecen en rojo si existen anomalías detectadas. Al extremo derecho de cada tarjeta se muestra el botón "Ver detalle ▼".|
|` `3. El médico escribe un DNI o código en la barra "Buscar paciente (Filtro local)" para encontrar un paciente específico. |4\. El sistema filtra instantáneamente las tarjetas de pacientes que coincidan con el texto ingresado, sin recargar la página. |
|` `5. El médico presiona "Ver detalle ▼" en la tarjeta del paciente que desea consultar. |6\. El sistema expande la tarjeta mostrando debajo un campo de búsqueda "Buscar carpeta..." y el listado de carpetas del paciente, cada una con su nombre en negrita y el contador de análisis que contiene (ej. "OJO DERECHO — 1 análisis"). Si existen análisis no asignados a ninguna carpeta, aparece también la entrada "Análisis sin carpeta" con su contador. El botón cambia a "Ocultar ▲". |
|7\. El médico hace clic en el nombre de una carpeta (ej. "OJO DERECHO") para expandirla. |8\. El sistema despliega los análisis contenidos en esa carpeta ordenados del más reciente al más antiguo. Cada análisis muestra en una línea: un indicador de color (rojo para alerta), el resultado principal y porcentaje de confianza (ej. "Diabetes · 93.8%"), la fecha y hora del análisis (ej. "22 Jun 2026 23:58"), una etiqueta naranja "Alerta" si la anomalía supera el umbral, y el enlace "PDF" para descargar el reporte. |
|` `9. El médico presiona "PDF" en uno de los análisis del historial. |resultados referenciales de IA, valoración médica, imagen retinal|
|FLUJO ALTERNATIVO — No hay pacientes registrados||
|Acción del actor|Curso del sistema|
||Si el médico no tiene ningún paciente con análisis registrados, el sistema muestra la sección "Pacientes recientes" vacía, sin tarjetas. El médico puede iniciar un nuevo análisis desde el menú lateral. |
|FLUJO ALTERNATIVO — Búsqueda sin coincidencias ||
|Acción del actor|Curso del sistema|
|3A. El médico ingresa un DNI o código que no corresponde a ningún paciente registrado. |4A. El sistema no muestra ninguna tarjeta en la sección "Pacientes recientes". La barra de búsqueda permanece activa para que el médico corrija el valor ingresado. |
|FLUJO ALTERNATIVO — Carpeta sin análisis asignados ||
|Acción del actor|Curso del sistema|
|7A. El médico expande una carpeta que existe pero no tiene análisis registrados. |8A. El sistema no muestra ninguna fila de análisis dentro de esa carpeta. |
|EXCEPCIONES||
|Error al cargar el historial: Si el sistema no puede obtener los datos al presionar "Ver detalle", muestra: "Error al cargar el detalle." La tarjeta permanece sin expandir y el médico puede reintentar.||
|Sesión expirada durante la consulta: Si la sesión del médico expira mientras navega el historial, el sistema redirige al login mostrando: "Su sesión expiró por inactividad. Por favor ingrese nuevamente."||
|Error al generar PDF desde historial: Si el sistema no puede obtener los datos del análisis para generar el reporte, no se descarga ningún archivo. El médico puede reintentar desde la misma vista.||

RF-07 — Recuperar código

|CASO DE USO — Recuperar código | CU-07||
| :- | :- |
|Actor|Médico Oftalmólogo · Sistema|
|Descripción|Permite al médico recuperar el código único de historial de un paciente mediante el ingreso de su número de DNI, en caso de que dicho código haya sido extraviado o no se encuentre disponible. Esta funcionalidad facilita la trazabilidad de los análisis retinales registrados previamente y permite continuar con el seguimiento clínico del paciente dentro del sistema RetinAI.|
|Precondiciones|<p>El médico debe tener una cuenta activa en el sistema.</p><p>El médico debe haber iniciado sesión correctamente.</p><p>El paciente debe contar con un registro previo en el sistema.</p><p>El paciente debe tener un código único de historial generado previamente.</p><p>El DNI ingresado debe corresponder a un paciente registrado en la base de datos.</p>|
|FLUJO NORMAL||
|Acción del actor|Curso del sistema|
|1\. El médico accede al sistema RetinAI con sus credenciales.|2\. El sistema valida la sesión activa del médico y muestra el menú correspondiente.|
|3\. El médico ingresa al módulo Historial de Pacientes o a la opción Recuperar código de historial.|4\. El sistema muestra un campo de búsqueda para ingresar el DNI del paciente.|
|` `5. El médico ingresa el DNI del paciente y confirma la búsqueda.|6\. El sistema valida que el DNI tenga el formato correcto, es decir, 8 dígitos numéricos.|
|7\. El sistema consulta la base de datos para verificar si existe un paciente registrado con el DNI ingresado.|8\. Si el paciente existe, el sistema recupera el código único de historial asociado.|
|9\. El sistema muestra el mensaje: “El código de historial de este paciente es: [CÓDIGO]”.|10\. El médico visualiza y anota el código de historial recuperado.|
|11\. El médico utiliza el código recuperado para consultar el historial clínico del paciente cuando sea necesario.|12\. El sistema mantiene disponible la búsqueda para realizar una nueva consulta si el médico lo requiere.|
|FLUJO ALTERNATIVO — DNI con formato inválido||
|Acción del actor|Curso del sistema|
|5A. El médico ingresa un DNI incompleto, con más de 8 dígitos o con caracteres no numéricos.|6A. El sistema valida el formato del dato ingresado y detecta que no cumple con la estructura requerida.|
|7A. El sistema muestra el mensaje: “El DNI debe contener exactamente 8 dígitos numéricos”.|8A. El sistema no realiza la búsqueda en la base de datos.|
|9A. El médico corrige el DNI ingresado.|10A. El sistema permite ejecutar nuevamente la búsqueda.|
|EXCEPCIONES||
|**Sesión expirada durante la búsqueda**|El sistema redirige al médico a la pantalla de inicio de sesión y muestra el mensaje: “Su sesión expiró por inactividad. Por favor ingrese nuevamente”.|
|**Error de conexión con la base de datos**|El sistema muestra el mensaje: “No se pudo realizar la búsqueda en este momento. Intente nuevamente”.|
|**Error interno del servidor**|El sistema muestra un mensaje general de error y no modifica ningún registro.|
|<p>**Acceso no autorizado**</p><p></p>|Si un usuario sin rol médico intenta acceder a la funcionalidad, el sistema bloquea el acceso y redirige al panel correspondiente o al inicio de sesión.|

RF-08 — Solicitar Registro de establecimiento
|CASO DE USO — Solicitar registro de establecimiento | CU-08||
| - | :- |
|Actor|Dueño de centro oftalmológico|
|Descripción|Permite al titular solicitar públicamente el registro de un centro oftalmológico. El formulario solicita los datos del establecimiento y del titular, verifica el correo mediante un código de seis dígitos, permite registrar opcionalmente la ubicación y exige adjuntar una o dos evidencias. La solicitud queda pendiente hasta que el Super Administrador revise el expediente y seleccione “Aprobar establecimiento” o “Rechazar”.|
|Precondiciones|El formulario público debe estar disponible. El titular debe disponer de un correo válido para recibir el código de verificación. El RUC no debe estar registrado ni tener otra solicitud pendiente o aprobada. Debe adjuntarse al menos una evidencia JPG, PNG o PDF de hasta 200 KB. Para la revisión, el Super Administrador debe tener una sesión activa.|
|Postcondiciones|La solicitud queda registrada con estado “Pendiente”. Si se aprueba, se crea el establecimiento y se vincula con una cuenta de Administrador existente o con una nueva cuenta activa. Si la cuenta es nueva, se genera una contraseña temporal. Si se rechaza, la solicitud cambia a “Rechazado” y no se crea el establecimiento ni la cuenta.|

|Flujo normal||
| :-: | :- |
|Acción del actor|Curso del sistema|
|1\. El titular ingresa a la página pública de RetinAI y presiona “Registrar centro oftalmológico” o “Solicitar registro del centro”.|2\. El sistema abre la página “Solicita el registro de tu centro” y muestra el texto: “Completa los datos del centro y del titular. Después podrás ubicarlo en el mapa y adjuntar sus evidencias.”|
|3\. El titular completa “Datos del Centro”.|4\. El sistema presenta “Nombre del centro”, “Dirección”, “Tipo de establecimiento” con las opciones “Público” y “Privado”, y “RUC del establecimiento”. El RUC debe contener exactamente 11 dígitos.|
|5\. El titular completa “Datos del Titular / Dueño”.|6\. El sistema presenta “DNI del titular”, “Nombres”, “Apellidos” y “Número telefónico”. El DNI debe contener ocho dígitos.|
|7\. El titular ingresa su correo en “Correo y Verificación” y presiona “Enviar código”.|8\. El sistema valida el correo, genera un código de seis dígitos y lo envía mediante el servicio de correo.|
|9\. El titular espera la confirmación del envío.|10\. El sistema muestra “Código enviado a [correo].”, habilita “Código de verificación”, presenta “Expira en 10:00” y activa posteriormente “Reenviar código”.|
|11\. El titular ingresa el código recibido.|12\. El sistema conserva el código para validarlo cuando se envíe el formulario. El código debe coincidir con el correo verificado y utilizarse antes de que transcurran diez minutos.|
|13\. Opcionalmente, el titular utiliza “Ubicación del centro”. Puede presionar “Buscar dirección”, “Usar mi ubicación” o marcar directamente un punto en el mapa.|14\. Si encuentra la dirección, el sistema muestra “Dirección localizada. Ajusta el pin sobre la entrada del establecimiento si hace falta.” Si utiliza la ubicación del dispositivo, muestra “Ubicación del dispositivo marcada. Verifica que coincida con el centro.”|
|15\. El titular ingresa a “Evidencias del Establecimiento” y hace clic o arrastra archivos sobre “Arrastra aquí o haz clic para seleccionar”.|16\. El sistema admite como mínimo un archivo y como máximo dos archivos JPG, PNG o PDF, con un tamaño máximo de 200 KB cada uno. Muestra la vista previa, el nombre, el formato, el tamaño aproximado y la opción “✕” para quitarlo.|
|17\. Después de completar el formulario, el titular presiona “Enviar solicitud”.|18\. El sistema valida campos obligatorios, RUC, DNI, teléfono, correo, código de verificación y evidencias. También verifica que el RUC no pertenezca a otro establecimiento ni tenga una solicitud en proceso.|
|19\. El titular espera la confirmación del registro.|20\. El sistema guarda la solicitud con estado “Pendiente”, elimina el código de verificación utilizado y presenta “¡Solicitud enviada!” junto con el mensaje “Su solicitud ha sido enviada correctamente. El administrador revisará su información y le notificará el resultado.” También muestra “Volver al inicio”.|
|21\. El Super Administrador inicia sesión y selecciona “Solicitudes Registro” en el menú lateral.|22\. El sistema abre “Solicitudes de registro” con el subtítulo “Revisión de solicitudes recibidas.”|
|23\. El Super Administrador utiliza “Buscar por titular”, “Todos los estados” o “Todos los orígenes” para localizar la solicitud.|24\. El sistema filtra la tabla por titular, estado u origen. La tabla presenta “Centro”, “Titular”, “Contacto”, “Origen”, “Fecha”, “Estado” y el botón “Detalle”.|
|25\. El Super Administrador presiona “Detalle”.|26\. El sistema abre el expediente con “Datos del establecimiento”, “Titular”, “Ubicación” y “Evidencias del establecimiento”. También muestra el estado actual de la solicitud.|
|27\. El Super Administrador revisa cada evidencia. Puede seleccionar un archivo y presionar “Abrir en una pestaña”. Si existen coordenadas, puede presionar “Abrir ubicación en mapa externo”.|28\. El sistema presenta las imágenes o documentos PDF, la ubicación registrada y toda la información enviada por el titular.|
|29\. Si la información es correcta, el Super Administrador presiona “Aprobar establecimiento”.|30\. El sistema solicita confirmación mediante “¿Aprobar esta solicitud?”|
|31\. El Super Administrador confirma la aprobación.|32\. El sistema verifica que la solicitud continúe pendiente y consulta si ya existe una cuenta de Administrador con el correo del titular.|
|33\. El Super Administrador espera el resultado.|34\. Si el correo no tiene una cuenta de Administrador, el sistema crea una cuenta activa con contraseña temporal, crea el establecimiento, vincula ambos registros y cambia la solicitud a “Aprobado”.|
|35\. El Super Administrador regresa al listado.|36\. El sistema muestra: “Solicitud aprobada. El centro «[nombre]» ha sido registrado y se enviaron las credenciales al titular.”|
|37\. El titular recibe los correos correspondientes.|38\. El sistema envía una notificación de aprobación y, cuando se creó una cuenta nueva, un segundo correo con la contraseña temporal. Al iniciar sesión por primera vez, el Administrador deberá establecer una contraseña definitiva.|

|FLUJO ALTERNATIVO — Ubicación opcional||
| :-: | :-: |
|Acción del actor|Curso del sistema|
|13A. El titular decide no utilizar “Buscar dirección”, “Usar mi ubicación” ni marcar un punto en el mapa.|14A. El sistema permite continuar únicamente con la dirección escrita. La solicitud se registra sin coordenadas. En el detalle, el Super Administrador verá “La solicitud no incluye coordenadas confirmadas.”|
|FLUJO ALTERNATIVO — Reenviar código||
|9B. El titular no recibe el código o espera hasta que aparezca “Reenviar código”.|10B. El sistema permite solicitar otro código. El nuevo envío reemplaza al código anterior y reinicia su vigencia.|
|FLUJO ALTERNATIVO — Cuenta de Administrador existente||
|31C. El Super Administrador aprueba una solicitud cuyo correo ya pertenece a una cuenta de Administrador.|32C. El sistema no crea una cuenta ni una contraseña nueva. Crea el establecimiento, lo vincula con el Administrador existente, cambia la solicitud a “Aprobado” y envía únicamente la notificación de aprobación.|
|FLUJO ALTERNATIVO — Rechazar solicitud||
|29D. El Super Administrador determina que la información o las evidencias no son suficientes y presiona “Rechazar”.|30D. El sistema solicita confirmación mediante “¿Rechazar esta solicitud?”|
|31D. El Super Administrador confirma el rechazo.|32D. El sistema cambia el estado a “Rechazado”, no crea el establecimiento ni una cuenta y muestra “La solicitud ha sido rechazada.” Actualmente el sistema no envía automáticamente un correo de rechazo al titular.|
|FLUJO ALTERNATIVO — Segunda evidencia||
|15E. El titular adjunta una segunda evidencia del establecimiento.|16E. El sistema muestra ambos archivos en la lista de evidencias. El segundo archivo es opcional, pero debe cumplir el mismo formato y límite de 200 KB.|

|EXCEPCIONES||
| :-: | :-: |
|Campos incompletos: Si falta información obligatoria, el sistema resalta los campos y muestra “Por favor, complete todos los campos requeridos antes de enviar.”||
|Correo inválido al solicitar el código: El sistema muestra “Ingrese un correo válido antes de enviar el código.” y no realiza el envío.||
|Fallo de conexión al enviar el código: El sistema muestra “Error de conexión al enviar el código.”||
|Código no solicitado: Si el titular intenta enviar el formulario sin haber solicitado el código, el sistema muestra “Debe enviar y verificar el código antes de continuar.” En la validación del servidor puede mostrar “Debe solicitar un código de verificación primero.”||
|Código incompleto: Si no contiene seis dígitos, el sistema muestra “Ingrese el código de 6 dígitos recibido en su correo.”||
|Código expirado: Si transcurren más de diez minutos, el indicador cambia a “Expirado” y el servidor muestra “El código de verificación ha expirado. Solicite uno nuevo.”||
|Código incorrecto: El sistema muestra “El código de verificación es incorrecto.”||
|Correo diferente al verificado: El sistema muestra “El correo electrónico no coincide con el verificado.”||
|RUC vacío o inválido: El sistema muestra “El RUC es obligatorio.” o “El RUC debe tener exactamente 11 dígitos.”||
|DNI vacío o inválido: El sistema muestra “El DNI es obligatorio.” o “El DNI debe tener 8 dígitos.”||
|Teléfono inválido: El sistema muestra “Ingrese un número válido.”||
|Sin evidencias: El sistema muestra “Debe adjuntar al menos 1 evidencia del establecimiento.”||
|Más de dos evidencias: El sistema muestra “Máximo 2 archivos permitidos.”||
|Formato de evidencia no permitido: El sistema muestra “Solo se permiten archivos JPG, PNG o PDF.”||
|Evidencia demasiado grande: El sistema muestra “[nombre del archivo] supera los 200 KB permitidos.” y no agrega el archivo.||
|Error al leer una evidencia: El sistema muestra “No se pudo leer el archivo. Inténtalo de nuevo.”||
|RUC ya registrado: El sistema muestra “Ya existe un centro registrado con este RUC.”||
|Solicitud duplicada: Si existe una solicitud pendiente o aprobada con el mismo RUC, el sistema muestra “Ya existe una solicitud en proceso con este RUC.”||
|Error al guardar la solicitud: El sistema muestra “Ocurrió un error al procesar su solicitud. Error: [detalle].” La solicitud no queda confirmada.||
|Solicitud ya procesada: Si el Super Administrador intenta aprobar una solicitud que ya no está pendiente, el sistema muestra “La solicitud no existe o ya fue procesada.”||
|Error al aprobar: El sistema muestra “Error al aprobar la solicitud. [detalle].”||
|Error al rechazar: El sistema muestra “Error al rechazar la solicitud.”||
|Sesión expirada del Super Administrador: El sistema redirige al inicio de sesión. La solicitud mantiene su estado anterior.||
|Fallo al enviar las credenciales: El establecimiento y la cuenta ya pueden haber sido creados. Actualmente la pantalla no muestra la contraseña temporal ni un mensaje específico de fallo de correo; por lo tanto, no debe conservarse en la narrativa anterior la afirmación de que la contraseña aparece para entrega manual.||


RF-09 — Generar borrador de informe

|CASO DE USO — Generar borrador y aprobar informe| CU-09||
| :- | :- |
|**Campo**|**Descripción**|
|**Actor**|Médico oftalmólogo.|
|**Sistema externo**|Servicio de lenguaje configurado para la generación del borrador.|
|**Descripción**|Permite elaborar un borrador de informe a partir del resultado referencial de una retinografía y los controles anteriores pertinentes. El médico revisa y modifica el contenido, lo aprueba bajo su responsabilidad y obtiene el informe final en PDF. El texto generado por el servicio externo no constituye una decisión clínica autónoma.|
|**Precondiciones**|El médico tiene una sesión activa y acceso al análisis. El análisis cuenta con un resultado clínico referencial apto para elaborar un informe. El servicio de lenguaje está habilitado y dispone de la configuración necesaria.|
|**Postcondiciones**|El informe aprobado queda asociado al análisis, al médico que lo aprobó y a la fecha de aprobación. Se genera el PDF final y se inicia su conservación conforme a CU-12. Si el médico solo guarda el texto sin aprobarlo, el informe permanece en estado «Borrador».|

|FLUJO NORMAL||
| :- | :- |
|**Acción del actor**|**Curso del sistema**|
|**1.** El médico completa el análisis de la retinografía y revisa el resultado referencial.|**2.** RetinAI identifica el análisis y comprueba que pertenece al médico, que contiene un resultado apto para informe y que conserva la versión del modelo utilizado.|
|**3.** El médico continúa a la sección «Editar y aprobar».|**4.** El sistema reúne los datos pertinentes del análisis y, cuando existen, los controles anteriores del mismo paciente y ojo que el médico puede consultar. Solicita al servicio de lenguaje un borrador de carácter referencial.|
|**5.** El médico espera la generación del texto.|**6.** RetinAI recibe el borrador, lo registra con estado «Borrador» y lo muestra en un campo editable. Habilita las opciones «Guardar borrador» y «Aprobar y generar PDF».|
|**7.** El médico lee el contenido y corrige, completa o elimina las afirmaciones que considere necesarias según su valoración profesional.|**8.** El sistema conserva el texto editado en pantalla e indica que existen cambios pendientes de guardar cuando corresponde. No convierte el borrador en un informe aprobado por el solo hecho de haberlo generado.|
|**9.** El médico selecciona «Guardar borrador» si desea conservar el trabajo sin emitir todavía el documento final.|**10.** RetinAI verifica que el texto no esté vacío y que respete la longitud permitida. Guarda los cambios y mantiene el estado «Borrador». El médico puede continuar revisándolo.|
|**11.** Cuando concluye la revisión, el médico selecciona «Aprobar y generar PDF».|**12.** El sistema vuelve a comprobar que el análisis sea apto, que exista un borrador editable y que el texto final sea válido. Registra al médico aprobador y la fecha de aprobación, cambia el estado a «Aprobado» y genera el PDF con la advertencia de uso referencial.|
|**13.** El médico consulta el mensaje de aprobación y, si lo requiere, selecciona «Descargar informe aprobado».|**14.** RetinAI presenta la opción de descarga y muestra el estado de conservación o sincronización del PDF. La gestión de ese estado continúa en CU-12.|

|FLUJO ALTERNATIVO A — Ya existe un borrador||
| :- | :- |
|**Acción del actor**|**Curso del sistema**|
|3A. El médico vuelve a abrir un análisis para el que ya había generado un borrador.|4A. RetinAI recupera el informe existente y muestra su texto editado. Si continúa en estado «Borrador», permite seguir modificándolo y aprobarlo, sin sustituir automáticamente las correcciones del médico por un texto nuevo.|
|FLUJO ALTERNATIVO B — Servicio de lenguaje no disponible||
|**Acción del actor**|**Curso del sistema**|
|3B. El médico accede a la sección de informe.|4B. Si el servicio externo no está configurado o falla la generación, RetinAI informa que no pudo crear el borrador. No presenta un texto ficticio como si procediera del servicio y ofrece reintentar la generación cuando esté disponible. El análisis registrado permanece disponible.|
|FLUJO ALTERNATIVO C — Texto inválido||
|**Acción del actor**|**Curso del sistema**|
|9C. El médico intenta guardar o aprobar un texto vacío o superior al límite admitido.|10C. RetinAI rechaza la operación e informa que el texto debe contener entre 1 y 12 000 caracteres. El informe conserva su estado anterior.|

|EXCEPCIONES||
| :- | :- |
|**Situación**|**Respuesta del sistema**|
|Análisis inexistente, ajeno al médico o no apto para informe.|Rechaza la generación o aprobación y comunica que el análisis no puede utilizarse para ese informe.|
|Intento de aprobar sin un borrador editable o de aprobar de nuevo uno ya aprobado.|Rechaza la operación y conserva el estado del informe existente.|
|Sesión no válida o sin rol médico.|Impide la operación y solicita un acceso autorizado.|
|Error al generar el PDF o al registrar la aprobación.|Comunica el error; no presenta la operación como completada si la aprobación no se registró. Los fallos de conservación o sincronización del PDF se tratan en CU-12.|

RF-10 — Validar imagen retinal

|CASO DE USO — Validar imagen retinal | CU-10||
| :- | :- |
|**Campo**|**Descripción**|
|**Actor**|Médico oftalmólogo.|
|**Componente participante**|Servicio de inteligencia artificial.|
|**Descripción**|Establece la validación previa a la presentación de resultados clínicos referenciales. La versión v2 operativa en producción identifica si la imagen corresponde a una retinografía. El requisito exige también determinar si la captura es evaluable. Cuando alguna condición falla, RetinAI debe informar el motivo y evitar que una clasificación clínica se presente como válida.|
|**Precondiciones**|El médico tiene una sesión autorizada. Ha seleccionado una imagen admitida por formato y tamaño e ingresado los datos requeridos del paciente y del ojo examinado.|
|**Postcondiciones**|Si la imagen cumple las condiciones de validación, el análisis puede presentar un resultado referencial mediante CU-05. Si es rechazada, se informa el motivo y no se presenta una clasificación clínica válida ni se habilita la aprobación de un informe basado en esa imagen.|

|FLUJO NORMAL||
| :- | :- |
|**Acción del actor**|**Curso del sistema**|
|**1.** El médico ingresa al módulo «Nuevo análisis retinal».|**2.** RetinAI muestra el formulario de carga y los datos necesarios para asociar la imagen al paciente y al ojo examinado.|
|**3.** El médico selecciona una imagen JPG o PNG, consigna el DNI del paciente y selecciona el ojo correspondiente.|**4.** El sistema verifica el formato y tamaño del archivo y la presencia de los datos obligatorios. Muestra la imagen seleccionada para que el médico pueda revisarla antes de confirmar.|
|**5.** El médico confirma el análisis de la imagen.|**6.** RetinAI envía la imagen al servicio de IA y solicita la validación de contenido retinal y evaluabilidad conforme al contrato de la versión activa.|
|**7.** El médico espera la respuesta del servicio.|**8.** El sistema recibe e interpreta los indicadores de validación. Comprueba que ambos estados estén expresamente informados y que la respuesta sea coherente con el contrato requerido.|
|**9.** La imagen es identificada como retinografía y evaluable.|**10.** RetinAI permite presentar las categorías, probabilidades y alerta del análisis como información referencial. Identifica la versión del modelo utilizada y continúa el flujo de CU-05.|
|**11.** El médico revisa el resultado y la imagen original.|**12.** El sistema mantiene visible la advertencia de que la salida de IA requiere revisión profesional y no reemplaza la decisión clínica.|

|FLUJO ALTERNATIVO A — La imagen no corresponde a una retinografía||
| :- | :- |
|**Acción del actor**|**Curso del sistema**|
|5A. El médico confirma una imagen que no muestra una retinografía.|6A. El servicio indica que la condición de contenido retinal no se cumple. RetinAI muestra el rechazo y su motivo, oculta las probabilidades clínicas como resultado válido y solicita seleccionar otra imagen. No habilita la elaboración de un informe clínico basado en esa captura.|
|FLUJO ALTERNATIVO B — Retinografía no evaluable||
|**Acción del actor**|**Curso del sistema**|
|5B. El médico confirma una retinografía cuya calidad no permite evaluarla conforme a la regla definida para el modelo.|6B. El sistema comunica que la captura no es evaluable y muestra el motivo recibido. Solicita una nueva imagen sin presentar una clasificación clínica como válida. Una advertencia de baja calidad no sustituye el rechazo cuando la validación determina que la imagen no es evaluable.|
|FLUJO ALTERNATIVO C — Archivo no admitido||
|**Acción del actor**|**Curso del sistema**|
|3C. El médico selecciona un archivo que no es JPG o PNG o que supera los 10 MB.|4C. RetinAI informa la condición incumplida y no envía el archivo a inferencia. El médico puede seleccionar otro archivo.|

|EXCEPCIONES||
| :- | :- |
|**Situación**|**Respuesta del sistema**|
|Respuesta sin indicadores obligatorios de contenido retinal o evaluabilidad.|No interpreta la ausencia de datos como validación satisfactoria; informa que no se pudo completar la validación requerida.|
|Imagen rechazada sin motivo informado por el servicio.|Trata la respuesta como inválida e impide presentar una clasificación clínica válida.|
|Servicio de IA inaccesible o error de procesamiento.|Informa que no se completó el análisis y permite intentar nuevamente; no presenta probabilidades ficticias ni un resultado clínico válido.|
|Sesión expirada o acceso sin rol médico.|Impide la operación y solicita iniciar sesión con una cuenta autorizada.|

RF-11 — Comparar controles del paciente

|CASO DE USO — Comparar controles del mismo ojo | CU-11||
| :- | :- |
|**Campo**|**Descripción**|
|**Actor**|Médico oftalmólogo.|
|**Descripción**|Permite revisar conjuntamente dos controles anteriores de un mismo paciente y del mismo ojo. Presenta las fechas, imágenes, resultados referenciales, probabilidades y versiones del modelo. Si las versiones son diferentes, advierte que sus probabilidades pueden no ser directamente equivalentes. La comparación apoya la revisión del médico y no constituye por sí misma una conclusión clínica automática.|
|**Precondiciones**|El médico tiene una sesión autorizada y dispone de al menos dos análisis accesibles del mismo paciente y del mismo ojo, con resultados referenciales registrados.|
|**Postcondiciones**|La comparación queda visible para consulta. Los controles originales y sus resultados no se modifican.|


|FLUJO NORMAL||
| :- | :- |
|**Acción del actor**|**Curso del sistema**|
|**1.** El médico ingresa al historial de pacientes.|**2.** RetinAI muestra los pacientes y controles que puede consultar de acuerdo con su acceso.|
|**3.** El médico localiza al paciente y revisa la lista de controles anteriores.|**4.** El sistema muestra los análisis disponibles con los datos necesarios para reconocer la fecha y el ojo examinado.|
|**5.** El médico marca un primer control.|**6.** RetinAI registra la selección y solicita un segundo control del mismo paciente y ojo.|
|**7.** El médico marca el segundo control.|**8.** El sistema comprueba que haya exactamente dos selecciones y que ambas correspondan al mismo paciente y al mismo ojo. Habilita «Comparar controles».|
|**9.** El médico presiona «Comparar controles».|**10.** RetinAI recupera los dos análisis autorizados y los presenta uno junto al otro con sus fechas, imágenes, resultados, probabilidades y versiones del modelo.|
|**11.** El médico examina las diferencias y semejanzas entre controles.|**12.** Si se utilizaron versiones distintas del modelo, el sistema muestra una advertencia sobre la comparabilidad de las probabilidades. Mantiene los resultados originales sin recalcularlos.|

|FLUJO ALTERNATIVO A — Paciente u ojo diferentes||
| :- | :- |
|**Acción del actor**|**Curso del sistema**|
|7A. El médico selecciona controles de pacientes diferentes o de ojos distintos.|8A. RetinAI informa que debe escoger controles del mismo paciente y ojo. No habilita la comparación hasta que corrija la selección.|
|FLUJO ALTERNATIVO B — Versiones del modelo diferentes||
|**Acción del actor**|**Curso del sistema**|
|9B. El médico compara controles producidos por versiones distintas de la CNN.|10B. El sistema presenta ambos resultados originales e indica: «Las versiones de la CNN son diferentes; las probabilidades no son directamente equivalentes». No transforma ni equipara automáticamente los valores.|


|Excepciones||
| :- | :- |
|**Situación**|**Respuesta del sistema**|
|Solo se seleccionó un control o alguno ya no está disponible.|No genera una comparación incompleta e informa que deben seleccionarse dos controles válidos.|
|Uno de los controles no pertenece al ámbito autorizado del médico.|Rechaza la consulta y no muestra los datos del análisis restringido.|
|Error al recuperar los controles.|Informa que no pudo realizar la comparación y permite reintentar la consulta sin alterar los registros.|
|Sesión expirada.|Impide consultar los controles hasta que el médico vuelva a autenticarse.|

RF-12 — Sincronizar informes aprobados

|CASO DE USO — Conservar y sincronizar informe aprobado | CU-12||
| :- | :- |
|**Campo**|**Descripción**|
|**Actores**|Médico oftalmólogo, que aprueba el informe e inicia el flujo; Administrador del establecimiento, que consulta los estados documentales y puede reintentar una sincronización fallida.|
|**Sistemas externos opcionales**|Google Drive u OneDrive autorizado para el establecimiento.|
|**Descripción**|RetinAI conserva el PDF de un informe aprobado y registra el estado de almacenamiento. Cuando el establecimiento cuenta con una integración remota activa, intenta sincronizar el documento con el proveedor configurado. La falta de una cuenta remota no debe presentarse como una sincronización completada; una falla remota debe quedar identificada y permitir reintento administrativo.|
|**Precondiciones**|Existe un análisis con un informe aprobado y un PDF generado. Para enviar el documento a un proveedor remoto, el establecimiento cuenta con una integración activa y autorizada. El administrador debe tener acceso al establecimiento para consultar o reintentar sus envíos.|
|**Postcondiciones**|El informe aprobado queda asociado a un estado documental consultable: conservado localmente, sincronizado con el proveedor o con intento fallido. Los intentos y fallos quedan registrados para su seguimiento.|


|FLUJO NORMAL — Aprobación y conservación||
| :- | :- |
|**Acción del actor**|**Curso del sistema**|
|**1.** El médico revisa el borrador y selecciona «Aprobar y generar PDF» en CU-09.|**2.** RetinAI genera el PDF y registra el informe como aprobado, asociado al análisis y al médico.|
|**3.** El médico espera el resultado de la operación.|**4.** El sistema inicia el registro de almacenamiento y guarda una copia local del PDF aprobado. Asocia el archivo al informe y registra su integridad y estado.|
|**5.** El médico consulta el mensaje mostrado.|**6.** Si no existe un proveedor remoto activo, RetinAI informa que el informe fue aprobado y conservado localmente y que el establecimiento aún no conectó una cuenta documental.|
|**7.** Si el establecimiento tiene una integración remota autorizada, el médico continúa normalmente con su trabajo.|**8.** RetinAI obtiene la configuración del proveedor activo, envía el PDF y registra el resultado del intento sin requerir que el médico vuelva a aprobar el informe.|
|**9.** El médico consulta el estado indicado tras la aprobación.|**10.** Si el proveedor confirma el envío, el sistema muestra que el PDF fue sincronizado y registra el estado «Completada». La copia local permanece asociada al informe.|

|SUBFLUJO — Consulta y reintento por el Administrador||
| :- | :- |
|**Acción del actor**|**Curso del sistema**|
|**1.** El administrador ingresa a «Administrar almacenamiento» del establecimiento que tiene a su cargo.|**2.** RetinAI muestra la lista de informes y sincronizaciones con destino, estado, número de intentos y fecha de actualización.|
|**3.** El administrador identifica un envío cuyo estado no es «Completada» y selecciona «Reintentar».|**4.** El sistema verifica que administre ese establecimiento, que la sincronización exista y que el proveedor correspondiente siga autorizado.|
|**5.** El administrador espera el resultado del reintento.|**6.** RetinAI vuelve a preparar el PDF a partir del informe aprobado e intenta recuperar la copia local o enviarlo al proveedor configurado, según el destino registrado. Actualiza el estado y los intentos.|
|**7.** El administrador consulta el mensaje final.|**8.** El sistema informa si la copia local fue recuperada, si el envío remoto se completó o si persiste una falla que requiere atención.|

|FLUJO ALTERNATIVO A — Proveedor remoto no configurado||
| :- | :- |
|**Acción del actor**|**Curso del sistema**|
|7A. No existe una integración remota activa al aprobar el informe.|8A. RetinAI mantiene el documento conservado localmente e informa que no se realizó un envío remoto. No etiqueta el estado como «Completada» respecto de una cuenta externa.|
|FLUJO ALTERNATIVO B — Falla el envío remoto||
|**Acción del actor**|**Curso del sistema**|
|7B. El proveedor remoto no responde, rechaza la autorización o devuelve un error.|8B. RetinAI registra el intento como «Fallida», conserva la copia local previamente guardada e informa que el administrador puede reintentar la sincronización. El informe permanece aprobado.|

|EXCEPCIONES||
| :- | :- |
|**Situación**|**Respuesta del sistema**|
|Falla el guardado local del PDF.|Registra el error de almacenamiento y no afirma que exista una copia local conservada. El informe aprobado y el problema documental deben quedar diferenciados.|
|El administrador intenta reintentar una sincronización de otro establecimiento.|Rechaza la operación sin mostrar ni modificar documentos ajenos.|
|La autorización remota ya no está activa o corresponde a otro proveedor.|No realiza el envío; conserva el estado de falla y comunica la causa para su revisión administrativa.|
|El informe fuente no puede recuperarse.|Interrumpe el reintento y comunica el error sin crear un documento vacío.|
|Sesión no válida del administrador.|Impide consultar o reintentar sincronizaciones.|

RF-13 — Registrar valoración médica

|CASO DE USO — Registrar valoración del resultado de IA | CU-13||
| :- | :- |
|**Campo**|**Descripción**|
|**Actor**|Médico oftalmólogo.|
|**Descripción**|Permite al médico expresar su evaluación del resultado referencial de IA mediante las opciones «Coincido», «Discrepo» o «Evaluar después». Cuando discrepa, debe indicar el motivo. La valoración se conserva asociada al análisis y puede actualizarse por el médico autorizado. Las estadísticas de coincidencia y discrepancia consideran solo valoraciones efectivas.|
|**Precondiciones**|El médico tiene una sesión autorizada y acceso a un análisis propio con resultado referencial registrado.|
|**Postcondiciones**|La opción seleccionada queda vinculada al análisis y al médico. Si la opción es «Coincido» o «Discrepo», el resultado cuenta como efectivamente valorado para las estadísticas; «Evaluar después» queda pendiente de evaluación efectiva. La valoración no altera automáticamente la salida de la CNN.|

|FLUJO NORMAL||
| :- | :- |
|**Acción del actor**|**Curso del sistema**|
|**1.** El médico finaliza la revisión inicial del resultado referencial.|**2.** RetinAI presenta la imagen y las probabilidades junto con el bloque «Valoración opcional» y las opciones «Coincido», «Discrepo» y «Evaluar después».|
|**3.** El médico selecciona «Coincido» cuando considera que el resultado es concordante con su revisión.|**4.** El sistema registra la opción y la asocia al análisis y al médico autenticado. Muestra la confirmación de guardado.|
|**5.** Si necesita revisar nuevamente su evaluación, el médico consulta el análisis y selecciona otra opción permitida.|**6.** RetinAI actualiza la valoración vinculada al mismo análisis, conservando una sola valoración vigente para esa relación.|
|**7.** El médico continúa con las demás funciones clínicas que correspondan.|**8.** Las estadísticas de evaluación contabilizan como valorados los resultados cuya opción vigente sea «Coincido» o «Discrepo»; presentan «Evaluar después» entre los no evaluados efectivamente.|

|FLUJO ALTERNATIVO A — Discrepancia||
| :- | :- |
|**Acción del actor**|**Curso del sistema**|
|3A. El médico selecciona «Discrepo».|4A. RetinAI habilita un campo obligatorio para el motivo y un campo opcional de comentario.|
|5A. El médico consigna el motivo de la discrepancia y, si lo considera útil, añade un comentario.|6A. El sistema verifica que exista un motivo, guarda la valoración como «Discrepo» y confirma el registro. El resultado se contabiliza entre las valoraciones efectivas con discrepancia.|
|FLUJO ALTERNATIVO B — Evaluar después||
|**Acción del actor**|**Curso del sistema**|
|3B. El médico selecciona «Evaluar después».|4B. RetinAI registra la decisión sin exigir un motivo de discrepancia. El análisis permanece pendiente de valoración efectiva y no incrementa las coincidencias ni las discrepancias.|
|5B. Posteriormente el médico vuelve al análisis y selecciona «Coincido» o «Discrepo».|6B. El sistema actualiza la valoración y la considera efectiva desde que se registra una de esas opciones, aplicando la validación de motivo cuando corresponde.|


|EXCEPCIONES||
| :- | :- |
|**Situación**|**Respuesta del sistema**|
|Se selecciona «Discrepo» sin indicar el motivo.|Rechaza el guardado y solicita completar el motivo. No registra una discrepancia incompleta.|
|Se envía una opción distinta de las tres permitidas.|Rechaza la valoración y no modifica el registro existente.|
|El análisis no pertenece al médico autenticado.|Impide consultar o modificar esa valoración.|
|Falla el registro en la base de datos.|Informa que la valoración no pudo guardarse; no muestra una confirmación de éxito.|
|La sesión deja de ser válida.|Impide la operación y solicita volver a autenticarse.|

1. ## <a name="_heading=h.h8sz2eogzdph"></a>[ Modelo Lógico](#_heading=h.e5v25xbxublq)
   1. ### <a name="_heading=h.9tb1rcf3n8wl"></a>Diagrama de Actividades con objetos
RF-01 — Crear Cuenta médica

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.007.png)

RF-02 — Iniciar sesión

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.008.jpeg)


RF-03 — Gestionar Médicos

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.009.png)


RF-04 — Gestionar establecimientos

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.010.png)

RF-05 — Analizar retinografía

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.011.png)

RF-06 — Consultar historial del paciente

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.012.png)

RF-07 — Recuperar código

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.013.png)

RF-08 — Solicitar Registro

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.014.jpeg)

RF-09 — Generar, revisar y aprobar informe

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.015.png)

RF-10 — Validar contenido y calidad retinal

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.016.png)

RF-11 — Comparar controles del paciente

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.017.png)

RF-12 — Conservar y sincronizar informes aprobados

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.018.png)

RF-13 — Registrar valoración médica del resultado de IA

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.019.png)

1. ### <a name="_heading=h.sqc42yupfv0u"></a>Diagrama de Secuencia
RF-01 — Crear Cuenta médica

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.020.png)

RF-02 — Iniciar sesión

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.021.png)







RF-03 — Gestionar Médicos

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.022.png)












RF-04 — Gestionar establecimientos

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.023.png)















RF-05 — Cargar, Procesar y Presentar el Análisis de Imagen Retinal

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.024.png)



RF-06 — Consultar historial 

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.025.png)



RF-07 — Recuperar código de historial

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.026.png)















RF-08 — Solicitar Registro centro oftalmológico

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.027.png)

RF-09 — Generar, revisar y aprobar informe

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.028.png)

RF-10 — Validar contenido y calidad retinal

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.029.png)

RF-11 — Comparar controles del paciente

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.030.png)

RF-12 — Conservar y sincronizar informes aprobados

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.031.png)

RF-13 — Registrar valoración médica del resultado de IA

![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.032.png)

### <a name="_heading=h.8nrou8khdtve"></a>
1. ### <a name="_heading=h.62jk56mcib6l"></a>Diagrama de Clases
![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.033.png)
1. ### <a name="_heading=h.oy39emepm24x"></a>Diagrama E/R Logico
![](Aspose.Words.f429f943-cc0c-4cf8-8cd3-ac397c8c8a2d.034.png)
# <a name="_heading=h.x4s6xokvujs"></a>LIMITACIONES Y BRECHAS CONOCIDAS
- La versión v2 está operativa en producción para identificar retinografías. Se incorporarán al expediente su contrato, configuración y pruebas, en particular las relativas a evaluabilidad y rechazo de imágenes.
- RF-01 a RF-08 cuentan con flujos codificados; RF-09 depende de un servicio externo; RF-11 y RF-13 tienen funciones codificadas; RF-12 conserva informes localmente y condiciona el envío remoto a una integración autorizada. La aprobación de cada RF requiere evidencia de prueba vinculada a esta entrega.
- La expiración de cinco minutos y el cambio obligatorio de contraseña temporal son requisitos vigentes. Debe comprobarse su aplicación a todas las operaciones protegidas.
- La meta de cinco segundos, la disponibilidad del 95 %, la compatibilidad, la usabilidad y la escalabilidad requieren mediciones y ambientes de prueba identificados.
- Producción contiene datos reales de pacientes. Los conjuntos destinados a pruebas y demostraciones serán sintéticos o desidentificados; los controles efectivos de tratamiento y custodia requieren evidencia.
# <a name="_heading=h.d3j6l422dw9o"></a>[CONCLUSIONES](#_heading=h.bx11iuyh1om6)
- El SRS define un catálogo de trece requisitos funcionales, ocho no funcionales y una correspondencia entre necesidades, características y casos de uso. Esta especificación delimita el comportamiento requerido, sin sustituir las pruebas de cumplimiento.
- La arquitectura de producción documentada combina la aplicación web en Azure App Service con servicios de datos e IA en Amazon EC2. La versión v2 está operativa en producción para identificar retinografías. La evaluabilidad, el desempeño y la operación de los controles transversales deben respaldarse con evidencia identificable.
- Los roles Médico, Administrador del establecimiento y Super Admin delimitan la operación clínica y administrativa. RetinAI proporciona resultados referenciales; la decisión clínica final corresponde al médico. El tratamiento de datos reales requiere controles y una revisión de cumplimiento específica.
# <a name="_heading=h.xcl3sylx82ax"></a>[RECOMENDACIONES](#_heading=h.eskegdshvc2b)
- Vincular pruebas funcionales, de integración, regresión y usabilidad a RF-01 a RF-13 y RNF-01 a RNF-08, utilizando conjuntos sintéticos o desidentificados en las pruebas y documentando ambiente, fecha y resultado.
- Formalizar con los responsables institucionales el tratamiento de datos reales, las autorizaciones, la custodia y los controles de acceso, y evaluar el cumplimiento de la normativa aplicable mediante evidencia específica.
- Registrar el artefacto, contrato y pruebas de la versión v2 productiva para identificación retinal, evaluabilidad y categorías clínicas. Cualquier categoría adicional requerirá una nueva especificación y evaluación.
# <a name="_heading=h.mrmvdjfsjooh"></a>[BIBLIOGRAFÍA](https://docs.google.com/document/d/1zHR0kPoZTLT12ZsHHwG8r4f41sht-Q2u/edit#heading=h.kryu0frtph3)
Goodfellow, I., Bengio, Y., & Courville, A. (2016). *Deep learning*. MIT Press.

LeCun, Y., Bengio, Y., & Hinton, G. (2015). Deep learning. *Nature*, *521*(7553), 436–444.[ ](https://doi.org/10.1038/nature14539)<https://doi.org/10.1038/nature14539>

Szeged, C., Liu, W., Jia, Y., Sermanet, P., Reed, S., Anguelov, D., Erhan, D., Vanhoucke, V., & Rabinovich, A. (2015). Going deeper with convolutions. *Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR)*, 1–9.[ ](https://doi.org/10.1109/CVPR.2015.7298594)<https://doi.org/10.1109/CVPR.2015.7298594>

He, K., Zhang, X., Ren, S., & Sun, J. (2016). Deep residual learning for image recognition. *Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR)*, 770–778.[ ](https://doi.org/10.1109/CVPR.2016.90)<https://doi.org/10.1109/CVPR.2016.90>

Ting, D. S. W., Cheung, C. Y., Lim, G., Tan, G. S. W., Quang, N. D., Gan, A., Hamzah, H., Garcia-Franco, R., San Yeo, I. Y., Lee, S. Y., Wong, E. Y. M., Sabanayagam, C., Baskaran, M., Ibrahim, F., Tan, N. C., Finkelstein, E. A., Cheng, C. Y., Al-Qurashi, M., Ke, M., … Wong, T. Y. (2017). Development and validation of a deep learning system for diabetic retinopathy and related eye diseases using retinal images from multiethnic populations with diabetes. *JAMA*, *318*(22), 2211–2223.[ ](https://doi.org/10.1001/jama.2017.18152)<https://doi.org/10.1001/jama.2017.18152>

Organización Mundial de la Salud. (2019). *World report on vision*. OMS.[ ](https://www.who.int/publications/i/item/9789241516570)<https://www.who.int/publications/i/item/9789241516570>

Instituto de Evaluación de Tecnologías en Salud e Investigación. (2019). *Guía de práctica clínica para el diagnóstico y tratamiento de la retinopatía diabética y el edema macular diabético*. EsSalud.

Pressman, R. S., & Maxim, B. R. (2021). *Ingeniería del software: Un enfoque práctico* (9.a ed.). McGraw-Hill Education.

Sommerville, I. (2016). *Ingeniería de software* (10.a ed.). Pearson Educación.

Congreso de la República del Perú. (2011). *Ley N° 29733: Ley de Protección de Datos Personales*. Diario Oficial El Peruano.

Congreso de la República del Perú. (1997). *Ley N° 26842: Ley General de Salud*. Diario Oficial El Peruano.
# <a name="_heading=h.f9avrijax3s4"></a>[WEBGRAFÍA](https://docs.google.com/document/d/1zHR0kPoZTLT12ZsHHwG8r4f41sht-Q2u/edit#heading=h.btfcvirgv80k)
TensorFlow. (2024). *TensorFlow Lite guide: Deploy machine learning models on mobile and IoT devices*. Google.[ ](https://www.tensorflow.org/lite/guide)<https://www.tensorflow.org/lite/guide>

Google. (2024). *Google Colaboratory: FAQ*.[ ](https://research.google.com/colaboratory/faq.html)<https://research.google.com/colaboratory/faq.html>

Railway. (2024). *Railway documentation: Deploy and scale apps instantly*.[ ](https://docs.railway.app)<https://docs.railway.app>

Ocular Disease Intelligent Recognition (ODIR-5K). (2019). *ODIR-2019: Ocular disease intelligent recognition dataset*. Kaggle.[ ](https://www.kaggle.com/datasets/andrewmvd/ocular-disease-recognition-odir5k)<https://www.kaggle.com/datasets/andrewmvd/ocular-disease-recognition-odir5k>

World Health Organization. (2023). *Blindness and vision impairment*.[ ](https://www.who.int/news-room/fact-sheets/detail/blindness-and-visual-impairment)<https://www.who.int/news-room/fact-sheets/detail/blindness-and-visual-impairment>

Ministerio de Salud del Perú. (2023). *Normas legales y resoluciones ministeriales en salud digital*.[ ](https://www.gob.pe/minsa)<https://www.gob.pe/minsa>

DIGEMID. (2024). *Registro de dispositivos médicos en el Perú*. Ministerio de Salud.[ ](https://www.digemid.minsa.gob.pe)<https://www.digemid.minsa.gob.pe>

Render. (2024). *Render documentation: Cloud application hosting*.[ ](https://render.com/docs)<https://render.com/docs>

React. (2024). *React: The library for web and native user interfaces*. Meta Open Source.[ ](https://react.dev)<https://react.dev>

FastAPI. (2024). *FastAPI documentation: Modern, fast web framework for building APIs with Python*.[ ](https://fastapi.tiangolo.com)<https://fastapi.tiangolo.com>

# <a name="_heading=h.2rtz24mxzzhd"></a>[BIBLIOGRAFÍA](#_heading=h.kryu0frtph3)
Goodfellow, I., Bengio, Y., & Courville, A. (2016). *Deep learning*. MIT Press.

LeCun, Y., Bengio, Y., & Hinton, G. (2015). Deep learning. *Nature*, *521*(7553), 436–444.[ ](https://doi.org/10.1038/nature14539)<https://doi.org/10.1038/nature14539>

Szeged, C., Liu, W., Jia, Y., Sermanet, P., Reed, S., Anguelov, D., Erhan, D., Vanhoucke, V., & Rabinovich, A. (2015). Going deeper with convolutions. *Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR)*, 1–9.[ ](https://doi.org/10.1109/CVPR.2015.7298594)<https://doi.org/10.1109/CVPR.2015.7298594>

He, K., Zhang, X., Ren, S., & Sun, J. (2016). Deep residual learning for image recognition. *Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR)*, 770–778.[ ](https://doi.org/10.1109/CVPR.2016.90)<https://doi.org/10.1109/CVPR.2016.90>

Ting, D. S. W., Cheung, C. Y., Lim, G., Tan, G. S. W., Quang, N. D., Gan, A., Hamzah, H., Garcia-Franco, R., San Yeo, I. Y., Lee, S. Y., Wong, E. Y. M., Sabanayagam, C., Baskaran, M., Ibrahim, F., Tan, N. C., Finkelstein, E. A., Cheng, C. Y., Al-Qurashi, M., Ke, M., … Wong, T. Y. (2017). Development and validation of a deep learning system for diabetic retinopathy and related eye diseases using retinal images from multiethnic populations with diabetes. *JAMA*, *318*(22), 2211–2223.[ ](https://doi.org/10.1001/jama.2017.18152)<https://doi.org/10.1001/jama.2017.18152>

Organización Mundial de la Salud. (2019). *World report on vision*. OMS.[ ](https://www.who.int/publications/i/item/9789241516570)<https://www.who.int/publications/i/item/9789241516570>

Instituto de Evaluación de Tecnologías en Salud e Investigación. (2019). *Guía de práctica clínica para el diagnóstico y tratamiento de la retinopatía diabética y el edema macular diabético*. EsSalud.

Pressman, R. S., & Maxim, B. R. (2021). *Ingeniería del software: Un enfoque práctico* (9.a ed.). McGraw-Hill Education.

Sommerville, I. (2016). *Ingeniería de software* (10.a ed.). Pearson Educación.

Congreso de la República del Perú. (2011). *Ley N° 29733: Ley de Protección de Datos Personales*. Diario Oficial El Peruano.

Congreso de la República del Perú. (1997). *Ley N° 26842: Ley General de Salud*. Diario Oficial El Peruano.
# <a name="_heading=h.usqumakp4j32"></a>[WEBGRAFÍA](#_heading=h.btfcvirgv80k)
TensorFlow. (2024). *TensorFlow Lite guide: Deploy machine learning models on mobile and IoT devices*. Google.[ ](https://www.tensorflow.org/lite/guide)<https://www.tensorflow.org/lite/guide>

Google. (2024). *Google Colaboratory: FAQ*.[ ](https://research.google.com/colaboratory/faq.html)<https://research.google.com/colaboratory/faq.html>

[ACTUALIZAR REFERENCIA: documentación oficial de Azure App Service y Amazon EC2 utilizada en el proyecto].

Ocular Disease Intelligent Recognition (ODIR-5K). (2019). *ODIR-2019: Ocular disease intelligent recognition dataset*. Kaggle.[ ](https://www.kaggle.com/datasets/andrewmvd/ocular-disease-recognition-odir5k)<https://www.kaggle.com/datasets/andrewmvd/ocular-disease-recognition-odir5k>

World Health Organization. (2023). *Blindness and vision impairment*.[ ](https://www.who.int/news-room/fact-sheets/detail/blindness-and-visual-impairment)<https://www.who.int/news-room/fact-sheets/detail/blindness-and-visual-impairment>

Ministerio de Salud del Perú. (2023). *Normas legales y resoluciones ministeriales en salud digital*.[ ](https://www.gob.pe/minsa)<https://www.gob.pe/minsa>

DIGEMID. (2024). *Registro de dispositivos médicos en el Perú*. Ministerio de Salud.[ ](https://www.digemid.minsa.gob.pe)<https://www.digemid.minsa.gob.pe>

Render. (2024). *Render documentation: Cloud application hosting*.[ ](https://render.com/docs)<https://render.com/docs>

React. (2024). *React: The library for web and native user interfaces*. Meta Open Source.[ ](https://react.dev)<https://react.dev>

FastAPI. (2024). *FastAPI documentation: Modern, fast web framework for building APIs with Python*.[ ](https://fastapi.tiangolo.com)<https://fastapi.tiangolo.com>


