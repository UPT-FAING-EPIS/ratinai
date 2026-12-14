![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.001.png)		**RetinAI**

![C:\Users\EPIS\Documents\upt.png](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.002.png)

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
|1\.0|MPV|ELV|ARV|10/10/2020|Versión Original|
|2\.0|SFA|GGM|GGM|10/05/2026|Versión 2.0|
|3\.0|GGM / SFA|GGM|GGM|03/10/2026|Actualización arquitectónica a Azure/EC2, 13 RF e integraciones de IA|
|3\.1|GGM / SFA|GGM|GGM|12/11/2026|Concordancia arquitectónica con los trece RF, ocho RNF y ambientes de despliegue; actualización de componentes, datos y escenarios de calidad; registro de limitaciones y evidencias pendientes.|









<a name="_heading=h.5qa29qi83n9l"></a>***Sistema web mediante para el diagnóstico de anomalías oculares en el servicio de oftalmología de Tacna, 2026***

**Documento de Arquitectura de Software**

**Versión {3.0}**



|CONTROL DE VERSIONES||||||
| :-: | :- | :- | :- | :- | :- |
|Versión|Hecha por|Revisada por|Aprobada por|Fecha|Motivo|
|1\.0|MPV|ELV|ARV|10/10/2020|Versión Original|
|2\.0|SFA|GGM|GGM|24/04/2026|Versión 2.0|
|3\.0|GGM / SFA|GGM|GGM|03/10/2026|Actualización arquitectónica a Azure/EC2, 13 RF e integraciones de IA|
|3\.1|GGM / SFA|GGM|GGM|12/11/2026|Concordancia arquitectónica con los trece RF, ocho RNF y ambientes de despliegue; actualización de componentes, datos y escenarios de calidad; registro de limitaciones y evidencias pendientes.|

**INDICE GENERAL**

[4](#_heading=h.45sntfx4szl7)1.	Introducción									

[4](#_heading=h.1nsghoay6k0f)[](#_heading=h.45sntfx4szl7)1.1	Propósito									

[4](#_heading=h.cimzmojxc642)[](#_heading=h.1nsghoay6k0f)1.2	Alcance									

[4](#_heading=h.915e2amhbjmq)[](#_heading=h.cimzmojxc642)1.3	Definición, siglas y abreviaturas						

[4](#_heading=h.4h6z8ktaiiga)[](#_heading=h.915e2amhbjmq)1.4	Referencias									

[5](#_heading=h.qvbcqoqggvm0)[](#_heading=h.4h6z8ktaiiga)1.5	Visión General								

[5](#_heading=h.59vzsgib43j8)[](#_heading=h.qvbcqoqggvm0)2.	Representación Arquitectónica							

[5](#_heading=h.1dsq6vzn3lm)[](#_heading=h.59vzsgib43j8)2.1	Escenarios									

[6](#_heading=h.kzcmjsrqz7na)[](#_heading=h.1dsq6vzn3lm)2.2	Vista Lógica									

[6](#_heading=h.oc0vzrrlcy0)[](#_heading=h.kzcmjsrqz7na)2.3	Vista del Proceso								

[6](#_heading=h.1ati4oaiq33l)[](#_heading=h.oc0vzrrlcy0)2.4	Vista del desarrollo								

[6](#_heading=h.dooxd6na0uq9)[](#_heading=h.1ati4oaiq33l)2.5	Vista Física									

[7](#_heading=h.akkmi7h9243z)[](#_heading=h.dooxd6na0uq9)3.	Objetivos y limitaciones arquitectónicas						

[7](#_heading=h.gbesb6kjmy0a)[](#_heading=h.akkmi7h9243z)3.1	Disponibilidad								

[7](#_heading=h.oisws6xofyjd)[](#_heading=h.gbesb6kjmy0a)3.2	Seguridad									

[7](#_heading=h.gyviastftjxo)[](#_heading=h.oisws6xofyjd)3.3	Adaptabilidad								

[7](#_heading=h.fp03dn1uauk9)[](#_heading=h.gyviastftjxo)3.4	Rendimiento								

[8](#_heading=h.g7p3tkg65bho)[](#_heading=h.fp03dn1uauk9)4.	Análisis de Requerimientos							

[7](#_heading=h.gbesb6kjmy0a)[](#_heading=h.g7p3tkg65bho)4.1	Requerimientos funcionales							

[7](#_heading=h.oisws6xofyjd)[](#_heading=h.gbesb6kjmy0a)4.2	Requerimientos no funcionales						

[9](#_heading=h.un6qdsgm063x)[](#_heading=h.oisws6xofyjd)5.	Vistas de Caso de Uso								

[17](#_heading=h.eg12arx49epr)[](#_heading=h.un6qdsgm063x)6.	Vista Lógica									

[17](#_heading=h.srterrx6fzks)[](#_heading=h.eg12arx49epr)6.1	Diagrama Contextual							

[18](#_heading=h.pqkzynmb1nu8)[](#_heading=h.srterrx6fzks)7.	Vista de Procesos									

[18](#_heading=h.qe2wid7test2)[](#_heading=h.pqkzynmb1nu8)7.1	Diagrama de Proceso Actual							

[18](#_heading=h.vtw3cnglnlg)[](#_heading=h.qe2wid7test2)7.2	Diagrama de Proceso Propuesto						

[19](#_heading=h.d879me4mwb95)[](#_heading=h.vtw3cnglnlg)8.	Vista de Despliegue								

[19](#_heading=h.j2wly0c6g0hd)[](#_heading=h.d879me4mwb95)8.1	Diagrama de Contenedor							

[20](#_heading=h.hqqdo5wot6pf)[](#_heading=h.j2wly0c6g0hd)9.	Vista de Implementación								

[20](#_heading=h.46ue392q309p)[](#_heading=h.hqqdo5wot6pf)9.1	Diagrama de Componentes							

[22](#_heading=h.586nk1u8olbf)[](#_heading=h.46ue392q309p)10.	Vista de Datos								

[22](#_heading=h.92d12fgtowcr)[](#_heading=h.586nk1u8olbf)10.1	Diagrama Entidad Relación						

[24](#_heading=h.hl4ute79umqk)[](#_heading=h.92d12fgtowcr)11.	Calidad									

[](#_heading=h.hl4ute79umqk)11.1	Escenario de Seguridad							25

11.2	Escenario de Usabilidad							26

11.3	Escenario de Adaptabilidad						27

11.4	Escenario de Disponibilidad						28

11.5	Otro Escenario								28





1\.	Introducción[](#_heading=h.45sntfx4szl7)

[](#_heading=h.45sntfx4szl7)1.1	Propósito

El presente Documento de Arquitectura de Software (SAD) describe la arquitectura vigente de RetinAI, una plataforma web de apoyo a la evaluación de retinografías. La solución integra una aplicación PHP, servicios de datos e inteligencia artificial y servicios externos, manteniendo la valoración y decisión clínica final bajo responsabilidad del médico.

El propósito principal es proporcionar una visión arquitectónica completa del sistema, describiendo las decisiones de diseño significativas, las vistas de la arquitectura y los atributos de calidad que guían la construcción de la solución.[](#_heading=h.1nsghoay6k0f)

[](#_heading=h.1nsghoay6k0f)1.2	Alcance

RetinAI es una plataforma web de apoyo a la evaluación de retinografías. Las funciones clínicas y administrativas requieren autenticación y autorización por rol; la solicitud de registro de un establecimiento constituye un flujo de entrada separado. La arquitectura comprende los trece requisitos funcionales del SRS y los siguientes componentes:

- Autenticación y acceso: inicio de sesión, administración de roles, contraseñas temporales y control de inactividad.
- Administración institucional: solicitudes de registro, establecimientos, administradores responsables y cuentas médicas.
- Validación y análisis retinal: identificación del contenido retinal mediante la versión v2 operativa en producción, comprobación requerida de evaluabilidad, carga de imágenes y resultados referenciales por categoría.
- Pacientes e historial: identificación mediante un código único con formato PAC- y cinco dígitos, recuperación por DNI y consulta cronológica de análisis.
- Comparación: revisión de controles del mismo paciente y ojo, conservando la versión del modelo de cada resultado.
- Informes: preparación de borrador mediante un servicio externo configurado, edición y aprobación médica, y generación del PDF final.
- Valoración médica: registro de concordancia, discrepancia o evaluación posterior del resultado.
- Almacenamiento documental: conservación local del PDF aprobado y sincronización remota cuando exista una integración institucional autorizada.

RetinAI apoya el análisis de retinografías y la revisión de sus resultados por médicos. Esta versión no contempla agenda de citas, pagos, administración clínica integral, integración con equipos de captura, historias clínicas electrónicas ni telemedicina.



1\.3	Definición, siglas y abreviaturas

A continuación se detallan las principales siglas y términos utilizados en este documento:

- CNN: Convolutional Neural Network (Red Neuronal Convolucional). Modelo de inteligencia artificial utilizado para el análisis de imágenes retinianas.
- TF Lite: TensorFlow Lite. Versión optimizada del framework TensorFlow para inferencia en CPU sin necesidad de GPU dedicada.
- SRS: Software Requirements Specification (Especificación de Requerimientos de Software). Documento de referencia que define los requerimientos funcionales y no funcionales del sistema.
- SAD: Software Architecture Document (Documento de Arquitectura de Software). El presente documento.
- CMP: Colegio Médico del Perú. Número de identificación único del médico, utilizado como identificador en el sistema.
- UUID: Universally Unique Identifier. Identificador único global utilizado para el historial de pacientes.
- MVC: Model-View-Controller. Patrón de diseño arquitectónico utilizado en el backend PHP del sistema.
- API: Application Programming Interface. Interfaz de comunicación entre el backend PHP y el servicio de inferencia FastAPI/Uvicorn.
- Dataset de entrenamiento:. La documentación de una versión anterior no se asume como válida para la versión actual.
- PDF: Portable Document Format. Formato de reporte generado por el sistema tras cada análisis retinal.
- SUS: System Usability Scale. Escala estándar para medición de usabilidad, con puntuación objetivo ≥ 70 puntos.
- SMTP: Simple Mail Transfer Protocol. Protocolo utilizado para el envío de contraseñas temporales por correo electrónico.
- Super Admin: Super Administrador del sistema, rol de mayor jerarquía encargado de registrar establecimientos.
- Admin: Administrador del Establecimiento, rol intermedio encargado de gestionar el acceso de los médicos de su institución.
- Código de paciente: identificador interno único con prefijo PAC- y cinco dígitos, asignado al registrar al paciente. El DNI se utiliza para su localización conforme a los permisos.
- PDF clínico: documento final producido después de que el médico revisa y aprueba el informe. Contiene la advertencia de uso referencial.
- Versión del modelo: identificador asociado a cada análisis para conservar la trazabilidad de los resultados y advertir cuando se comparan versiones diferentes.
- Versión v2: versión del servicio de IA operativa en producción para identificar si la imagen corresponde a una retinografía.
- Dataset de entrenamiento: conjunto de imágenes y etiquetas utilizado para entrenar una versión determinada del modelo. Su identificación y métricas deben vincularse a esa versión y a su protocolo de evaluación.[](#_heading=h.915e2amhbjmq)

[](#_heading=h.915e2amhbjmq)

1\.4	Referencias	

Los siguientes documentos fueron consultados o sirven de base para la elaboración de este SAD:

- SRS RetinAI v1.0 — Especificación de Requerimientos de Software. CAPICODEX, 2026.
- Pressman, R. S., & Maxim, B. R. (2021). Ingeniería del software: Un enfoque práctico (9.a ed.). McGraw-Hill Education.
- Sommerville, I. (2016). Ingeniería de software (10.a ed.). Pearson Educación.
- TensorFlow. (2024). TensorFlow Lite guide. Google. https://www.tensorflow.org/lite/guide
- FastAPI Documentation. https://fastapi.tiangolo.com
- [ACTUALIZAR REFERENCIA: Azure App Service / Amazon EC2, según bibliografía exigida por el curso]
- Ley N° 29733 — Ley de Protección de Datos Personales. Congreso de la República del Perú (2011).
- Ley N° 26842 — Ley General de Salud. Congreso de la República del Perú (1997).
- FD03 — Especificación de Requerimientos de Software de RetinAI, versión 4.1, 2026.
- Documentación técnica de los servicios utilizados en el despliegue de producción: Azure App Service y Amazon EC2. Las referencias bibliográficas específicas se incorporarán con sus enlaces y fechas de consulta en la versión final.[](#_heading=h.4h6z8ktaiiga)

[](#_heading=h.4h6z8ktaiiga)1.5	Visión General

Este documento se organiza en once secciones principales. La Sección 1 introduce el propósito, alcance, glosario y referencias del documento. La Sección 2 presenta la representación arquitectónica del sistema desde sus múltiples vistas (escenarios, lógica, proceso, desarrollo y física). La Sección 3 describe los objetivos y limitaciones arquitectónicas que condicionan el diseño. La Sección 4 resume el análisis de requerimientos funcionales y no funcionales. La Sección 5 presenta las vistas de casos de uso con los diagramas de secuencia detallados en nivel de diseño. La Sección 6 describe la vista lógica mediante el diagrama contextual. La Sección 7 presenta la vista de procesos con los flujos actual y propuesto. La Sección 8 describe la vista de despliegue mediante el diagrama de contenedor. La Sección 9 presenta la vista de implementación con el diagrama de componentes. La Sección 10 describe la vista de datos con el diagrama entidad-relación. Finalmente, la Sección 11 presenta escenarios de calidad para seguridad, usabilidad, escalabilidad, disponibilidad y rendimiento, y la Sección 12 reúne las limitaciones y brechas conocidas de esta línea base.[](#_heading=h.qvbcqoqggvm0)

[](#_heading=h.qvbcqoqggvm0)

2\.	Representación Arquitectónica

RetinAI utiliza una arquitectura web híbrida. La aplicación principal desarrollada en PHP se ejecuta en Azure App Service y utiliza variables de entorno. Una instancia Amazon EC2 con Ubuntu aloja MySQL y la API de inteligencia artificial implementada con FastAPI y Uvicorn, donde la nueva versión del modelo CNN se ejecuta mediante TensorFlow Lite. Nginx gestiona el acceso al servicio y systemd mantiene su ejecución persistente. La comunicación con la API de IA se realiza mediante HTTPS, certificado privado y API Key. El código fuente se gestiona mediante GitHub. Para RF-09, el backend consume un servicio de lenguaje mediante API sin exponer la clave en el navegador; RF-12 se integra con el almacenamiento institucional configurado por el establecimiento.

La representación arquitectónica se documenta mediante cinco vistas complementarias: escenarios, vista lógica, vista del proceso, vista de desarrollo y vista física, tal como se describe en las subsecciones siguientes.[](#_heading=h.59vzsgib43j8)

[](#_heading=h.59vzsgib43j8)2.1	Escenarios

La producción documentada distribuye la aplicación PHP en Azure App Service y MySQL y el servicio de IA FastAPI/Uvicorn en Amazon EC2. La inferencia utiliza TensorFlow Lite; Nginx publica el servicio y systemd administra su ejecución. La comunicación con la API utiliza HTTPS y una clave de API. La versión v2 está operativa en producción para identificar retinografías. La generación de borradores y la sincronización documental utilizan servicios externos cuando se encuentran configurados y autorizados. El ensayo local híbrido emplea XAMPP para la aplicación web y se documenta como un ambiente distinto.

- Análisis retinal: el médico autorizado carga una imagen JPG o PNG, identifica al paciente y el ojo, y confirma el análisis. La validación requerida comprueba contenido retinal y evaluabilidad antes de presentar resultados clínicos referenciales. Cada análisis conserva la versión del modelo. La meta de respuesta de extremo a extremo es de cinco segundos, aún sujeta a medición.
- Gestión de accesos: el Super Admin gestiona establecimientos y solicitudes de registro; el administrador del establecimiento crea y gestiona cuentas médicas. Una cuenta con contraseña temporal debe cambiarla antes de utilizar otras funciones protegidas.
- Historial y comparación: el paciente se identifica mediante un código único con formato PAC- y cinco dígitos. Los análisis se registran en analisis\_retinales y se consultan cronológicamente. La comparación utiliza controles del mismo paciente y ojo y advierte cuando las versiones del modelo son diferentes.
- Seguridad: la autenticación y los roles restringen las funciones protegidas. La regla de sesión exige expiración tras cinco minutos de inactividad. La producción contiene datos reales de pacientes, cuyo acceso y tratamiento requieren controles comprobables.[](#_heading=h.1dsq6vzn3lm)

[](#_heading=h.1dsq6vzn3lm)2.2	Vista Lógica	

La vista lógica de RetinAI se organiza en módulos de Autenticación, Administración, Gestión de Médicos, Validación de Imagen, Análisis Retinal, Historial y Comparación, Informes, Valoración Médica y Sincronización. Validación de Imagen precede a Análisis Retinal; los resultados alimentan Historial, Comparación e Informes; los informes aprobados pueden sincronizarse y los resultados pueden recibir una valoración médica.

La validación requerida precede a la presentación de resultados clínicos; los análisis alimentan el historial, la comparación, los informes y la valoración. El PDF aprobado pasa al componente de conservación y, cuando corresponde, a la integración remota.[](#_heading=h.kzcmjsrqz7na)

[](#_heading=h.kzcmjsrqz7na)2.3	Vista del Proceso

La vista de procesos debe representar los trece requisitos RF-01 a RF-13 y sus casos de uso CU-01 a CU-13. Las figuras actualmente insertadas requieren revisión frente a la matriz RF–CF–CU del SRS, especialmente para RF-09 a RF-13. Hasta concluir esa revisión gráfica, las narrativas del SRS definen los flujos requeridos y las figuras no se presentan como una cobertura completa de los trece casos.











RF-01 — Crear Cuenta medica

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.003.png)

RF-02 — Iniciar sesión

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.004.png)

RF-03 — Gestionar Médicos 

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.005.png)

RF-04 — Gestiónar establecimientos

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.006.png)








RF-05 — Analizar retinografia

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.007.png)

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.008.png)

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.009.png)

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.010.png)



RF-06 — Consultar historial

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.011.png)

RF-07 — Recuperar Código 

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.012.png)






RF-08 — Solicitar Registro

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.013.png)

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.014.png)

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.015.png)

RF09 - Generar, editar y aprobar informe clínico

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.016.png)

RF10 - Validar contenido y calidad de la imagen

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.017.png)

RF11 - Comparar controles de un paciente

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.018.png)

RF12 - Conservar y sincronizar informe aprobado

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.019.png)

RF12 - Registrar valoración médica del resultado de IA

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.020.png)

[](#_heading=h.oc0vzrrlcy0)

[](#_heading=h.oc0vzrrlcy0)2.4	Vista del desarrollo	

La vista de desarrollo presenta la estructura estática del código fuente organizada en módulos y capas. El sistema RetinAI está construido sobre el patrón MVC en PHP 8.x con los siguientes componentes principales:

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.021.png)

La aplicación PHP separa controladores, modelos, vistas, configuración y servicios de correo, borradores, PDF y almacenamiento documental. Los recursos de interfaz se organizan como archivos estáticos. El servicio de inferencia FastAPI es un componente independiente; las migraciones mantienen la evolución del esquema MySQL. Esta distribución permite relacionar los módulos del catálogo funcional con componentes de aplicación, datos e integración.

[](#_heading=h.1ati4oaiq33l)

[](#_heading=h.1ati4oaiq33l)2.5	Vista Física	

En producción, Azure App Service ejecuta la aplicación web PHP y Amazon EC2 aloja MySQL y el servicio de IA con FastAPI, Uvicorn y TensorFlow Lite. Nginx publica el servicio y systemd administra su ejecución. La integración con la API requiere HTTPS y una clave de API. El ensayo local híbrido ejecuta la aplicación en XAMPP y se conecta a los servicios remotos de EC2 conforme a su plan de despliegue; no constituye un segundo despliegue productivo.

Diagrama de Clases

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.022.png)[](#_heading=h.dooxd6na0uq9)

[](#_heading=h.dooxd6na0uq9)3.	Objetivos y limitaciones arquitectónicas[](#_heading=h.akkmi7h9243z)

[](#_heading=h.akkmi7h9243z)3.1	Disponibilidad

La disponibilidad objetivo es de al menos 95 % durante un periodo de medición identificado. La arquitectura distribuye la aplicación web y los servicios de datos e IA entre Azure App Service y Amazon EC2. La recuperación ante fallos depende de los mecanismos operativos configurados en ambos ambientes y debe comprobarse mediante registros y pruebas.

Las copias de seguridad de la base de datos cada 24 horas se mantienen como medida requerida. Su programación, retención y restauración deberán sustentarse con evidencia operativa. Una interrupción del servicio de IA puede impedir nuevos análisis aunque la aplicación web permanezca accesible. La disponibilidad de servicios externos también puede afectar el borrador o la sincronización, sin que ello deba eliminar un informe ya aprobado y conservado.

Limitación: La disponibilidad está supeditada al uptime del proveedor Amazon EC2 / Azure App Service y del servicio SMTP externo, sobre los cuales no se tiene control directo.

Diagrama de Arquitectura

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.023.png)

[](#_heading=h.gbesb6kjmy0a)

[](#_heading=h.gbesb6kjmy0a)3.2	Seguridad

La seguridad del sistema está condicionada por la naturaleza sensible de los datos procesados (imágenes retinianas, datos de médicos colegiados) y el marco legal peruano aplicable (Ley N° 29733 y Ley N° 26842). Las decisiones arquitectónicas de seguridad adoptadas son:

- Autenticación mediante usuario y contraseña hasheada con bcrypt (PASSWORD\_BCRYPT). No se almacenan contraseñas en texto plano.
- Las cuentas con contraseña temporal se identifican mediante el campo es\_password\_temporal. El acceso inicial dirige al cambio de contraseña; el requisito exige impedir cualquier otra operación protegida hasta completarlo.
- Las sesiones deben expirar después de cinco minutos de inactividad. El control debe aplicarse a vistas y operaciones protegidas, incluidos los servicios invocados por la interfaz.
- Los roles del sistema son Super Admin, Administrador del establecimiento y Médico. La autorización debe limitar las operaciones y los datos al ámbito de cada rol y establecimiento.
- Control de acceso basado en roles (RBAC): Super Administrador → Administrador del Establecimiento → Médico Oftalmólogo. Cada rol tiene acceso exclusivo a sus propios endpoints y vistas.
- El CMP es único por médico en toda la plataforma, previniendo registros duplicados.
- La producción trata datos reales de pacientes. Su identificación mediante DNI y código interno, así como las imágenes e informes asociados, requieren controles de acceso y custodia acordes con el tratamiento previsto.
- Todos los reportes PDF incluyen advertencia legal obligatoria de uso referencial.

Limitación: En esta versión académica, los reportes PDF no requieren firma digital de valor legal. En una futura comercialización se requerirá evaluación de clasificación regulatoria por DIGEMID.

3\.3	Adaptabilidad

El sistema debe admitir múltiples establecimientos, administradores y médicos conforme al requisito de escalabilidad RNF-05, cuya capacidad concreta requiere pruebas de carga con una configuración identificada.

- La jerarquía de roles Super Administrador → Administrador → Médico permite que cada establecimiento gestione de forma autónoma el acceso de sus médicos, sin intervención del equipo técnico desarrollador.
- El modelo CNN está desacoplado del backend PHP mediante una API REST FastAPI/Uvicorn independiente, lo que permite actualizar, reentrenar o reemplazar el modelo sin modificar la aplicación principal.
- - Cada análisis conserva el identificador de la versión del modelo que produjo su resultado. Este dato permite trazar los informes y advertir al médico cuando compara controles generados por versiones diferentes.
- La arquitectura MVC facilita la adición de nuevos módulos (p.ej., integración con HIS, nuevas patologías en el modelo) sin modificar la estructura existente.

Limitación: La integración con equipos físicos de retinografía, sistemas HIS o plataformas de telemedicina queda fuera del alcance de esta versión. Se documenta como área de expansión futura.[](#_heading=h.gyviastftjxo)

[](#_heading=h.gyviastftjxo)3.4	Rendimiento	

La meta del análisis es presentar el resultado al médico en un máximo de cinco segundos de extremo a extremo, desde la confirmación de carga hasta su visualización. Esta meta comprende la aplicación web, la transferencia, la validación y la respuesta del servicio de IA; requiere una medición propia del ambiente utilizado.

El servicio de IA carga el modelo TensorFlow Lite al iniciar y realiza la preparación de la entrada antes de la inferencia. Los parámetros de preprocesamiento deben corresponder al artefacto de la versión desplegada. Si el análisis no puede completarse, el sistema debe comunicar la situación y evitar que una respuesta incompleta se presente como resultado clínico válido.

La capacidad de Azure App Service, Amazon EC2 y los servicios de red influye en el tiempo observado. El tiempo interno informado por el servicio de IA no sustituye la medición de extremo a extremo.

Limitación: el rendimiento depende de la capacidad y configuración de Azure App Service, Amazon EC2 y del servicio de IA. Debe verificarse mediante pruebas en el entorno vigente antes de fijar métricas de producción.

4\.	Análisis de Requerimientos	[](#_heading=h.g7p3tkg65bho)

[](#_heading=h.g7p3tkg65bho)4.1	Requerimientos funcionales

Esta tabla resume el catálogo RF-01 a RF-13 del SRS vigente. Describe el comportamiento requerido y su prioridad; la presencia de un requisito en la arquitectura no equivale a una prueba aprobada. Las características CF y casos CU conservan la correspondencia de numeración establecida en la matriz RF–CF–CU del SRS.

|**ID**|**Título de necesidad**|**Código**|**Requerimiento**|**Descripción**|**Criticidad**|**Prioridad (MoSCoW)**|
| :-: | :- | :-: | :- | :- | :-: | :-: |
|N1|El establecimiento necesita habilitar cuentas médicas de forma controlada.|RF-01|Crear cuenta médica|El administrador registra y activa la cuenta médica, le asigna una contraseña temporal y comunica las credenciales mediante el servicio de correo configurado. El usuario debe cambiar la contraseña temporal antes de utilizar otras funciones protegidas.|Alta|3 — M|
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

[](#_heading=h.gbesb6kjmy0a)

[](#_heading=h.gbesb6kjmy0a)4.2	Requerimientos no funcionales

**Tabla 05**

|**ID**|**Característica**|**Descripción**|**MoSCoW**|
| - | - | - | - |
|RNF-01|Tiempo de respuesta|Presentar el resultado del análisis en un máximo de cinco segundos de extremo a extremo, desde la confirmación de carga hasta la visualización por el médico. Meta pendiente de medición.|M|
|RNF-02|Usabilidad|Organizar el flujo principal en un máximo de tres interacciones principales. La preparación de la carga incluye los datos obligatorios de paciente y ojo; el criterio se verificará mediante prueba de usabilidad.|M|
|RNF-03|Seguridad de acceso|Restringir funciones por autenticación y rol; expirar la sesión tras cinco minutos de inactividad e impedir el uso de operaciones protegidas mientras la contraseña sea temporal.|M|
|RNF-04|Compatibilidad|Permitir el uso de las funciones principales en Chrome, Firefox y Edge, con versiones y sistemas operativos definidos para la matriz de pruebas.|M|
|RNF-05|Escalabilidad|Admitir múltiples establecimientos, administradores y médicos. La carga soportada y degradación aceptable requieren prueba con infraestructura identificada.|S|
|RNF-06|Disponibilidad|Alcanzar una disponibilidad objetivo de al menos 95 % durante un periodo de medición definido.|S|
|RNF-07|Protección de datos|Restringir y custodiar datos personales, imágenes e informes. La producción utiliza datos reales; las pruebas usan datos sintéticos o desidentificados.|M|
|RNF-08|Advertencia clínica|Mostrar en interfaz e informes que los resultados son referenciales y que la decisión clínica final corresponde al médico.|M|
## <a name="_heading=h.viudpwtc8pue"></a>[](#_heading=h.oisws6xofyjd)
[](#_heading=h.oisws6xofyjd)5.	Vistas de Caso de Uso

El catálogo funcional comprende RF-01 a RF-13 y sus narrativas CU-01 a CU-13 están definidas en el SRS. Las vistas gráficas insertadas en este SAD deberán contrastarse con esa matriz antes de declararse actualizadas. La revisión de diagramas se realizará como una actividad específica de concordancia arquitectónica.

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.024.png)[](#_heading=h.un6qdsgm063x)

[](#_heading=h.un6qdsgm063x)6.	Vista Lógica[](#_heading=h.eg12arx49epr)

[](#_heading=h.eg12arx49epr)6.1	Diagrama Contextual

El diagrama contextual del sistema RetinAI muestra las interacciones de alto nivel entre el sistema y sus actores externos. El sistema se organiza en seis paquetes funcionales interconectados:

- Autenticación y roles: identifica al usuario y controla el acceso a las funciones protegidas.
- Administración institucional: gestiona solicitudes de centros, establecimientos y responsables.
- Gestión de médicos: permite al administrador crear y mantener las cuentas médicas de sus establecimientos.
- Validación y análisis retinal: recibe la imagen y los datos del análisis, aplica el contrato del servicio de IA y conserva resultados referenciales y versión del modelo.
- Pacientes e historial: asocia cada análisis al paciente mediante su código interno y permite consultar controles anteriores.
- Comparación: consulta dos análisis del mismo paciente y ojo y advierte si proceden de versiones distintas del modelo.
- Informes clínicos: prepara el borrador mediante un servicio externo configurado, registra la edición y aprobación médica y genera el PDF final.
- Valoración médica: conserva la evaluación del profesional sin alterar automáticamente la salida del modelo.
- Almacenamiento documental: guarda el PDF aprobado y gestiona el estado de su sincronización remota cuando exista una integración autorizada.

Los resultados del análisis alimentan historial, comparación, informes y valoración. El informe aprobado alimenta el almacenamiento documental. El historial se registra a partir del análisis, sin depender de la generación de un PDF.

Diagrama de Paquetes



![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.025.jpeg)

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.026.png)

7\.	Vista de Procesos[](#_heading=h.pqkzynmb1nu8)

[](#_heading=h.pqkzynmb1nu8)7.1	Diagrama de Proceso Actual

*Diagrama de actividades actual del INSTITUTO DE EVALUACIÓN DE TECNOLOGÍAS EN SALUD E INVESTIGACIÓN*

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.027.png)

Nota: Flujograma del Diagnóstico y Tratamiento de la Retinopatía Diabética y el Edema Macular Diabético del informe de “GUÍA DE PRÁCTICA CLÍNICA PARA EL DIAGNÓSTICO Y TRATAMIENTO DE LA RETINOPATÍA DIABÉTICA Y EL EDEMA MACULAR DIABÉTICO 2019” del INSTITUTO DE EVALUACIÓN DE TECNOLOGÍAS EN SALUD E INVESTIGACIÓN

7\.2	Diagrama de Proceso Propuesto

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.028.png)

8\.	Vista de Despliegue[](#_heading=h.d879me4mwb95)

[](#_heading=h.d879me4mwb95)8.1	Diagrama de Contenedor

La vista de despliegue debe mostrar la aplicación PHP en Azure App Service y MySQL y la API FastAPI/Uvicorn/TensorFlow Lite en Amazon EC2, con Nginx, systemd y la comunicación HTTPS autenticada mediante clave de API.

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.029.png)[](#_heading=h.j2wly0c6g0hd)

[](#_heading=h.j2wly0c6g0hd)

9\.	Vista de Implementación[](#_heading=h.hqqdo5wot6pf)

[](#_heading=h.hqqdo5wot6pf)9.1	Diagrama de Componentes

La vista de implementación debe relacionar los controladores, modelos y vistas PHP con los servicios de correo, borradores, PDF y almacenamiento, además del servicio de IA y las migraciones MySQL. Debe permitir identificar los componentes que realizan RF-01 a RF-13, incluidos informes, comparación, valoración y sincronización. La correspondencia final de la figura se confirmará en la revisión de diagramas.

[](#_heading=h.46ue392q309p)

[](#_heading=h.46ue392q309p)![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.030.png)





10\.	Vista de Datos	

La base MySQL se identifica mediante la configuración de cada ambiente. El modelo de datos funcional comprende establecimientos, solicitudes de registro, usuarios, pacientes, carpetas y análisis retinales. La evolución clínica incorpora informes, valoraciones, configuraciones de almacenamiento y estados de sincronización. Los datos del paciente en producción son reales y requieren controles de acceso y custodia.[](#_heading=h.586nk1u8olbf)

[](#_heading=h.586nk1u8olbf)10.1	Diagrama Entidad Relación	

El diagrama entidad-relación debe mostrar las relaciones entre pacientes, analisis\_retinales, usuarios, establecimientos, solicitudes\_establecimiento, carpetas\_paciente, informes\_clinicos, valoraciones\_ia, configuraciones\_almacenamiento y sincronizaciones\_informes, junto con las demás tablas de apoyo del esquema. Cada análisis se asocia a un paciente y un médico, conserva ojo y versión del modelo; el informe y la valoración se vinculan al análisis; la sincronización se vincula al informe y al establecimiento. Los campos y cardinalidades de la figura deberán cotejarse con el esquema y sus migraciones.

![](Aspose.Words.0066feca-827e-4f2e-b8db-a8efefecb695.031.png)

[](#_heading=h.92d12fgtowcr)

[](#_heading=h.92d12fgtowcr)11.	Calidad

Esta sección describe los escenarios de calidad del sistema RetinAI para los atributos arquitectónicamente significativos: seguridad, usabilidad, adaptabilidad, disponibilidad y rendimiento. Cada escenario se estructura con los seis elementos estándar: fuente del estímulo, estímulo, entorno, artefacto, respuesta y medida de respuesta.[](#_heading=h.hl4ute79umqk)

[](#_heading=h.hl4ute79umqk)11.1	Escenario de Seguridad

El escenario de seguridad aborda el riesgo de acceso no autorizado al sistema y la protección de los datos sensibles procesados (imágenes retinianas, datos de médicos colegiados).

|**Elemento**|**Descripción**|
| - | - |
|Fuente del Estímulo|Usuario externo no autorizado que intenta acceder al sistema con credenciales inválidas o robadas.|
|Estímulo|Intento de inicio de sesión con credenciales incorrectas o con una cuenta desactivada. También cubre el intento de uso de una contraseña temporal sin cambiarla primero.|
|Entorno|Sistema en operación dentro de la infraestructura vigente: Azure App Service para la aplicación web y Amazon EC2 para datos/IA, con HTTPS.|
|Artefacto|Módulo de autenticación y componentes de sesión de la aplicación PHP; base de datos MySQL en Amazon EC2.|
|Respuesta|El sistema debe rechazar credenciales inválidas o cuentas desactivadas, autorizar operaciones según rol, impedir el uso de funciones protegidas hasta cambiar la contraseña temporal y finalizar la sesión después de cinco minutos de inactividad.|
|Medida de Respuesta|Cero accesos exitosos en las pruebas con credenciales inválidas o cuentas desactivadas; 100 % de operaciones protegidas bloqueadas durante el cambio temporal obligatorio; expiración comprobada tras cinco minutos de inactividad.|



11\.2	Escenario de Usabilidad

El escenario de usabilidad aborda la capacidad del sistema de ser operado sin capacitación técnica previa por médicos oftalmólogos con conocimientos básicos de navegador web.



|**Elemento**|**Descripción**|
| - | - |
|Fuente del Estímulo|Médico oftalmólogo con conocimientos básicos de navegador web, sin experiencia previa con sistemas de análisis de IA.|
|Estímulo|El médico necesita cargar y validar una imagen, revisar resultados referenciales y continuar con historial o informe sin confusión entre la salida de IA y su valoración.|
|Entorno|Uso durante la consulta clínica en el establecimiento de salud. Dispositivo PC de escritorio o laptop con Chrome o Firefox. Conexión a internet estable.|
|Artefacto|Módulos de validación, análisis retinal, historial e informes de la aplicación web.|
|Respuesta|La interfaz guía el flujo de carga → validación → análisis → revisión, bloquea resultados clínicos cuando la imagen no es evaluable y mantiene visible el carácter referencial.|
|Medida de Respuesta|El médico completa la preparación de la carga, confirmación del análisis y revisión del resultado en un máximo de tres interacciones principales, incluyendo los campos obligatorios de paciente y ojo en la primera etapa. La facilidad de uso se evaluará mediante una prueba con usuarios y el objetivo SUS definido en el SRS.|



11\.3	Escenario de Adaptabilidad

El escenario de adaptabilidad aborda la capacidad del sistema de incorporar nuevos establecimientos de salud y actualizar el modelo CNN sin afectar la operación de los establecimientos ya activos.



|**Elemento**|**Descripción**|
| - | - |
|Fuente del Estímulo|Super Administrador del sistema o equipo técnico desarrollador de CAPICODEX.|
|Estímulo|Incorporación de establecimientos o actualización de una nueva versión del modelo CNN.|
|Entorno|Sistema en operación normal con al menos un establecimiento activo. El nuevo establecimiento ya tiene un responsable designado (Administrador).|
|Artefacto|Módulos de administración; servicio de IA FastAPI/Uvicorn y registro de versión del modelo.|
|Respuesta|La aplicación web y el servicio FastAPI/Uvicorn mantienen responsabilidades separadas. Una nueva versión del modelo debe identificarse y someterse a pruebas de regresión antes de utilizar sus resultados; la incorporación de un establecimiento debe conservar el aislamiento de accesos de los demás.|
|Medida de Respuesta|Verificación de que la nueva configuración conserva la versión asociada a cada análisis y no altera los controles anteriores. Capacidad simultánea, tiempo de incorporación y duración de actualización sujetos a pruebas y mediciones en el ambiente definido, conforme a RNF-05.|



11\.4	Escenario de Disponibilidad

El escenario de disponibilidad aborda la capacidad del sistema de mantener el servicio durante el horario de atención clínica y recuperarse ante fallos del servidor.



|**Elemento**|**Descripción**|
| - | - |
|Fuente del Estímulo|Fallo no planificado de Azure App Service, Amazon EC2 o del servicio de IA.|
|Estímulo|Interrupción de la aplicación, de la base de datos o de la API de IA durante una operación.|
|Entorno|Operación académica del sistema sobre Azure App Service y Amazon EC2.|
|Artefacto|Aplicación PHP en Azure App Service; MySQL y servicio FastAPI/Uvicorn/TensorFlow Lite en Amazon EC2; Nginx y systemd para publicación y persistencia del servicio de IA.|
|Respuesta|El equipo responsable registra el incidente, verifica el componente afectado y aplica el procedimiento de recuperación correspondiente. La interrupción de IA puede suspender nuevos análisis; los fallos del servicio documental remoto no deben eliminar informes previamente aprobados y conservados.|
|Medida de Respuesta|Disponibilidad objetivo ≥95 % durante el periodo de medición definido. El objetivo de recuperación menor de diez minutos y la retención de respaldos por siete días deberán comprobarse con registros y pruebas operativas antes de declararse cumplidos. La ausencia de pérdida de datos requiere una prueba de recuperación, no se infiere de la persistencia ordinaria.|

11\.5	Otro Escenario	

El escenario de rendimiento aborda la capacidad del sistema de procesar imágenes retinianas y retornar resultados dentro del tiempo máximo establecido por los requerimientos clínicos.



|**Elemento**|**Descripción**|
| - | - |
|Fuente del Estímulo|Médico oftalmólogo durante consulta clínica activa.|
|Estímulo|Carga de una imagen JPG/PNG para validación y eventual clasificación mediante la nueva CNN.|
|Entorno|Entorno vigente con aplicación en Azure App Service y servicio de IA en Amazon EC2.|
|Artefacto|Aplicación PHP, comunicación HTTPS, servicio FastAPI/Uvicorn, validación de imagen e inferencia mediante TensorFlow Lite.|
|Respuesta|La validación requerida precede a la presentación de una clasificación clínica referencial. Si la imagen es rechazada o el servicio no completa el análisis, el sistema informa la situación sin presentar un resultado incompleto como válido.|
|Medida de Respuesta|Meta ≤5 segundos de extremo a extremo, desde la confirmación de carga hasta la presentación del resultado al médico, pendiente de medición. Los tiempos de generación de PDF, capacidad sostenida y uso de memoria se medirán y documentarán por separado antes de establecerlos como criterios de aceptación de esta entrega.|



Los escenarios anteriores establecen respuestas y metas de calidad para la arquitectura. Su cumplimiento requiere pruebas y registros identificados por ambiente; la descripción arquitectónica no equivale a una validación de seguridad, usabilidad, escalabilidad, disponibilidad o rendimiento.

12\.	Limitaciones y brechas conocidas	

- Modelo productivo: v2 está operativa en producción para identificar retinografías. Su artefacto, contrato, configuración y pruebas de contenido retinal y evaluabilidad deben incorporarse al expediente de arquitectura.
- Seguridad: la expiración tras cinco minutos y el cambio obligatorio de contraseña temporal son requisitos vigentes. Debe comprobarse su aplicación uniforme a todas las operaciones protegidas.
- Servicios externos: el borrador depende de la configuración del servicio de lenguaje; el envío remoto de informes requiere autorización del proveedor documental. La conservación local y la sincronización remota deben evaluarse por separado.
- Calidad operativa: faltan mediciones identificadas para tiempo de extremo a extremo, compatibilidad, escalabilidad, disponibilidad, recuperación y respaldos.
- Datos: producción utiliza datos reales de pacientes; las pruebas se realizan con conjuntos sintéticos o desidentificados. Los controles efectivos de custodia y acceso deben sustentarse con evidencia.
- Vistas gráficas: los diagramas de procesos, componentes, despliegue y datos requieren cotejo con los trece RF y el esquema vigente.

