# Pairtial Glass: Lucid Build — Especificación técnica

Revisión vigente: v0.39.1.4 — Build Chain Import (entrega parcial).

## Propósito
Entorno local de gestión del desarrollo asistido por IA. Conservar el contexto, las entregas, los cambios y evidencias, evitando el registro manual cuando hay evidencia directa. Mantener la experiencia Pearl y los módulos de productividad existentes.

## Requisitos funcionales
| ID | Requisito | Estado al cierre de v0.31.2 |
|---|---|---|
| REQ-001 | Crear proyectos nuevos o existentes con identidad visual, tipo y tecnologías | Implementado; pruebas de dominio parciales |
| REQ-002 | Conservar tres documentos maestros: especificación, arquitectura y manual maestro | Preparación, edición, importación, revisión inicial e historial de documentos implementados |
| REQ-003 | Vincular y leer carpeta original con autorización, inventario y exclusiones | Vinculación autorizada de lectura (handle IndexedDB), inventario, exclusiones y explorador de lectura implementados; agente HTTP local de lectura implementado; integración real de navegador/Windows pendiente |
| REQ-004 | Importar entregas, normalizar rutas, comparar contenido y detectar conflictos | ZIP, archivos sueltos y carpetas con previsualización de destinos y cambios; mapeo global asistido por coincidencias de rutas; diff por líneas entre contenido local actual y entrega antes del registro; RAR directo, mapeo individual y comparación histórica pendientes |
| REQ-005 | Versionar y restaurar contenidos de archivos y documentos sin perder historia | Revisiones de documentos y almacenamiento de snapshots implementados; exportación verificable y restauración manual planificada con respaldo, historial y comprobación; grafo de relaciones registradas implementado; persistencia real de navegador y restauración automática pendientes |
| REQ-006 | Aplicar cambios autorizados con respaldo, verificación y recuperación | Aplicación asistida de creación/reemplazo implementada con respaldo previo y hashes; resolución selectiva de conflictos con conservación local, aceptación entrante o edición manual; recuperación de aplicaciones interrumpidas con journal y propietario verificables implementada; restauración histórica automática y recuperación interrumpida pendientes |
| REQ-007 | Registrar pruebas, resultados y evidencias asociadas a versiones | Catálogo por proyecto, definiciones fijadas por entrega, historial de intentos manuales y comandos autorizados, captura acotada de resultados y validación explícita implementados; evidencias adjuntas por entrega e intento implementadas, regresiones históricas implementadas; persistencia real en navegador pendiente |
| REQ-008 | Relacionar requisitos, capacidades, archivos y pruebas | Registro versionado con IDs, criterios y vínculos explícitos a entregas, archivos y pruebas implementado; mapa jerárquico de capacidades y dependencias declaradas implementado; matriz de cobertura documental implementada; sincronización arquitectónica de inventarios y auditoría de referencias implementadas; interpretación semántica pendiente |
| REQ-009 | Integrar Git, exportar contexto y definir protocolo de entregas | Importación Git manual y consulta local opt-in de HEAD, ramas, commits y estado implementadas; stage/unstage selectivos, commit y creación/cambio de rama local con autorización adicional implementados; push/pull pendientes; paquete de contexto de documentos implementado; contexto selectivo con código autorizado y registros vinculados implementado; protocolo v1 local implementado, autenticación y transporte pendientes |
| REQ-010 | Analizar eventos y sesiones sin confundir commits con tiempo efectivo | Proyección unificada de acontecimientos registrados con procedencia, fechas y relaciones explícitas; recibo local de contexto preparado; métricas de registros y recomendaciones deterministas implementadas; modelo de transiciones e hipótesis explícitas implementado; identificación causal no demostrada |

## Restricciones y criterios
- React + TypeScript, interfaz Vite y estado Zustand. Mantener las claves persistentes existentes. No incorporar nuevas dependencias sin necesidad.
- Identidad visual Pearl: superficies claras, acentos naranja y violeta, controles multicapa y jerarquía compacta.
- Para proyectos creados con Studio: estado inicial planificación, activación histórica desde el editor condicionada a tres documentos presentes y revisión declarada; el flujo ZIP desde v0.30.0 no queda condicionado a la preparación documental. Un cambio de documento invalida su revisión; no borra entregas ni desactiva proyectos ya activos. Proyectos antiguos conservan su comportamiento.
- Los documentos iniciales aceptan Markdown/TXT con límite de 256 KiB de contenido editable (entrada de hasta 4 MiB para permitir bloques generados); las plantillas con marcadores pendientes no se consideran completas. La revisión es humana, no valida la exactitud semántica.
- No ejecutar código recibido ni reemplazar/eliminar archivos sin autorización explícita. Los archivos ausentes en entregas parciales se conservan por defecto.
- No almacenar secretos ni binarios de snapshots en localStorage. Los bytes de snapshots se guardan en IndexedDB; el agente local ofrece lectura por defecto y respaldos de archivos afectados en disco al autorizar aplicación; migración durable de snapshots completos pendiente.
- Las afirmaciones de una IA, la aplicación de archivos y las pruebas son eventos separados.

## Criterios de aceptación v0.22.0
El usuario puede preparar identidad, documentos y resumen, guardar un borrador o confirmar los tres documentos, y abrir el proyecto recién creado. El color y portada cambian en vista previa; documentos y preferencias quedan en los stores existentes. La activación de un nuevo proyecto incompleto se rechaza. No se cambia el código de Dashboard ni Agenda.

## Criterios de aceptación v0.22.1
- Guardado explícito de cada revisión de documento; conservar contenido anterior, fuente, nota y fecha conocida. El contenido anterior sin fecha se identifica como legado. No crear revisiones por cada pulsación ni por cambios de identidad del proyecto.
- Comparar una revisión con el texto vigente por líneas, identificar añadidos/eliminados, restaurar creando otra revisión sin destruir historia. Si cambia el contexto de un proyecto Studio se invalida la revisión humana.
- El inventario de arquitectura y el historial de entregas se generan desde los registros existentes y se muestran como solo lectura; importar un documento exportado separa el bloque generado delimitado. No se reemplazan entregas ni evidencias al editar el manual.
- Exportar ZIP con los tres documentos, CONTEXT.md y manifest.json; historial de documentos opcional y desactivado inicialmente. Distinguir última entrega, aplicación comprobada y validación declarada. No incluye código fuente ni detecta secretos automáticamente.
- Se mantiene almacenamiento local anterior con historial de hasta 1 MiB serializado por proyecto; el límite rechaza cambios nuevos sin eliminar revisiones. La cuota global del navegador puede ser menor. No es un backup durable. Migración a almacenamiento ampliado pendiente.

## Criterios de aceptación v0.22.2
- Vincular una raíz elegida explícitamente por el usuario con File System Access en navegadores compatibles; guardar el handle en IndexedDB y metadatos en el workspace existente. No se guarda una ruta absoluta ni contenido de archivos. Permisos pueden requerir renovación.
- Admitir una carpeta existente o una carpeta vacía creada por el usuario en el selector; confirmar inventario inicial, observar diferencias y reescanear sin reemplazar archivos. Una referencia vacía confirmada permite analizar la primera entrega.
- Excluir directorios generados y credenciales comunes antes de leer. Reglas adicionales por nombre, ruta relativa o comodín simple; mismas reglas para escaneo e importación ZIP. No equivale a detección exhaustiva de secretos. Máximos de inventario: 2500 archivos, 50 MiB por archivo, 200 MiB totales, 600 KiB de metadatos. La cuota global de localStorage puede ser inferior.
- Verificar entregas en la raíz vinculada y reautorizar cuando corresponda. No cambiar inventario o política con entrega pendiente. Si el handle original no está disponible, la reautorización depende de confirmación humana y nombre coincidente; no prueba identidad. Alternativa manual sin permisos persistentes ni identidad inequívoca, con reglas guardadas o predeterminadas.
- Los archivos ausentes de una entrega completa se señalan y se conservan; comprobar su hash anterior en la verificación. No se realiza escritura, creación automática de carpetas, restauración de código ni ejecución de comandos.
- El inventario es una observación en un momento determinado, no una captura atómica ni un respaldo recuperable. Mantener datos anteriores y documentos maestros. Validación real de permisos, IndexedDB y cuotas pendiente.


## Criterios de aceptación v0.22.3
- El espacio de proyecto ofrece siete secciones contextuales, sin duplicar la navegación del centro de desarrollo; URLs internas reproducibles con parámetros `tab` y `delivery`, y fallback a resumen/última entrega cuando corresponda.
- El resumen distingue última entrega, aplicación comprobada y validación declarada, con datos derivados de los stores actuales, sin inventar progreso. Expone siguiente acción según estado de contexto, inventario, aplicación y pruebas.
- La vista Pruebas selecciona una entrega y reutiliza sus comprobaciones y evidencias; la validación declarada exige aplicación y al menos una prueba correcta con evidencia en cada prueba. No ejecuta comandos ni acredita funcionamiento por sí sola.
- Cambiar entre secciones dentro del mismo proyecto conserva el estado temporal de los paneles de contexto, archivos e importación. Salir del proyecto o recargar puede descartar borradores no guardados. No se introduce persistencia nueva de borradores.
- Mantener operaciones existentes, identidad Pearl, adaptación a pantalla, foco de teclado y compatibilidad con proyectos legados. Dashboard y Agenda sin cambios. Validación React y compilación completa pendientes.


## Criterios de aceptación v0.23.0
- Navegar el inventario confirmado como árbol de archivos, expandir/contraer carpetas y buscar por ruta sin modificar registros. No se representan carpetas vacías no incluidas en el inventario.
- Leer explícitamente un archivo desde la raíz autorizada, con permisos de lectura y exclusiones vigentes; bloquear rutas inválidas y protegidas. Mostrar discrepancias de hash respecto al inventario, sin actualizarlo automáticamente.
- Mostrar texto UTF-8 como texto plano, numeración de líneas, copia de texto/ruta y propiedades. Límite de 512 KiB y 10.000 líneas visibles; contenido binario o no UTF-8 no se renderiza. Archivos grandes no se leen para la vista ni se comprueba su hash en esta operación. Inventario manual solo ofrece metadatos.
- No ejecutar código, editar archivos, crear snapshots ni añadir dependencias. Mantener estilos Pearl y rutas existentes. Validación de UI y permisos reales pendiente.

## Criterios de aceptación v0.23.1
- Seleccionar o arrastrar un ZIP, archivos sueltos o carpetas. Una carpeta raíz única se omite; los ZIP conservan sus rutas internas. Entradas múltiples de carpeta conservan sus nombres. RAR/7z requieren extracción externa por ahora. No se mezclan varios archivos comprimidos como paquetes en la misma selección de archivos sueltos.
- Analizar antes de registrar: mostrar rutas de destino, estado por hash, tamaño y exclusiones. Permitir filtrar, buscar y confirmar explícitamente. El prefijo se indica manualmente; las entregas completas apuntan a la raíz y las ausencias no implican eliminación.
- Rechazar rutas inválidas, nombres incompatibles con Windows, colisiones por mayúsculas o archivo/carpeta, ZIP corruptos y límites excedidos. Conservar exclusiones existentes y verificar CRC en archivos ZIP admitidos.
- Revalidar referencia y preparación de contexto al registrar; mantener bloqueo de entregas pendientes y versiones duplicadas. Guardar metadatos de origen, prefijo y exclusiones junto al historial, sin almacenar los bytes de la entrega. No modificar archivos físicos ni ejecutar código.

## Criterios de aceptación v0.23.2
- Inspeccionar rutas originales antes de descomprimir contenidos; distinguir inspección de directorio ZIP de comprobación de CRC y hash. Sugerir destinos globales por coincidencias exactas de rutas con el inventario, sin aplicar ninguna sugerencia automáticamente. Las alternativas no son una inferencia de identidad semántica.
- Permitir quitar niveles de carpetas envolventes comunes (hasta 16), añadir un prefijo relativo o mantener rutas originales. No aplanar ramas distintas. Entregas completas deben destinarse a la raíz. Mostrar ejemplos inmediatos origen/destino y lista completa de cambios mapeados tras análisis.
- Revalidar rutas, exclusiones de origen/destino, colisiones, límites e integridad del contenido. Invalidar la vista previa cuando el mapeo cambie; registrar prefijo y niveles retirados junto a la entrega solo tras confirmación. No modificar archivos físicos ni eliminar ausencias.
- Las sugerencias usan una muestra inicial de hasta 80 rutas, comprueban hasta 24 candidatos sobre el conjunto admitido y presentan hasta seis alternativas. Si superan 2500 rutas admitidas no se calculan sugerencias, pero se mantiene el mapeo manual sujeto a los límites del análisis. No se implementan renombres por archivo, resolución de conflictos de contenido ni snapshots.

## Criterios de aceptación v0.23.3
- Abrir un archivo de la vista previa de entrega y leer bajo demanda su contenido entrante y el local autorizado. Aplicar el mismo mapeo y exclusiones; comprobar SHA-256 entrante contra el análisis. El inventario de referencia no es una copia del código anterior.
- Mostrar diferencias por líneas en paralelo o unificadas, numeración, filtro de cambios y paginación de 150 filas. Distinguir finales LF, CRLF, CR y falta de terminador. Límite de 512 KiB por lado y 10.000 líneas; LCS acotado a un millón de celdas, fallback explícitamente aproximado.
- Distinguir archivo ausente, binario, grande, acceso no disponible y cambios locales respecto a referencia. Una ausencia de la entrega no constituye eliminación. Mostrar contenido unilateral cuando la otra parte no se puede leer.
- No conservar bytes después del registro ni editar, ejecutar, fusionar o reemplazar código. No añadir dependencias. La validación real de React y permisos continúa pendiente.

## Criterios de aceptación v0.24.0
- Conservar bytes de cada nueva entrega admitida, usando las mismas reglas de mapeo y exclusión; volver a comprobar el inventario contra el análisis revisado antes de registrar. Entregas antiguas sin bytes no adquieren copias ficticias.
- Capturar explícitamente el estado observado de una carpeta vinculada y autorizada, incluso vacía. Advertir divergencias respecto a la referencia, sin actualizarla ni modificar el disco. La captura de workspace es de archivos admitidos, no de dependencias, rutas excluidas, carpetas vacías ni metadatos del sistema. No es atómica respecto a escrituras externas; detener ediciones durante la captura.
- Manifiestos inmutables por ID y blobs deduplicados por proyecto y SHA-256; escritura conjunta en transacción IndexedDB. Comprobar tamaño y hash, rechazar rutas inválidas y archivos excluidos. Un fallo de registro Zustand posterior puede dejar una captura entrante sin entrega asociada; la interfaz la identifica.
- Consultar inventarios históricos, métricas lógicas de deduplicación y verificar/exportar los archivos exactos como ZIP (snapshot-manifest.json + files/) o individualmente. Sin importación de backups ni restauración automática en esta versión.
- Límites existentes: 2500 archivos, 50 MiB por archivo, 200 MiB de contenido lógico por captura; límite de metadatos 600 KiB. ZIP de entrada hasta 100 MiB. Cuotas y memoria del navegador pueden reducir capacidad efectiva. No almacenar blobs en localStorage ni eliminar capturas automáticamente.
- Advertir que borrar datos del sitio puede eliminar las copias y que las exclusiones no son detección exhaustiva de secretos. El usuario debe exportar copias externas y crear una captura de la carpeta antes de aplicar manualmente.

## Criterios de aceptación v0.24.1
- Distinguir versión objetivo (agrupación estable) y entrega (ID individual, intento, notas, fechas, cambios, comprobaciones y referencia a snapshot). Mantener metadatos legados; permitir varias entregas del mismo número de versión sin sobrescribir otras.
- Permitir una única entrega pendiente activa; descartar explícitamente con motivo, conservar historia y copia, requerir confirmar nuevo inventario antes de otra entrega. No revertir ni borrar archivos físicos.
- Registrar base de cada entrega como última aplicación comprobada, sin afirmar una genealogía de archivos no verificada. Mostrar historial agrupado, búsqueda, filtros e inspector; verificar y exportar solo el snapshot que corresponda al proyecto y entrega.
- Extender contexto exportado con referencias y estados por entrega. Las referencias no incluyen los bytes; los snapshots completos de workspace se capturan manualmente. Restauración, grafo de ramas y planificación de versiones sin entregas pendientes para etapas siguientes.


## Criterios de aceptación v0.24.2
- Seleccionar snapshot del proyecto y comparar su contenido por ruta/hash con la raíz vinculada observada. La captura histórica de workspace debe corresponder al identificador de raíz; una entrega parcial nunca implica borrados. Modo selectivo, recuperación de todos los archivos conservando extras y modo exacto de inventario con eliminación manual de extras admitidos, preservando exclusiones históricas y vigentes.
- Antes de preparar el ZIP, comprobar que no cambió el inventario, capturar respaldo previo con contenido y verificar bytes históricos que se exportan. Rechazar conflictos de rutas, entregas pendientes y cambios de raíz o exclusiones. No copiar, borrar ni ejecutar archivos desde Pairtial Focus.
- Conservar plan, identificador de fuente y respaldo, fecha y resultado de comprobación. Exportar respaldo previo y paquete con instrucciones; comparar posteriormente todas las rutas admitidas contra el inventario esperado, confirmar explícitamente referencia. Registrar restauración como hecho independiente de entregas y pruebas. No afirmar restauración de permisos, carpetas vacías, secretos, Git, ni validación funcional.
- La comparación y captura no son atómicas; detener ediciones, exportar respaldos fuera de IndexedDB y no reutilizar un paquete histórico sin nueva comparación. Persistencia real y concurrencia entre pestañas pendientes; las operaciones de escritura quedan en fase IV.


## Criterios de aceptación v0.24.3
- Representar entregas, snapshots y restauraciones existentes con identidad estable por tipo e ID, fechas, estados declarados y relaciones explícitas. Bifurcaciones a partir de bases compartidas, sin inferir ascendencia histórica, ramas Git ni estado del código. Validar el vínculo de copia entrante y distinguir referencias ausentes de errores de consulta.
- Canvas navegable con zoom acotado, desplazamiento por barras o arrastre derecho/central, selección, búsqueda y resaltado, inspector de relaciones y acceso a entrega. Permitir verificar y exportar copias a través del motor existente. No mutar historial ni carpeta física.
- Mantener historial agrupado y compatibilidad con datos previos. No se crean ramas experimentales reales; su ejecución depende del agente, Git y restauración física.

## Criterios de aceptación v0.25.0
- Agente Node.js independiente, arranque con raíces absolutas autorizadas explícitamente en terminal, servicio solo loopback, token aleatorio por sesión, validación Host/origen y CORS restringido. Protocolo versionado de lectura; sin comandos ni escrituras. No persistir token.
- Vinculación de raíz por ID estable, con confirmación del inventario. Reutilizar escaneo, hashes, exclusiones, lectura, capturas y verificación previa sin cambiar el formato de persistencia. Mantener selector de navegador como alternativa. Reconexión explícita tras recarga; no migrar automáticamente identidad de snapshots entre proveedores.
- Proteger rutas en servidor, rechazar escapes, enlaces detectables y archivos especiales, limitar tamaños y lecturas, comprobar cambios durante lectura; no prometer aislamiento frente a procesos locales hostiles. Pruebas HTTP y adaptador Node; Chrome/Windows pendientes.


## Criterios de aceptación v0.25.1 — Safe Apply Engine
- Solo agente autorizado explícitamente con `--backup-dir` externo a raíces; mantener modo lectura por defecto. POST autenticado, límites, validación de rutas, integridad de payload y raíz. No eliminar archivos ni ejecutar código.
- Entrega pendiente con snapshot exacto, contexto preparado y referencia vigente; bloquear toda divergencia entre inventario local y referencia. Vista de cambios y confirmación humana antes de guardar captura previa completa; enviar solo archivos nuevos/modificados. Máximo 32 MiB entrantes, 200 MiB de respaldo afectado.
- Antes de escribir, conservar originales afectados verificados y journal en disco, con bloqueo por raíz en carpeta de respaldo. Revalidar precondiciones, escribir mediante temporales, verificar hashes. Mantener bloqueo si falla tras preparar respaldo; no prometer atomicidad, rollback ni recuperación automática.
- Tras respuesta satisfactoria, comprobar inventario completo admitido frente al esperado y registrar recibo de aplicación y snapshot previo. No declarar pruebas superadas. Si hay error o pérdida de respuesta, comprobar disco y respaldo antes de reintentar.
- Pendientes: resolución de conflictos por archivo, recuperación de interrupciones, restauración física automática, coordinación integral de pestañas, integración Chrome/Windows y pruebas de fallos reales. Los respaldos contienen código; custodiar carpeta externa y no publicar ni almacenar en repositorio.


## Criterios de aceptación v0.25.2 — Conflict Resolver
- Comparar la referencia registrada, el inventario local real y el snapshot de entrega sin modificar los originales. Distinguir cambios exclusivamente locales, entrantes, idénticos y conflictos de ambos lados; conservar cambios locales no contradictorios. La referencia no prueba qué código utilizó la IA.
- Mostrar hashes y contenido de los tres estados cuando existe; identificar explícitamente una base no almacenada. Resolver conflictos por archivo mediante conservar local, aceptar entrante o editar manualmente UTF-8 (hasta 512 KiB; ambos archivos existentes y visualizables). No hay fusión automática por fragmentos; archivos binarios admiten conservación o reemplazo.
- No aplicar con conflictos sin resolver, decisiones obsoletas, exclusiones o colisiones del inventario resultante. Volver a capturar y comparar inventario antes de confirmar; conservar respaldo completo y original físico afectado, límites y precondiciones del agente previo. No se eliminan archivos ni se ejecuta código. Si no se necesita escribir, no declarar una nueva aplicación automática.
- Registrar decisiones y hashes del resultado separado del snapshot entrante, guardar copia del workspace resultante y verificar inventario antes de marcar aplicación. No declarar pruebas funcionales. La persistencia conjunta disco/navegador no es atómica; ante errores posteriores a escribir, revisar respaldo y disco antes de reintentar. Recuperación automática y concurrencia externa pendientes.


## Criterios de aceptación v0.25.3 — Implementation Recovery
- Inspeccionar journals y respaldos de la raíz autorizada, distinguir archivos originales, aplicados, divergentes e inaccesibles por hashes reales. No deducir escritura por progreso del journal. Rechazar rutas inseguras, respaldo inválido, propietario activo, lock no atribuible o guard de recuperación existente.
- Recuperación física solo de transacciones interrumpidas con lock verificable, mediante confirmación explícita de plan ligado a huella de inspección. Preservar los bytes aplicados, restaurar originales verificados y retirar únicamente archivos nuevos cuyo hash coincida exactamente con la entrega; conservar otros archivos y directorios. No revertir transacciones completadas sin lock ni restaurar snapshots arbitrarios. No ejecutar comandos. Verificar resultado, guardar journal terminal, liberar lock solo tras verificación. Revalidar precondiciones por archivo; no garantizar atomicidad frente a procesos externos.
- Mantener los registros de entrega y pruebas sin declararlos aplicados/validados por recuperación. Solicitar revisión del inventario. Conservar copias físicas y registrar resultado en el diario. No desbloquear automáticamente locks antiguos, incompletos o recuperación interrumpida; instrucciones offline en agent/README.md. Pruebas HTTP reales en Linux, Windows y pérdida de energía pendientes.


## Criterios de aceptación v0.26.0 — Test Center
- Cada proyecto dispone de un catálogo configurable con tres pruebas iniciales: compilación, pruebas automáticas y validación funcional. Las definiciones tienen ID, revisión, nombre, modalidad manual o comando descriptivo, instrucciones y resultado esperado. Permitir alta, edición, archivo y reactivación; conservar al menos una activa.
- Al registrar una entrega se fijan copias de las definiciones activas; cambios posteriores del catálogo no alteran planes históricos. Todas las pruebas activas son requeridas. Las entregas anteriores conservan sus comprobaciones; al registrar un nuevo intento se preserva el resultado legado sin inventar fecha, instrucciones ni evidencia.
- Solo registrar intentos declarados sobre entregas aplicadas no descartadas. Registrar ID, caso, fecha de registro, estado y evidencia o motivo; conservar los intentos anteriores y proyectar el último resultado en checks. Una nueva declaración invalida verifiedAt. La validación explícita requiere al menos una prueba, todas correctas con evidencia. Los registros históricos dependen de la atribución humana, no prueban por sí solos qué código se ejecutó.
- Mantener la interfaz de versiones y la exportación del contexto; incluir tests/test-records.json con catálogo, planes, intentos y resultados. No se adjuntan binarios ni se ejecutan comandos. Revisar evidencias antes de compartir.
- Persistencia compatible en el store existente. Límites: 40 definiciones, 200 intentos por entrega, 4096 bytes por evidencia, 512 KiB serializados para catálogo y planes por proyecto. No podar historial automáticamente; la cuota total del navegador puede ser inferior. La edición no guardada es temporal.

## Criterios de aceptación v0.26.1 — Command Runner
- Ejecutar únicamente comandos previamente autorizados mediante configuración externa, raíz vinculada, token, revisión de la definición y confirmación humana. Sin shell implícita ni argumentos arbitrarios de la UI. La ejecución usa permisos del usuario y no constituye un sandbox.
- Un comando activo por instancia, exclusión mutua con aplicación y recuperación de esa instancia, bloqueo ante journal pendiente de la raíz, tiempo máximo configurable hasta 120 s, cancelación y captura acotada de stdout/stderr (32 KiB). La cancelación de Windows no garantiza detener descendientes.
- Registrar la procedencia del resultado, ID, revisión de comando, duración, código de salida y coincidencia de inventario antes/después. Solo asociar a última entrega aplicada elegible y sin cambios concurrentes de estado. Código 0 con inventario coincidente indica prueba de comando correcta, no certificación funcional. Cancelación, timeout, error de arranque o inventario no comprobado: pendiente. Extracto de logs de hasta 2000 bytes solo con consentimiento, exportable junto a los registros de prueba.
- No persistir salidas completas en navegador ni agente: hasta 40 ejecuciones recientes en memoria. No inferir asociación de ejecuciones recuperadas tras pérdida de conexión o recarga. Mantener límites de almacenamiento y registros previos.


## Criterios de aceptación v0.26.2 — Evidence Manager
- Registrar evidencias inmutables por proyecto y entrega, opcionalmente vinculadas a un intento existente del plan de pruebas; preservar ID, caso, fecha, título, observación, tipo y procedencia. No modificar estado, validación ni historial de la prueba al adjuntar evidencia. Los aportes humanos no certifican qué código se probó.
- Admitir capturas raster reconocibles por firma, logs, reportes, archivos binarios y observaciones sin archivo. Previsualización de raster mediante imagen y de UTF-8 acotado como texto escapado; no ejecutar HTML, SVG ni otros adjuntos. Descargar archivos como bytes, verificar SHA-256 y tamaño antes de mostrar/exportar.
- Permitir guardar explícitamente la salida disponible de un comando asociado a un intento registrado; conservar su ID y marca de truncamiento, sin asignar logs recuperados sin vínculo. No capturar automáticamente el escritorio ni terminales externas.
- IndexedDB separado con escritura conjunta de metadatos y blobs, IDs únicos, máximo 200 registros, 100 MiB de adjuntos por proyecto, 10 MiB por archivo, 128 KiB de texto previsualizable. Cuota real del navegador puede ser menor. No hay borrado, deduplicación, cifrado ni importación de paquetes en esta versión.
- Exportación explícita por selección filtrada de una entrega: ZIP con manifiesto y archivos, sin modificar el contexto normal. Los adjuntos pueden contener secretos: no realizar envío automático ni asumir que el hash prueba autenticidad. Persistencia real de IndexedDB y UI pendientes de verificación.


## Criterios de aceptación v0.26.3 — Regression Tracker
- Comparar dos entregas aplicadas no descartadas, ordenadas por fecha de aplicación (desempate: orden registrado). Seleccionar base anterior y destino; base sugerida: última anterior con validación declarada o última anterior aplicada. No asumir ascendencia Git ni estado actual del disco.
- Comparar por identidad estable de prueba y revisión fijada, incluyendo contenido de definición. Usar el último intento sin modificar el historial. Identificar regresión, recuperación, éxito en ambas, fallo persistente, pendiente, incorporación, ausencia y no comparabilidad. Excluir coincidencias de IDs posicionales heredados entre entregas. No comparar cambios de criterios, procedencia, revisión de comando ni resultados sin evidencia textual. No inferir causa de fallos ni certificar funcionalidad.
- Mostrar matriz histórica paginada (ocho entregas), revisión y resultado por celda, filtros, búsqueda e inspector del último intento de la base y destino. Consultar adjuntos por proyecto, entrega, caso e intento exactos; verificar bytes al descargar. No considerar ausencia de adjuntos un fallo. No alterar resultados ni evidencias.
- Exportar informe JSON explícito de la comparación seleccionada; incluir comparación predeterminada en el contexto cuando existan dos entregas aplicadas. No adjuntar binarios automáticamente. No introducir nuevas claves de persistencia ni dependencias.


## Criterios de aceptación v0.27.0 — Requirements Registry
- Registro independiente por proyecto dentro de `Workspace.requirements`, IDs estables REQ-xxx no reutilizados, historial de revisiones, archivado sin borrado y reactivación. Las ediciones exigen revisión vigente; una edición idéntica no genera otra revisión.
- Título, descripción, criterios observables, prioridad y estado declarado (planificado, en desarrollo, implementado). No se permite declarar implementación sin criterios; no existe estado de verificación automática.
- Extraer candidatos únicamente de IDs explícitos en tablas Markdown simples, encabezados y listas; ignorar bloques de código y secciones generadas; excluir IDs repetidos. Selección y confirmación humana, sin sobrescribir requisitos existentes ni inferir criterios. Reservar IDs observados para evitar colisiones al crear manualmente. Detectar cambios/ausencia/duplicados del texto de origen sin sincronizar automáticamente.
- Vincular entregas existentes del mismo workspace, archivos con ruta y hash de inventario confirmado, y casos de prueba con ID de entrega y revisión histórica. Conservar vínculos históricos a archivos ausentes; no interpretar un vínculo como prueba de cobertura.
- Buscar, filtrar, editar y consultar revisiones en una sección Requisitos; acceso a las entregas vinculadas. Exportar `requirements/registry.json` si hay registros, con revisiones y vínculos; revisar antes de compartir. No reescribir documentos maestros ni validar requisitos automáticamente.
- Hasta 500 requisitos, 40 vínculos de cada tipo por revisión y 768 KiB de registro serializado por proyecto; la cuota real de localStorage puede ser inferior. Borradores temporales; sin transacción entre pestañas ni migración de persistencia.


## Criterios de aceptación v0.27.1 — Capability Map
- Crear capacidades y subcapacidades explícitas con título, descripción, ID estable, revisiones y archivado. Cambiar padre y dependencias sin perder historia. Impedir ciclos de la jerarquía y ciclos de dependencias independientemente; una relación de agrupación no implica prerrequisito. Referencias a capacidades activas del mismo workspace; bloquear archivo de capacidades con hijos o dependientes activos y validar reactivación.
- Asociar requisitos existentes del mismo proyecto. Conservar vínculos históricos a requisitos archivados sin añadir otros nuevos archivados. Mostrar requisitos ausentes/archivados y deduplicar requisitos activos por subárbol; no contar prerrequisitos como descendientes ni inferir resultados de pruebas. Sin requisitos activos no se declara implementación. El avance es declarado, no cobertura verificada.
- Canvas navegable con zoom, arrastre, ajuste, expansión/contracción, búsqueda, inspector, dependencias diferenciadas y edición explícita. Exportar mapa con revisiones y resúmenes declarados en el contexto cuando existan capacidades. Mantener compatibilidad con workspaces sin mapa, no modificar archivos fuente o documentos.
- Presupuesto de 300 capacidades, 512 KiB serializados, 80 requisitos y 40 dependencias directos por revisión, sujeto a cuota global. Validación del motor y sintaxis ejecutadas; navegador, build completo, persistencia y usabilidad pendientes. No incluye generación automática de jerarquías, cobertura ni análisis causal.


## Criterios de aceptación v0.27.2 — Coverage Matrix
- Mostrar requisitos vigentes con estado declarado separado de coincidencia de archivos por ruta/hash en la referencia registrada, vínculo explícito a entrega aplicada y resultados de intentos de la revisión exacta de prueba en dicha entrega. No reutilizar resultados de otras entregas, ni tratar pruebas heredadas sin intento como acreditadas. Mostrar fallos, pendientes, ausencia e incompatibilidad. No inferir cobertura de líneas o funcionamiento semántico.
- Respaldo registrado requiere criterios, declaración de implementación, fuente consistente cuando importada, archivos coincidentes, entrega vinculada y todos los intentos asociados de la entrega correctos con nota; no afirmar actualidad tras restauración, escaneo posterior, referencia pendiente o selección histórica. La referencia no es un escaneo del disco en vivo.
- Consultar metadatos de evidencias exactas por proyecto/entrega/caso/intento, comprobar jobId si proviene del agente. Mostrar estado desconocido si no se consulta IndexedDB. Verificación individual de integridad a petición, no alterar resultados. Separar metadatos de bytes; contexto sin adjuntos ni consulta de IDB, informe explícito de cobertura documental.
- Búsqueda, filtros, paginación, inspector y resumen por capacidades sin duplicar requisitos ni incluir dependencias como descendientes. No modificar store, definiciones, archivos ni documentos; UI y persistencia real pendientes de pruebas integrales.


## Criterios de aceptación v0.27.3 — Architecture Synchronizer
- Comparar rutas exactas, tamaños y SHA-256 del inventario registrado con el último bloque arquitectónico revisado. No inferir renombres ni comparar como altas/bajas ámbitos distintos. Una referencia inexistente no equivale a un inventario vacío.
- Detectar referencias explícitas a archivos/directorios en Markdown sin ejecutar código ni deducir responsabilidades; distinguir exclusiones y ausencia de referencia. Permitir escaneo explícito de solo lectura, sin sustituir automáticamente el inventario.
- Previsualizar y aprobar una propuesta limitada al bloque revisado, sin alterar texto manual; rechazar propuestas obsoletas, bloque inválido, referencia pendiente de revisión y documentos fuera de límites. Guardar nueva revisión con invalidación de revisión de contexto, conservando historial.
- Exportar informe JSON de referencia independiente y en contexto; no incluir bytes de código ni credenciales de sesión. La comprobación física no acredita comportamiento ni constituye escaneo atómico.

## Criterios de aceptación v0.28.0 — Git Integration
El usuario puede activar explícitamente Git en el agente con ejecutable autorizado, consultar únicamente repositorios vinculados y distinguir rama actual, HEAD separado, repositorio vacío, ramas locales, padres de commits y cambios preparados/no preparados/no seguidos. La interfaz no envía comandos arbitrarios ni realiza operaciones de escritura Git. La importación a estadísticas es explícita, deduplicada por hash. Los límites y errores se presentan sin inventar resultados; rutas protegidas se ocultan del estado. Los datos de Git no acreditan pruebas ni cobertura de archivos. La lectura es acotada y no atómica, solo para repositorios de confianza.

## Criterios de aceptación v0.28.1 — Git Operations
- Lectura por defecto; escritura Git requiere `--git-write yes`, ejecutable y carpeta de respaldos autorizados.
- Previsualización y confirmación obligatorias; comprobar huella del estado e índice y contenido seleccionado antes de ejecutar. No recibir argumentos arbitrarios.
- Stage solo archivos regulares nuevos/modificados (hasta 100 rutas), unstage requiere HEAD, commit de todo el índice con mensaje de hasta 1000 caracteres, rama local desde HEAD, switch solo árbol limpio y destino válido sin cambios protegidos.
- Bloquear estado de recuperación pendiente, operaciones concurrentes del agente, conflictos, HEAD separado, índices especiales y repositorios incompatibles; revisar referencia después de switch.
- No prometer rollback Git, atomicidad con procesos externos ni publicación remota. El recibo es temporal; consultar Git tras un error antes de reintentar.


## Criterios de aceptación v0.28.2 — AI Context Builder
- Crear paquete independiente con objetivo, selección explícita de capacidades/requisitos vigentes y código, documentos y registros opcionales. No ampliar dependencias semánticas ni seleccionar automáticamente fuentes. Deduplicar requisitos de subárboles.
- Leer solo texto UTF-8 seleccionado de referencia vinculada y revisada, comprobar tamaño/hash con inventario y bytes exportados, rechazar rutas excluidas, cambios y excesos. Máximo 80 archivos, 512 KiB por archivo, 8 MiB de contenido.
- Exportar TASK.md, manifiesto con hashes, requisitos y estados de entregas relacionados, documentos elegidos, pruebas vinculadas y regresiones históricas filtradas y/o commits registrados si se autorizan. No acreditar funcionamiento actual ni incluir automáticamente notas de pruebas, logs o adjuntos.
- Revisar cada entrada antes de autorizar descarga, invalidar propuesta si cambia la selección o referencia registrada, preservar bytes de la captura. No persistir borradores ni enviar datos a servicios externos. Advertir posibles secretos en el contenido seleccionado; no prometer escaneo semántico ni captura atómica. Mantener exportador completo anterior.


## Criterios de aceptación v0.28.3 — Pairtial Delivery Protocol
- Emitir contexto con UUID de correlación e instrucciones de respuesta; contrato v1 documentado, manifiesto reservado y payload bajo files/.
- Detectar ZIP o carpeta estructurados, comprobar proyecto, ID externo no repetido, esquema estricto, archivos exactos, rutas/exclusiones, límites y hashes previos/nuevos contra referencia registrada. Rechazar manifiestos inválidos sin fallback; impedir remapeo de rutas.
- Revalidar base y payload al registrar, conservar snapshot entrante sin envoltura y recibo de manifiesto; permitir inspección posterior. No aplicar archivos ni ejecutar comandos sin autorización del flujo anterior.
- Mantener pruebas, requisitos y commit como declaraciones del remitente, sin automatizar validación ni vínculos. Correlación declarada sin autenticación de solicitud. Mantener importador tradicional y exportador completo.


## Criterios de aceptación v0.29.0 — Development Event Engine
- Presentar acontecimientos de un único proyecto con identificadores estables, fechas originales o desconocidas, tipo y procedencia; no estimar fechas ni crear conexiones por mera cercanía temporal.
- Conservar los intentos registrados, distinguir pruebas humanas de resultados del agente y metadatos de adjuntos de contenido verificado; no considerar fecha de autor Git como tiempo trabajado.
- Exponer fuentes ausentes y referencias no resueltas, permitir filtros, paginación, inspección, navegación y exportación JSON explícita.
- Registrar solo metadatos de paquetes preparados para descarga y correlacionar por ID/proyecto declarado, sin inferir envío ni autenticidad. Límite 1000 recibos por proyecto sin descarte automático.
- Reconocer el carácter de proyección no inmutable; no atribuir causas ni afirmar que se han registrado todas las operaciones del agente o Git. No modificar código ni los tres documentos del usuario al consultar eventos.

## Criterios de aceptación v0.29.1 — Development Analytics
- Ventanas de días UTC con límites explícitos; excluir fechas desconocidas e indicar fuentes no disponibles.
- Contar intentos concluyentes por separado de pendientes; no duplicar comandos. No producir tasas o medianas sin muestras.
- Comparar regresiones exclusivamente entre base registrada y entrega aplicada posterior; distinguir criterios incompatibles.
- No inferir tiempo de trabajo a partir de latencias; exportar agregados y datos diarios sin código, logs ni adjuntos.


## Criterios de aceptación v0.29.2 — Sense Development
- Proyectar recomendaciones deterministas por proyecto, ordenadas por prioridad y con fundamento, referencias y acción de navegación; sin modificar las fuentes ni automatizar acciones.
- Distinguir contexto incompleto, inventario pendiente, entregas recibidas, pruebas vigentes, regresiones por padre explícito, validación pendiente, arquitectura registrada, requisitos y prerrequisitos declarados. No presentar pruebas históricas como vigentes tras restauración, reescaneo o revisión pendiente.
- Mostrar análisis parcial cuando una fuente no pueda procesarse; no interpretar ausencia de hallazgos como garantía de funcionamiento. No inferir causalidad ni medir productividad.
- Conservar la burbuja de sesiones y añadir acceso contextual a Sense del proyecto. Permitir filtros y exportación explícita de recomendaciones; los títulos y referencias pueden contener información sensible. No enviar datos a IA.


## Criterios de aceptación v0.29.3 — Causal Development Model
- Comparar únicamente entregas aplicadas con padre explícito anterior, definiciones compatibles y resultados concluyentes; no inferir ascendencia ni modificar registros.
- Separar observaciones compatibles de comparaciones temporalmente ambiguas por fechas, aplicaciones y restauraciones registradas; no confundir asociación con causalidad. Mantener la procedencia humana o del agente y advertir fuentes parciales.
- Vincular sucesivas transiciones solo por identidad de entrega, caso e intento exacto; navegar a los eventos y evidencias disponibles, sin afirmar integridad de adjuntos.
- Proponer archivos para inspección solo con vínculos explícitos de requisito, entrega, caso/revisión y hash coincidente. Distinguir cambios entrantes de decisiones de resolución. Excluir candidatos ante ambigüedad.
- Exportar reporte bajo decisión humana sin código, logs ni bytes de adjuntos. No ejecutar operaciones ni declarar estabilidad del software.


## v0.30.0 — Criterios de ZIP Development Studio
- REQ-004/006: seleccionar o arrastrar un único ZIP; escaneo de raíz vinculada y análisis de cambios sin solicitar datos de versión, intención o destino en texto. Solo se requiere elección contextual si el mapeo es ambiguo. Mostrar destinos reales, exclusiones y diferencias; nunca eliminar ausencias. Un único botón de aplicación centrado autoriza respaldo y escritura, sujeto a precondiciones, verificación y recuperación existentes.
- REQ-002/005: generar identificador interno y descripción objetiva si no hay manifiesto; no afirmar número semántico, funcionalidad ni resultado de pruebas que no estén acreditados. Mantener contexto como consulta/revisión, no requisito del ZIP. Conservar historial y copia entrante incluso si no se completa la aplicación. El manifiesto del protocolo v1 mantiene sus datos declarados y comprobaciones.
- REQ-007: la ejecución automática individual de tests se reserva para v0.30.1; no simular resultados. La navegación posterior selecciona la entrega aplicada exacta. No ejecutar código recibido sin entorno/runner autorizado.
- REQ-010: el proceso informa fases efectivamente alcanzadas, no porcentajes ficticios. El agente no modifica el comportamiento de respaldo ni los límites existentes. No se requiere escribir el motivo de descarte; se registra la acción explícita y se exige revisión de inventario.
- Restricción de UX acordada: no formularios administrativos en el recorrido de implementación. Los motores y datos anteriores se preservan; los editores administrativos históricos fuera de Desarrollo se migrarán en las fases siguientes.


## v0.30.1 — Criterios de Automatic Test Execution
- Después de aplicar y comprobar un ZIP, ejecutar automáticamente una única suite autorizada externamente por raíz, sin solicitar un formulario. Si no hay suite autorizada o hay más de una, bloquear la ejecución, no la aplicación. No ejecutar comandos definidos por el ZIP. Revisar código y configuración de confianza: el agente no aísla el proceso.
- Detectar rutas de pruebas nuevas y modificadas como información orientativa; el runner autorizado controla alcance y descubrimiento. Adaptador inicial Node 22+ `node:test`, con eventos estructurados y reporte final. No equiparar logs, archivos o aserciones informales con casos de prueba. Mostrar las tarjetas conforme a los eventos observados; no fabricar una lista completa ni progreso anticipado.
- Aprobar solo una suite no vacía con resultados individuales reconciliados, todos correctos, salida 0 e inventario coincidente. Fallos concluyentes se distinguen de omisiones, interrupciones, datos incompletos y cambios de referencia. Registrar resumen de cada intento; no declarar validación humana ni publicar commits. Reintentos explícitos; cancelar mediante agente y consultar estado real si hay pérdida de conexión. Límites: 2000 tarjetas, 20000 eventos, timeout máximo 120 s, resumen de 40 intentos por entrega y 512 KiB por proyecto. La ejecución no es atómica ni aislada. Otros runners y diagnóstico independiente pendientes.

## v0.30.2 — Diagnosis & Commit
- Tras persistir el reporte, sustituir el mosaico por un diagnóstico de conteos reales, sin formularios de documentación. Mantener acceso a los resultados y reintento contextual.
- Solo habilitar commit directo con suite completa superada, inventario y raíz coincidentes, entrega actual, Git autorizado y cambios exclusivamente de la entrega. Verificar propuesta y confirmar acción local. No auto-push; no atribuir funcionalidades inferidas.
- Guardar el hash real de commit y el job asociado. No acreditar User Test con pruebas automáticas ni con commit. La sesión humana se implementará en v0.30.3.

## v0.30.3 — User Test Studio
- Desde diagnóstico completo, iniciar sesión humana automáticamente tras comprobación de referencia física y huella de la suite. No solicitar campos de documentación. Reanudar sesión vigente; preservar intentos previos. No acreditar aprobación humana por ejecución técnica ni por commit.
- Ofrecer ejecución externa o comando opt-in `user-test` autorizado por raíz, con enlaces HTTP(S) loopback detectados, salida del proceso y cancelación. No ejecutar comandos del ZIP. No incrustar app de origen no confiable ni asumir disponibilidad. Límite de proceso actual 120 s; sesión humana puede durar más con lanzamiento externo.
- Registrar anotaciones con timestamp y adjuntos de imagen mediante Evidence Manager; exportar sesión explícitamente. Aprobar o solicitar correcciones tras verificar inventario vigente; correcciones requieren nota o evidencia. No publicar ni cerrar versión automáticamente. No incluir texto de notas ni imágenes en exportación general sin selección explícita.


## v0.30.4 — Automatic Versioning
- Tras aprobar User Test de la última suite completa, con huella vigente, cerrar automáticamente sin campos adicionales. Conservar etiqueta declarada o identificador secuencial de entrega. Bloquear cierre si existen cambios en el inventario, referencias obsoletas, evidencias vinculadas ausentes o procesos activos del agente.
- Guardar snapshot definitivo verificable de archivos admitidos y un recibo histórico por ejecución; reintentar sin duplicar. Mantener resultados, sesiones, notas y referencias de evidencias originales; incluir commit solo cuando corresponde al mismo job. Sin push ni declaración automática de estabilidad ni modificación de validación manual heredada.
- Generar registro en historial, documentación de progreso y acontecimientos; exportar snapshot y documentos vigentes. Preservar contenido humano de los tres documentos y no inventar especificaciones. No escribir documentos en la carpeta física del proyecto. Los cierres históricos no acreditan el estado actual.


## v0.31.0 — Agent Development Studio
- La pestaña Desarrollo permite seleccionar ZIP Development o Agent Development sin exigir formularios de configuración por implementación. Una intención de texto y una referencia vinculada y comprobada generan una solicitud identificada descargable.
- Se admite intercambio local de solicitudes y lotes JSON con agentes externos propios; el esquema v1 valida identidad, secuencia, tamaño, dependencias y estados. Los resultados declarados nunca constituyen pruebas verificadas. No hay ejecución de agentes ni conexión remota en esta versión.
- Historial persistente por proyecto, máximo 40 solicitudes y 256 KiB; reexportación solo si la referencia permanece vigente, reimportación idempotente y cierre local explícito. ZIP de retorno correlacionable por contextId y proyecto, sujeto a las protecciones previas. Véase AGENT_DEVELOPMENT_PROTOCOL.md.

## v0.31.1 — Technical Planning & Decision Engine
- Aceptar propuestas técnicas JSON vinculadas a una solicitud y huella de referencia; comprobar acciones de creación/modificación, rutas protegidas, colisiones, criterios de prueba, alternativas y límites. Conservar hasta ocho revisiones consecutivas antes de la aprobación.
- Mostrar estrategia, archivos, criterios y decisiones en tarjetas; no solicitar metadatos ni selección manual de rutas. Una opción explícita por decisión; si no existen decisiones, basta aprobar la estrategia.
- Reinspeccionar la carpeta y la revisión antes de aprobar; guardar hash, opciones y fecha en comprobante exportable. Solicitudes nuevas bloquean eventos Engineer/Quality sin aprobación previa; solicitudes históricas conservan el protocolo anterior.
- No ejecutar agentes, verificar la verdad de la especificación ni imponer todavía el alcance a los ZIP recibidos. Las pruebas previstas no son resultados.

## v0.31.2 — Creación de proyectos gestionados
- REQ-03120: nombre como único texto de identidad obligatorio; origen prominente; selección compatible de tecnologías e identidad visual por manipulación directa. No exigir documentos, objetivos ni fechas para crear o activar un proyecto gestionado.
- REQ-03121: crear físicamente un repositorio en almacenamiento exclusivo autorizado por el agente. Rechazar nombres inválidos, colisiones, rutas protegidas, cambios de raíz y archivos de importación inconsistentes. No solicitar carpeta externa.
- REQ-03122: para origen nuevo ejecutar npm create vite@latest con plantilla enumerada, no interactivo y sin instalación inmediata; para origen existente importar ZIP verificado sin ejecutar código entrante. Inicializar Git local sin publicar.
- REQ-03123: mostrar inventario observado, detectar tecnologías de manifiestos y rutas, vincular referencia automáticamente y abrir página de proyecto. Preservar claves de persistencia y proyectos anteriores.
- Alcance parcial: no instalación de dependencias ni ejecución inicial, no recuperación automática de ficha si se pierde respuesta o almacenamiento, no creación de stacks no Vite desde cero. Validación real de Windows y navegador pendiente.

## v0.31.2-hotfix.1 — Continuidad de creación
- La generación y modificación de repositorios gestionados y respaldos no debe activar la vigilancia de código fuente de Glass.
- Si se interrumpe el registro, se ofrecerá recuperar un repositorio gestionado autorizado sin ficha, sin sobrescribir archivos ni duplicar una raíz ya registrada. No se guardarán credenciales en localStorage.
- La recuperación reconstruye la ficha desde el inventario; no garantiza recuperar la personalización visual que quedó sin guardar.


## v0.32.0 — Glass Desktop Foundation
- REQ-03200: alojar la interfaz compilada en una ventana Electron, con origen estable, rutas SPA y perfil de usuario propio. Mantener el modo web y las interfaces/motores previos; identidad visual Pearl sin rediseño general hasta v0.33.0.
- REQ-03201: iniciar el motor existente con el ciclo de vida del escritorio; conexión automática antes de hidratar la app, token aleatorio solo en main, IPC con origen/frame y métodos/rutas permitidos. Electron no sustituye Node al ejecutar npm ni comandos autorizados. Los permisos, comprobantes, protección de rutas y confirmaciones del motor se conservan. No mostrar entradas de token en modo escritorio.
- REQ-03202: preservar los repositorios y respaldos en sus ubicaciones actuales, recuperar IDs sin moverlos, aceptar configuración local explícita para raíces externas y comandos. No ejecutar simultáneamente CLI y escritorio sobre el mismo almacenamiento.
- REQ-03203: separar perfiles web y escritorio, transferir explícitamente claves de estado conocidas y tres bases de IndexedDB con blobs verificados; destino vacío, límite 256 MiB y 100000 registros, marcador de interrupción, sin borrar el original ni transferir credenciales o handles. No es un backup universal ni una transacción entre almacenes; el usuario conserva el archivo original.
- REQ-03204: aplicación con sandbox del renderer, contexto aislado, CSP, protocolo propio acotado a dist, navegación externa denegada, enlaces de preview loopback externos, instancia única y cierre normal protegido durante actividad del motor. El motor interno sigue siendo HTTP local autenticado; el puente nativo directo completo se reserva para v0.32.1. No se garantiza seguridad de código ejecutado por comandos opt-in.
- Criterios pendientes de aceptación real: instalar Electron y dependencias, compilar, probar primera apertura y migración desde un perfil web de prueba, generar Vite, aplicar ZIP, ejecutar tests, recuperar, persistir y cerrar/reabrir en Windows. No hay instalador, no se han comprobado los permisos de carpeta nativos, no hay migración automática ni fusión. El gestor integral de herramientas se abordará en v0.32.2.

## Criterio de compilación v0.32.0-hotfix.1
- Mantener `erasableSyntaxOnly`, `noUnusedLocals` y `noUnusedParameters`. Corregir los seis diagnósticos reportados por Windows sin suprimir el chequeo de tipos. Contexto documental opcional en el resumen; contrato de preferencias del planificador conservado.
- Aceptación pendiente: `npm run build` con dependencias fijadas y apertura Electron real. Regresión Node: 46 suites, 485 comprobaciones correctas en el entorno de prueba.


## v0.32.1 — Requisitos Native Bridge y experiencia visual
- NB-01: escritorio sin HTTP escuchando, credenciales manuales ni acceso genérico a IPC. Reutilizar handler y autorización de operaciones; conservar web HTTP. Los reintentos no deben duplicar escrituras. Comprobado en motor Node; IPC Electron pendiente.
- NB-02: iniciar Electron sin variables incompatibles heredadas, sin modificar configuración del usuario. Recuperar arranque del motor mediante reintento explícito si falló. Prueba del entorno hijo realizada; Windows pendiente.
- NB-03: seleccionar ZIP nativo autorizado por usuario, máximo 100 MiB, mantener drag/drop, verificar rutas y contenido en motor previo. Cancelar no cambia el proyecto.
- NB-04: probar aplicación web local de confianza dentro de una superficie nativa separada, sin APIs privilegiadas del Studio, sesión no persistente y limitación de navegación y solicitudes al origen local elegido. No ejecutar código automáticamente; el proceso local debe existir o iniciarse por comando previamente autorizado. Servicios externos no admitidos en esta vista inicial, con alternativa externa existente. La restricción de navegador no convierte la ejecución del servidor en un sandbox.
- NB-05: capturas PNG reales vinculadas a la sesión/entrega, máximo 10 MiB y límites de evidencia preexistentes. Mostrar miniaturas de contenido verificado y comparar con una captura anterior aprobada cuando exista, usando arrastre y control de rango accesible. Si no hay evidencia, no generar una imagen ficticia. No afirmar equivalencia visual ni detectar diferencias de estilo automáticamente.
- Criterio de aceptación pendiente en Windows: ejecutar npm run desktop, sin limpiar variables manualmente; abrir/recuperar proyecto, elegir ZIP, probar URL local en User Test, capturar, comprobar persistencia tras reinicio y comparación de dos builds. Las pruebas de lógica no sustituyen esta aceptación.


## v0.32.2 — Requisitos Environment Manager
- ENV-01: consultar versión real de Node/npm/Git con ejecutables detectados al inicio. Si faltan o no responden a la comprobación, no declarar disponibilidad. Argumentos fijos y timeout, sin ejecución de scripts del proyecto ni cambios globales de entorno.
- ENV-02: a partir de ID de raíz autorizado, detectar configuración de proyecto y tecnologías declaradas, gestores y lockfiles. No admitir rutas proporcionadas por el renderer. No seguir enlaces ni leer manifiestos de más de 256 KiB; verificar identidad y hash. Inventariar presencia física de un máximo de 200 bibliotecas directas, sin afirmar que están instaladas correctamente. Dependencias enlazadas, monorepos, gestores alternativos y configuraciones ambiguas requieren revisión. Godot, Rust, Python y HTML solo reconocidos por marcadores.
- ENV-03: presentar el estado en lenguaje accesible y permitir actualización; detalles de versiones, scripts detectados, bibliotecas y autorización de arranque opcionales. Ningún diagnóstico habilita ejecución de código sin consentimiento/autorización ni bloquea por sí mismo el flujo ZIP. No guardar el resultado como evidencia de una build validada.
- ENV-04: la vista nativa existente puede probar anchos adaptables de escritorio, tablet y móvil, con captura real según la superficie visible. No afirmar emulación de dispositivo físico ni disponibilidad de servicios externos.
- Aceptación Windows pendiente: abrir Glass, consultar herramientas, comprobar proyecto autorizado con y sin dependencias, refrescar después de cambios, probar una URL local de confianza en tres tamaños y capturar una build. Mantener las operaciones previas de User Test, ZIP, Git y respaldos. Instalación automática, comprobación de compatibilidad y ejecución gestionada quedan para Build Preparation.

## v0.32.3 — Requisitos Managed Repositories
- Actualizar el catálogo en Proyectos sin reiniciar ni solicitar un token en escritorio. Mantener autorizaciones externas. No publicar un catálogo vacío si falla la inspección.
- Solo admitir repositorios directos gestionados con identidad válida; ignorar staging, enlaces y rutas no autorizadas. No efectuar escaneo recursivo del sistema.
- Separar fichas registradas, repositorios sin ficha, workspaces sin ficha, identidades ausentes y conflictos de vinculación. Nunca reconectar por coincidencia de nombre.
- Recuperación explícita: nueva ficha con inspección del inventario si no existe workspace; si existe uno único con identidad exacta, recrear la ficha con su projectId original. No borrar historial ni modificar archivos. La identidad visual original de una ficha desaparecida no se reconstruye automáticamente.
- La pérdida completa del perfil requiere copia previa o recuperación como proyecto nuevo; la presencia de archivos no implica recuperar historial perdido. Probar reinicio, restauración y vista real en Windows antes de declarar estable.

## v0.33.0 — Identidad y navegación

- Cinco espacios creativos y Developer Tools accesibles por teclado, con estado de ruta activo y vista compacta.
- Mantener rutas anteriores y acceso a entregas, pruebas, historial y transferencia de perfil.
- No presentar ilustraciones como capturas ni funciones futuras como implementadas.
- Validación pendiente: compilación con dependencias fijadas y prueba visual en Electron Windows.

## v0.33.1 — Project Workspace
La ruta de proyecto sin tab abre playground; overview explícito conserva el resumen. CreativeWorkspace proyecta entregas y evidencias, sin modificar disco ni inferir ejecución. creativeSelection distingue referencia actual, restauración e historial y usa userTestTarget para elegibilidad. UserTestStudio conserva verificaciones físicas y autorización. HoldConfirm exige pulsación continua; no altera contratos de persistencia. La navegación global y el dashboard de constancia permanecen intactos. La ejecución directa incrustada, el autoarranque de proyectos y el destino GitHub corresponden a versiones posteriores. El diseño anti-formularios exige tarjetas visuales y confirmación sostenida para decisiones importantes; no se cambia diseño sin aprobación.

## v0.33.2 — Application Viewer

- Lienzo nativo integrado en Project Workspace, comandos `user-test` autorizados, inicio, parada, recuperación, recarga, encuadres PC/tablet/móvil y captura real.
- No se cambia el dashboard general, menú (salvo número de versión), Pearl ni las aprobaciones. Las capturas se asocian a la build solo si el proceso fue iniciado desde su referencia comprobada y se vuelve a verificar el inventario. Los procesos recuperados sin procedencia no generan evidencia de build.
- Vista aislada de Electron, solo origen local; se oculta fuera del área visible. Cerrar el visor conserva el proceso hasta detenerlo o vencer el límite de 120 s. No hay ejecución de builds históricas ni emulación móvil.
- La evaluación humana conserva sus requisitos previos; ejecutar o capturar no equivale a aprobar. Siguiente: v0.33.3 Project Creation.

## v0.33.3 — Project Creation
Selector de cuatro tarjetas visuales (GitHub informativo hasta 0.34.3), creación Vite, importación ZIP, registro de raíces locales previamente autorizadas sin copiar archivos. Confirmación HoldConfirm y navegación directa al Workspace. Referencia inicial sin entrega: visor local, lanzamiento único en memoria tras confirmación si existe user-test autorizado y la referencia coincide. Sin aprobación automática, sin evidencias de entrega inicial ficticias. No se instala software ni se ejecutan scripts importados sin autorización; la preparación automática se abordará en 0.34.1. El límite de 120 s se conserva. Dashboard, menú y Pearl global intactos salvo indicador de versión.


## v0.34.0 — Build Playground

- Nueva build abre el importador ZIP dentro del Workspace, sin cambiar la ruta a Desarrollo. Se reutiliza una única instancia del motor existente de entregas.
- Selector visual aprobado: ilustración vectorial, arrastre o selector nativo, feedback de arrastre, resumen de cambios y diferencias desplegables.
- Confirmación sostenida antes de escribir; verificación de referencia, protocolo, rutas, límites, respaldo, hashes y registro existentes. Se comprueban procesos activos del agente antes de registrar y aplicar desde Playground.
- La aplicación escribe en la raíz local vinculada tras la autorización; no es una build aislada ni un sandbox. No equivale a aceptación humana ni realiza commit/push automático.
- Suite autorizada existente, regreso al visor de la entrega aplicada; si no hay suite configurada el usuario puede regresar igualmente. No hay instalación automática ni lanzamiento nuevo automático en esta versión.
- Dashboard, sidebar (salvo versión), Pearl y pantallas ajenas conservados. Siguiente: v0.34.1 preparación automática y pruebas.


## v0.34.1 — Automatic Build Preparation

Tras aplicar el ZIP con HoldConfirm, el Workspace verifica la referencia física y la copia de respaldo, detecta manifiestos/lockfiles modificados, ejecuta `dependency-install` solo si hay cambios y existe autorización externa, y ejecuta la única suite `node-test` autorizada. Reutiliza automaticTarget, automaticResult, saveAutomaticResult y el fingerprint existente. Si la suite completa pasa y el inventario no cambia, transfiere un ticket efímero de una sola ejecución al Application Viewer, vinculado a la referencia y revisión del comando `user-test`. No se acepta ni se integra automáticamente una build. La detección no comprueba presencia de dependencias excluidas (node_modules), ni descubre comandos arbitrarios; los comandos conservan el límite 120 s y no son sandbox. Una instalación que modifique archivos inventariados bloquea el flujo hasta revisar la referencia. Fallos/cancelación no revierten la escritura ya autorizada. El inicio del visor puede fallar después de preparar la build; se muestran errores existentes. Dashboard, menú (salvo versión) y Pearl global intactos. Siguiente: v0.34.2 evaluación humana.

## v0.34.2 — Human Evaluation

- Tarjetas visuales Conservar, Mejorar y Descartar en User Test desde el Workspace; confirmación sostenida existente para aceptar o solicitar descarte.
- Reutiliza sesiones, capturas, observaciones y cierre local; instrucciones de corrección TXT y exportación ZIP de evidencias existente. No realiza operaciones Git remotas.
- Descarte solicitado es un estado persistente separado de restauración física. Se verifica el snapshot previo exacto, raíz, exclusiones y contenidos; se utiliza el motor de restauración manual con inventario exacto, comprobación de procesos y hashes. No se borran archivos automáticamente.
- Se conserva el dashboard, Pearl global y menú salvo versión. La evaluación requiere suite completa vigente y detener procesos antes de cerrar. Validación Electron y compilación completa pendientes. Siguiente: v0.34.3 GitHub Integration.

## v0.34.3 — GitHub Integration (parcial)
Selector visual de destino al cerrar una build aprobada: rama actual, nueva alternativa, rama local existente con idéntico HEAD, o snapshot local. HoldConfirm autoriza commit local. La previsualización verifica la suite vigente, el inventario, rutas de la entrega y hashes; el agente bloquea cambios ajenos, índice previamente preparado y ramas divergentes. Registra hash y rama por suite, exportables en contexto. Si falla tras cambiar rama o preparar índice, no hay rollback automático: inspeccionar Git antes de repetir. No hay OAuth, clon remoto, push automático ni resolución de divergencias; publicación manual tras revisar origin y credenciales. Conserva dashboard, Pearl y menú salvo versión. Siguiente: v0.35.0 Build Gallery. Validación Electron pendiente.

## v0.35.0 — Build Gallery
- Fase IV, primera implementación. Galería interna desde la tira de versiones del Workspace; navegación de entregas, ampliación de capturas, selección de portada, estados humanos y recibos Git locales. No modifica dashboard, estilos globales ni navegación lateral salvo versión.
- `galleryCovers` es un mapa opcional persistido por proyecto, indexado por ID de entrega; no por etiqueta de versión. `galleryCaptures` filtra proyecto, entrega, tipo y preview; ordena portada primero y luego fecha/ID. Se verifica el blob mediante `readEvidence`; ante captura ausente o corrupta se omite y se utiliza otra evidencia válida, o estado vacío. La galería libera sus object URLs al desmontar; no modifica las evidencias. Se muestra la última decisión humana registrada, no una garantía de vigencia técnica. Un descarte solicitado no equivale a restauración.
- Abrir galería oculta el visualizador sin detener el proceso. Explorar entrega abre el historial técnico existente. Sin ejecutar snapshots históricos, restaurar, alterar Git ni inferir portadas. El estado de GitHub remoto sigue pendiente. El texto anterior del selector de origen GitHub sigue anunciando v0.34.3 y requiere actualizarse con la integración remota.
- Validación: 59/59 suites, incluida prueba de aislamiento, selección persistente a nivel de dominio y sintaxis TSX. Compilación completa bloqueada por tipos de Vite y Node ausentes; Electron y persistencia visual real pendientes. Siguiente: v0.35.1 Timeline interactivo, previa aprobación de diseño.

## v0.35.1 — Interactive Timeline
Modo alternativo de Build Gallery, con selección compartida por ID de entrega, miniaturas verificadas y portada persistida existente. Cabezal desplazable por puntero, rueda horizontal y navegación por teclado (flechas, Home, End). Orden de registro, no orden semántico de versión. Marcadores de evaluación humana y referencias explícitas de rama, restauración o padre no consecutivo; no se inventa genealogía ni se dibuja un grafo Git completo. La exploración no ejecuta ni restaura builds. Dashboard, Pearl global y menú (salvo versión) intactos. No se implementa reproducción automática ni inercia. Siguiente: v0.35.2 Time Travel, previa aprobación.
Validación: 60/60 suites, incluida prueba de dominio y sintaxis TSX; compilación completa bloqueada por tipos vite/client y node ausentes. Interacción real en Electron pendiente.


## v0.35.2 — Time Travel
Desde Build Gallery o Timeline, el usuario elige recuperar una copia histórica o crear una alternativa. Solo se aceptan snapshots de cierre completos vinculados por ID, proyecto, versión y fingerprint; se comprueban todos los bytes SHA-256. La copia se exporta con rutas originales o se importa mediante el motor de repositorios gestionados en una raíz nueva, con inventario posterior exacto, sin sobrescribir la raíz activa ni alterar sus ramas. Ambas opciones crean un proyecto independiente, no una rama del repositorio original. El proyecto nuevo conserva una referencia textual al origen; no hereda sesiones ni aprobaciones. Requiere Git y repositorios gestionados; límite de importación 32 MiB y política de exclusiones existente. Los paquetes y secretos excluidos no se recuperan. Se abre el Workspace pero no se instala ni ejecuta código automáticamente: los comandos requieren autorización específica. Si falla el registro tras crear la raíz, puede recuperarse mediante el catálogo existente. Hotfix de GitOperations incluido. Dashboard, menú salvo versión y estilos globales conservados.


## v0.35.3 — Build Comparison
Comparador de dos entregas por ID, accesible desde Gallery y Timeline. Reutiliza capturas verificadas y sus URLs existentes; permite escoger evidencia por lado y seleccionar otra build. Modos antes, después, deslizador, lado a lado, superposición y mapa RGBA de diferencias. El mapa exige dimensiones idénticas y un máximo de 8 millones de píxeles, no reescala para calcular diferencias; cambios de estado y encuadre pueden producir diferencias sin implicar regresión. Resumen de intención, cambios de entrega, comprobaciones, última suite, decisión humana y recibo Git realmente registrados; no ejecuta dos aplicaciones simultáneamente ni deduce capacidades desde screenshots. No modifica repositorios ni evidencias. Dashboard, Pearl y menú salvo versión conservados. Hotfix GitOperations conservado.
Validación: 62/62 suites, incluidas pruebas de comparación de píxeles, selección e identidad y sintaxis TSX. Compilación bloqueada por tipos vite/client y node ausentes; interacción Canvas y Electron no verificada de extremo a extremo. Siguiente: v0.36.0 Experiment Lab, previa aprobación de diseño.


## v0.36.0 — Save Slots
Experiment Lab 1/4. Acceso desde Project Workspace. Guarda el contenido observado de la carpeta vinculada aunque no coincida con la referencia de build, sin commit ni escritura en el proyecto. Reutiliza Snapshot Storage con metadatos explícitos de Save Slot, deduplicación SHA-256 y segundo escaneo de inventario; rechaza procesos activos del agente y cambios de referencia. No es una captura atómica: detener ediciones externas. Nombre e intención opcionales, tarjetas ilustradas y HoldConfirm. Si el inventario coincide con la build actual, vincula una captura previa verificada como referencia, no como captura nueva del slot. Si no hay evidencia válida, muestra un icono. Recuperación y exportación por Time Travel, en repositorios independientes; no instala ni inicia aplicaciones históricas automáticamente. Límites existentes de snapshots (2500 archivos, 200 MiB total, 50 MiB por archivo) e importación gestionada (32 MiB). No guarda RAM, estado de ejecución, dependencias ni archivos excluidos. Almacenamiento IndexedDB local, exportar copias de seguridad. Dashboard, Pearl, menú salvo versión y galería conservados.
Validación: 63/63 suites, incluida prueba de ámbito, identidad, exportación verificada y sintaxis TSX. Compilación bloqueada por tipos vite/client y node ausentes; persistencia y recuperación desde Electron no probadas de extremo a extremo. Siguiente: v0.36.1 Experimental Variants, previa aprobación.


## v0.36.1 — Experimental Variants
Experiment Lab agrupa proyectos registrados por experimentOrigin (projectId, slotId, createdAt). Reutiliza Time Travel, verificación de snapshots y Managed Repositories para crear copias independientes. Cada alternativa conserva sus propios registros y evidencias; las portadas históricas se identifican como tales. No se fusionan archivos, no se inicia ejecución paralela ni se cambia el proyecto original. Las copias requieren Git y Managed Repositories; mantienen el límite de importación de 32 MiB. Siguiente: v0.36.2 Parallel Experiments, previa aprobación.

## v0.36.2 — Parallel Experiments
Desde Experiment Lab se seleccionan dos variantes del mismo Save Slot y se abren sus Application Viewer independientes. Se reutilizan los controles de inicio, detención, recarga y captura; permite ampliar una vista y solicitar ambas capturas (operaciones independientes, no atómicas). La evaluación se realiza en el Workspace de cada variante, después de detener las ejecuciones. No hay sincronización de gestos ni métricas de CPU/RAM.

El agente permite hasta dos procesos únicamente con solicitud paralela explícita y comandos user-test de Vite autorizados, con host 127.0.0.1, puerto fijo diferente y --strictPort. Comprueba que el puerto esté libre antes de iniciar y reserva raíz y puerto hasta la finalización. No asigna puertos automáticamente ni garantiza que otro proceso externo no tome el puerto después de la comprobación. La vista paralela solo admite la URL anunciada correspondiente al puerto autorizado. Los comandos ordinarios siguen siendo exclusivos; Git, escritura y recuperación permanecen bloqueados durante las ejecuciones. Cada vista Electron conserva su sesión aislada y se limita a su origen. Salir no detiene los procesos; el límite de 120 s permanece. El ejemplo agent/parallel-experiments.example.json muestra dos configuraciones; usar rutas reales y el archivo externo de comandos autorizado, sin sobreescribir autorizaciones existentes. Se necesitan dependencias instaladas y comandos previamente configurados.

Validación: 65/65 suites Node aprobadas, incluida prueba con dos procesos TCP de prueba (no Vite real), puertos repetidos/ocupados, ámbito de raíz y cancelación independiente. Sintaxis TSX comprobada. Compilación bloqueada por tipos vite/client y node ausentes; Electron simultáneo no verificado. Siguiente: v0.36.3 Experiment Selection, previa aprobación.


## v0.36.3 — Experiment Selection
Selección visual de variantes del Save Slot exacto; HoldConfirm prepara un ZIP de cambios de una variante activa aprobada. Comparación de tres inventarios: snapshot de origen verificado, carpeta original actual y captura de la variante. Se conservan cambios exclusivos del original; coincidencias se omiten; conflictos, eliminaciones pendientes, colisiones de rutas y políticas de exclusión incompatibles bloquean exportación. Se comprueban hashes, procesos activos y se repiten escaneos antes de exportar. No se escriben archivos de los proyectos ni se eliminan alternativas. El usuario importa el ZIP manualmente mediante Nueva build (rutas originales, sin prefijo ni recorte) y revisa nuevamente el resultado; el ZIP no bloquea cambios concurrentes posteriores ni garantiza compatibilidad semántica. No hay fusión automática ni registro persistente de ganador.
Validación: 66/66 suites, incluida experiment-selection.cjs. Compilación completa bloqueada por tipos vite/client y node ausentes; Electron pendiente. No se modifican estilos globales ni pantallas ajenas al laboratorio.


## v0.37.0 — Visual Capture & Annotations
Visual Feedback 1/4. Capturar y anotar desde Application Viewer guarda primero la captura real mediante Evidence Manager y abre su copia congelada; también se accede a capturas existentes de la build desde Project Workspace. No detiene el proceso ni altera la imagen original. Selección rectangular por arrastre, marcas numeradas, selección de observaciones, visibilidad y deshacer creación durante la sesión. Coordenadas normalizadas al tamaño de la imagen, persistencia localStorage por proyecto, entrega, evidencia y SHA-256; lectura de imagen verificada por Evidence Manager. Hasta 100 regiones por captura y 2000 caracteres por nota. No cambia evaluaciones humanas existentes ni incluye todavía las marcas en los paquetes User Test; se exportarán en Feedback Package. No hay dibujo libre, flechas, identificación DOM ni sincronización entre ventanas. Los datos permanecen en el perfil local; no se guardan en el repositorio.
Validación: 67/67 suites Node, incluida visual-annotations.cjs (geometría, ámbito, identidad hash, persistencia simulada y sintaxis TSX). npm run build bloqueado por tipos vite/client y node ausentes; arrastre, captura y persistencia en Electron pendientes de validación. Se conserva dashboard, menú salvo versión, Pearl y pantallas ajenas. Siguiente: v0.37.1 Selection & Drawing, previa aprobación.


## v0.37.1 — Selection & Drawing
Visual Feedback 2/4. Se amplía el editor existente con seis herramientas: región rectangular, elipse, lazo poligonal, pincel libre, flecha y texto en región; paleta de seis colores. Modelo vectorial con puntos normalizados (máximo 512 por marca), compatible con las regiones previas. Hasta 100 marcas por captura; notas de 2000 caracteres. Deshacer y rehacer hasta 40 estados durante la sesión, agrupando las ediciones de texto al perder foco. Exportación PNG de la captura original y las marcas visibles mediante Canvas y SVG, máximo 16 millones de píxeles; no modifica la evidencia original. El texto en el lienzo se recorta al área dibujada; la observación completa permanece disponible. No hay edición de vértices, presión de lápiz, selección semántica DOM ni exportación estructurada conjunta de Feedback Package. Se conserva el almacenamiento local existente, sin sincronización entre ventanas.
Validación: 68/68 suites Node aprobadas, incluida selection-drawing.cjs (geometría, seis herramientas, persistencia compatible y sintaxis TSX). npm run build bloqueado por tipos vite/client y node ausentes. No se verificaron los gestos, la composición PNG ni la interfaz real en Electron. Se conserva dashboard, menú salvo versión, Pearl y pantallas ajenas. Siguiente: v0.37.2 Idea Board, previa aprobación de diseño.


## v0.37.2 — Idea Board
Lienzo por proyecto con notas, referencias raster locales, capturas verificadas y anotaciones existentes, conexiones, grupos visuales, arrastre, redimensionado y zoom. Persistencia localStorage con límite de 3,500,000 caracteres por tablero, 80 objetos y 160 conexiones; referencias de hasta 2 MiB. Los grupos son fondos visuales, no contenedores jerárquicos. Las capturas se referencian sin duplicar archivos; las anotaciones se consultan al abrir. No se exporta todavía el tablero en Feedback Package. No se modifican las evidencias originales. Siguiente: v0.37.3 Feedback Package, previa aprobación.

Validación: 69/69 suites Node aprobadas, incluida idea-board.cjs. npm run build bloqueado por los tipos vite/client y node ausentes (TS2688). Interacciones, imágenes y persistencia real en Electron pendientes de validación.


## v0.37.3 — Feedback Package
Visual Feedback 4/4. Acceso desde Project Workspace con tarjetas de inclusión y HoldConfirm. Exporta ZIP local con capturas originales verificadas (formato original), PNG compuesto mediante AnnotationMark/Canvas cuando se incluyen capturas y marcas, anotaciones JSON normalizadas, tablero JSON con conexiones y referencias raster separadas, evaluaciones User Test de la entrega seleccionada, intención y elementos que deben preservarse. La selección de capturas cubre la entrega activa y las capturas referenciadas por el tablero incluido, incluso de otras entregas del mismo proyecto. Sin entrega seleccionada solo se incluyen las capturas del tablero. El contexto técnico (especificación, arquitectura y maestro) es opcional y está desactivado por defecto; no se incluyen código fuente, rutas locales, binding, credenciales ni logs automáticamente. El manifiesto registra categorías, identidad de proyecto/entrega/capturas, advertencias y SHA-256 de cada archivo de contenido (excepto del propio manifiesto). Si una captura requerida no se puede verificar, se bloquea el paquete; no se sustituye por imágenes ficticias. Límite de ZIP 110 MiB y 16 millones de píxeles por composición. La exportación no modifica el repositorio ni envía datos a servicios externos. El usuario debe revisar datos sensibles antes de compartir. No se exporta un render completo del tablero ni se genera código mediante IA. Las evaluaciones se exportan como registros, no como aprobación automática. Las omisiones voluntarias pueden dejar referencias sin imagen; se notifican en el manifiesto.
Validación: 70/70 suites Node aprobadas; feedback-package.cjs comprueba aislamiento, exclusiones, deduplicación de capturas, hashes, ausencia/corrupción de evidencias, ZIP y sintaxis TSX. La prueba usa bytes de ejemplo con firma PNG, no verifica decodificación ni composición real. npm run build bloqueado por TS2688 (tipos vite/client y node ausentes); pendiente validación de Canvas, descarga y Electron.
Roadmap: Visual Feedback entregada 4/4; 24/40 implementaciones originales entregadas, incluyendo parciales (60% de hitos, no de estabilidad). Creative Intelligence queda en pausa para definir un bloque intermedio solicitado por el usuario; no se renumera ni se inventa su alcance.


## v0.37.3 — Discovery navigation
Discovery se incorpora al menú principal, después de Proyectos, con ruta independiente `/discovery` y entrada Pearl provisional. No requiere repositorio ni proyecto. No implementa todavía el laboratorio. Creative Intelligence conserva sus cuatro hitos originales (Smart Repair, Automatic Context, Software Genome, Sense) en pausa hasta aprobar la reorganización.

## v0.38.0 — Build Health (partial)

Unified health diagnostics and lockfile inventory, explicit verification commands, restricted desktop status and JSON export in existing Environment Manager. 71/71 suites passed. Full compilation and Windows GUI acceptance blocked by missing local dependencies; see [Build Health](BUILD_HEALTH.md). Core Reliability remains in progress; Discovery and agents remain deferred.


## v0.38.1 — ZIP Engine Hardening (partial)
- The existing import workflow now supports full-project comparison at root and partial delivery mode. Missing paths are informational and always preserved. Protocol v1 stays partial and unmodified.
- ZIP reads use bounded Blob slices and per-entry DEFLATE streams; the complete compressed archive is not copied into a renderer ArrayBuffer by the parser. Central directory capped at 16 MiB. Validate all local/central headers, data descriptors, overlapping ranges, unsupported flags/types, portable paths and directory/file collisions before inflation; excluded contents are not inflated or CRC-checked.
- Display entry-count progress and allow cancellation during analysis, never during a write transaction. Desktop IPC, protocol unpacking, snapshot retention and Base64 apply still have memory costs.
- Existing 100 MiB archive, 50 MiB per-file, 200 MiB inventory, 2500 entries in inventory and 32 MiB write limits remain. ZIP64, encrypted and multipart archives are unsupported.
- Explicit deletion and individual change selection deferred; no deletion is inferred from omission. Recovery must be verified before destructive writes. Build Health compilation and Windows/Electron validation remain open.

## v0.38.2 — Safe Recovery (partial)

Historical recovery now has an explicit direct action in RestorePanel, using the existing snapshot comparison, HoldConfirm, verified historical bytes, pre-restore workspace snapshot, persistent restore record and referenceNeedsReview marker. The dedicated authenticated `/v1/restore` route uses the existing external-backup transaction and per-file before/after hash checks; a null after hash means an explicitly authorized removal, not an omitted ZIP entry. The regular `/v1/apply` route still rejects deletions. The desktop bridge admits the new route. Completed direct recovery verifies the entire admitted inventory before recording lastRestore; on errors the reference remains pending review. Manual ZIP recovery remains available.

Recovery journals understand a removed file as an absent after state and can recreate its verified original during rollback without overwriting a newly appeared file. Protected paths, stale hashes, ambiguous case, hardlinks, symlinks and file/directory collisions remain blocked. This does not guarantee atomic multi-file replacement or immunity from concurrent external filesystem changes. Stop edits and runtime processes before recovery. Interrupted recovery guards or unknown locks still require manual inspection. Empty directories, permissions of historically missing files, Git history, excluded paths and arbitrary ZIP deletion manifests are not restored automatically. Limits remain 32 MiB incoming writes, 200 MiB original backup, 2500 paths.

Validation: 72/72 existing suites passed, including 13 recovery HTTP cases (real create/replace/remove, stale and protected-path rejection, simulated interrupted restore with rollback, and existing real killed-process test). TSX transpilation syntax checks passed. Full production build blocked by missing vite/client and node type definitions. No Windows/Electron runtime or visual certification. Next: v0.38.3 Persistent History; retain the pending Build Health and ZIP hardening items.


## v0.38.3 — Persistent History (partial)

The existing Transferir datos workspace exports profile format v2, with a SHA-256 digest of the serialized payload (excluding the integrity field) and existing per-blob hashes. Version 1 remains readable without a global integrity guarantee. The allowlist covers the 17 existing static keys and dynamic visual annotation/Idea Board keys; these use their original domain validators and identity checks. Unknown storage keys and origin-bound filesystem handles are excluded. The existing three IndexedDB databases retain their schema. Read-only verification reports version, size, key/row counts, annotation sets and boards. Import remains restricted to an empty desktop destination with an interruption marker; recovery includes the dynamic keys. The pending marker also gates browser boot. Backups are manual and timestamped; no automatic retention, repository/agent backup, full schema migration engine or in-place recovery is implemented. Close other windows and avoid edits during transfer. Limit 256 MiB, with JSON/Base64 memory overhead; checksum is not authentication.

Validation: 72/72 automated suites passed, including 7 profile codec tests. Chromium round-trip harness updated but timed out in this environment; full Vite build blocked by missing vite/client and node types. Electron/Windows and physical profile recovery remain unverified.

## v0.39.0 — Runtime Stability (partial)

Existing command runner supports explicit `mode: "server"` in the external trusted command configuration, restricted to Node `user-test` Vite commands on fixed IPv4 loopback ports with `--strictPort`. Legacy commands remain bounded tasks. The configured timeout is the startup deadline for servers; first TCP success removes that deadline. A recurring bounded TCP probe reports readiness or unavailability; this is not an HTTP health check or proof of process ownership. Fixed-port reservation and preflight are shared with parallel experiments; maximum two explicitly parallel jobs, otherwise exclusive execution. Persistent output retains a bounded recent log. Windows cancellation attempts the system taskkill executable with tree and force flags; failures are exposed and direct child kill is attempted. POSIX group cancellation remains. Viewer reuses authorized port and readiness, offers restart with stop confirmation, inventory recheck and command revision validation, and distinguishes server and task modes. Existing authorized task mechanism accepts absolute Lean/Lake executables, no new integration or actual Lean test. The existing mutation and desktop-exit guards remain; stop processes before modifying files or quitting. No orphan adoption, persistent supervisor across restarts, CPU/RAM metrics, or measured resource limits; external processes can survive abrupt exit. No automatic changes to private command configurations.

Validation: 73/73 automated suites passed, including a real TCP fixture for startup deadline, persistent execution, port collision, bounded output and cancel/relaunch. Not a real Vite server. Changed TS/TSX syntax verified separately; full build blocked by missing vite/client and node type definitions. Viewer behavior, extended duration, Windows tree cancellation and Electron remain unverified. Next: v0.39.1 Version Integrity. Prior stabilization debt remains open; no stable certification.

## v0.39.1 — Version Integrity (partial)
- New Version Integrity panel in Version History; derives latest received delivery and historical approved closures from existing records. Two scans of the authorized directory with optional local Git observation; rejects concurrent workspace/inventory changes, reports additions/modifications/absences and hashes. If drift is observed without a pending delivery, sets the existing referenceNeedsReview gate (no source writes). Pending deliveries retain their existing review workflow to avoid blocking verification. Observation is point-in-time, not a watcher.
- Existing inventory fingerprints identify coincident closure metadata and the latest suite; previous records are preserved, not retroactively relabeled as current. Local Git HEAD matching a recorded commit is not proof of publication, nor proof of a full repository tree outside admitted paths. No remote access or push.
- Compares two complete closure snapshots with identical root and exclusion policy, verifies both manifests and contents through existing snapshot storage; exports JSON observations/differences. Incoming delivery ZIPs are not treated as complete snapshots. Evidence IDs are receipt metadata, not fresh evidence-byte verification.
- Build Git destination now rejects duplicate proposal paths and rechecks inventory and local Git after commit before writing a receipt. Commit failures remain recoverable through manual inspection; no automatic rollback.
- Verification: dedicated domain and TS/TSX syntax suite passed. General runner timed out near its end (no FAIL SUITE in captured prefix); remaining three suites passed individually. Full build blocked by missing vite/client and node types. Browser/Windows/Electron acceptance remains pending. Existing limitations and unresolved Core Stable criteria remain. Next: v0.39.2 Desktop Distribution.


## v0.39.1.1 — Project Context
- Selector compacto en la posición del aviso Demo; la acción de demo permanece bajo Más herramientas y la carga inicial automática conserva su condición de visita al dashboard.
- `OperationsProvider` comparte una única selección por ID entre Header y Dashboard. Preferencia local `pairtial-operations-context-v1`, con retorno inmediato a general si desaparece el ID. Es una preferencia de dispositivo, no parte de los respaldos de proyecto.
- Los componentes existentes reciben el contexto sin cambiar la cuadrícula, materiales Pearl, temporizador, camino ni mosaico naranja. Métricas, entregas, tareas, actividad, recordatorios y gráficos se derivan de los stores existentes.
- La tarjeta de versión informa de la última aplicación registrada, de una restauración o de una referencia por revisar; no acredita el inventario físico actual. Las entregas históricas muestran estado registrado.
- Recordatorios de agenda: solamente eventos de categoría proyecto con objetivo vinculado a un único proyecto; eventos ambiguos permanecen en visión general. Tareas y sesiones utilizan su ID explícito.
- FocusTimer usa el proyecto seleccionado como valor inicial de una nueva sesión; las sesiones existentes conservan sus IDs y el estado en el store. Cambiar contexto puede cerrar la configuración aún no aplicada.
- Camino de progreso: utiliza el objetivo ya vinculado; no genera un roadmap ficticio. El desbloqueo automático por entregas corresponde a Progress & Gamification. Las estadísticas siguen las categorías existentes; el refinamiento de agregación y exploración corresponde a Activity & Statistics.
- Numeración visible 0.39.1.1; SemVer npm/Electron `0.39.2-operations.1` (posterior a 0.39.1 y anterior a 0.39.2).
- Pruebas: `tests/operations-context.cjs`, navegación y Pearl. La compilación integral y la validación visual real en Windows/Electron siguen pendientes.


## v0.39.1.2 — Progress & Gamification (entrega parcial)
- Conserva los paneles, posiciones y materiales Pearl del Centro de operaciones. El porcentaje del Camino de progreso y su estado vacío enlazan con `/goals?project=<id>`; no se añade un panel al dashboard.
- Roadmap: reutiliza `silvana-goals`, el vínculo `Project.goalId` y etapas existentes. Crear una ruta de proyecto no cambia el objetivo global. Un objetivo compartido exige crear una ruta independiente, conservando el anterior. Los hitos admiten condición manual o por etiqueta de versión (normalizada igual que Version History), inclusive versiones futuras. Se rechazan duplicados y cruces entre proyectos. Los documentos maestros no se reescriben.
- `project-roadmap.ts` deriva estados consecutivos a partir de las etapas y las entregas, sin persistir un contador duplicado. La última aplicación registrada de la versión debe estar validada con pruebas satisfactorias y evidencia o con cierre histórico consistente con el último User Test aprobado y suite automática. ZIP recibido, aplicación sola, pruebas fallidas, descarte o nueva ejecución incompatible no desbloquean. Reabrir una condición bloquea etapas posteriores hasta satisfacerla; las terminaciones manuales se conservan. No certifica archivos físicos ni publicación remota.
- `use-roadmap.ts` comparte el cálculo entre camino, editor de objetivos y Enfoque de hoy. Los hitos automáticos no se pueden completar mediante clic manual; el clic abre el editor. Respuesta visual discreta al detectar más etapas completadas en la misma sesión de escritorio (respeta reducción de movimiento). `sessionStorage` solo guarda una observación visual, no el progreso.
- `development-progress.ts` contextualiza Enfoque de hoy y racha: sesiones positivas, aplicaciones, aprobaciones y commits registrados (un día cuenta una vez; no cuenta ZIP recibido sin aplicar ni fechas futuras). El temporizador mantiene la atribución original; las nuevas sesiones demo quedan marcadas como tales. La racha sigue vigente hasta terminar el día actual. Se reutiliza el ledger y no se introduce otro registro de tiempo.
- La progresión XP reutiliza IDs existentes por etapa, observa cambios de Development y excluye objetivos demo. Al retirar demo se retiran también sus roadmaps. La aprobación o revocación se refleja en el estado derivado sin acumular XP duplicados. Los logros históricos siguen el comportamiento anterior.
- OP09/10 conservados y vinculados, OP11–15 implementados, OP16 parcial (respuesta visual sin aceptación Electron). No hay análisis automático de documentos Markdown ni criterios arbitrarios de requisitos, solo hitos explícitos. No se certifica la estabilidad.
- Validación: 76/76 suites en ejecución general; tras refinamientos finales se repitieron específicamente project-roadmap y Pearl smoke (31 pruebas), ambas aprobadas. Sintaxis TS/TSX inspeccionada; compilación `npm run build` bloqueada por TS2688 (tipos vite/client y node ausentes). Electron y Windows pendientes. Véase TEST_RESULTS_v0.39.1.2.txt.
- Numeración visible v0.39.1.2; SemVer npm/Electron `0.39.2-operations.2`. Siguiente: v0.39.1.3 Activity & Statistics. Después Desktop Distribution y Release Candidate.


## v0.39.1.3 — Activity & Statistics (entrega parcial)

- OP17–OP20: agregador derivado de Ledger, proyectos y Development Store, con semana local lunes–domingo, 84 celdas de Git, deduplicación por hash normalizado, entrega por proyecto/ID y sesión por ID. Excluye fechas futuras y registros inválidos; distingue historial ausente, registrado y cobertura parcial entre proyectos. Las sesiones se atribuyen al día de finalización; no se inventan categorías ni duración diaria de sesiones que cruzan medianoche. Los porcentajes redondeados suman 100 cuando hay tiempo.
- OP21: celdas naranja seleccionables mediante teclado o ratón, inspector modal nativo con fecha, commits, entregas recibidas y sesiones finalizadas. No incorpora paneles permanentes ni modifica la distribución Pearl.
- OP22–OP23: tarjetas superiores, gráficas, mosaico y actividad reciente comparten las reglas de cálculo. Reactividad desde stores; actualización del calendario cada 30 s y al recuperar foco. Commits locales confirmados desde Glass se registran con fecha y asunto observados en HEAD si están disponibles. Los commits externos siguen requiriendo importar historial; no se afirma cobertura completa del repositorio ni publicación remota.
- OP24: sin nuevo almacenamiento persistente; selector y fuentes existentes conservados. 77/77 suites en la ejecución general; tras el refinamiento de registro Git se repitieron operaciones estadísticas, Pearl smoke (31 pruebas), Build Git y contexto, y se verificó sintaxis de 10 módulos. Compilación bloqueada por TS2688 (vite/client y node ausentes); no se verificó visualmente Electron/Windows ni el flujo de UI real del inspector. Véase TEST_RESULTS_v0.39.1.3.txt.
- Numeración visible v0.39.1.3; SemVer npm/Electron `0.39.2-operations.3`. Siguiente: v0.39.2 Desktop Distribution. No se declara Core Stable.


## v0.39.1.4 — Build Chain Import
- Importador existente: selección múltiple o arrastre de hasta 100 ZIP, orden numérico sugerido por nombre, etiquetas editables, reordenación y retirada antes de empezar. Detecta duplicados por versión y huecos internos cuando comparten prefijo numérico. No presume continuidad real.
- Cada ZIP ordinario se valida y captura secuencialmente con el motor ZIP existente; se conservan exclusiones, límites y hashes. El usuario configura entrega completa/parcial y niveles de envoltura. No elimina archivos ni aplica código. Los ZIP de protocolo requieren importación individual por ahora.
- Cada captura exitosa queda como snapshot de tipo delivery con metadatos chain (ID de cadena, posición, nombre, alcance, envoltura, política), no como entrega aplicada ni aprobada. Reutiliza IndexedDB y respaldo de perfil. Historial accesible en Build Chain y Copias recuperables. No guarda el ZIP original ni reconstruye un árbol de trabajo acumulado.
- Ante error: consultar (reintentar/sustituir ZIP o saltar) o saltar automáticamente y mostrar motivo. Pausa al finalizar el ZIP en curso. La cola y sus errores viven en la sesión abierta; no se persisten todavía. La opción de tests por build se registra por snapshot para el futuro runner; no ejecuta tests del proyecto.
- Numeración visible 0.39.1.4; SemVer npm/Electron 0.39.2-operations.4. No se modifica el dashboard.
- Validación: 8 pruebas de Build Chain (incluye 48 ZIP de ensayo y persistencia simulada mediante adaptador), 8 ZIP Hardening, 11 Snapshot Storage, navegación. No se ejecutó la suite completa ni se verificó IndexedDB en Electron; compilación bloqueada por tipos vite/client y node ausentes.
- Siguiente: v0.39.1.5 Sequential Build Runner: cola persistente, revalidación de base, Safe Apply, tests opcionales, decisiones frente a errores y recuperación. No saltar una escritura de resultado incierto sin recuperar o verificar el disco; una omisión de delta puede invalidar siguientes versiones.

### v0.39.1.5 — Chain application
Archivo previo de ZIP requerido. Límite por cadena 100 snapshots, límite de escritura existente 32 MiB. El plan de cada entrega se reconstruye contra el inventario vigente; el modo completo conserva ausencias y no autoriza borrados. Tests opcionales mediante comando previamente autorizado, no sandbox. Los estados aplicados, tests superados, tests ignorados, omitidos y bloqueados permanecen diferenciados. Una interrupción no autoriza repetición automática; reconciliación verifica raíz, lock, inventario, entrega y snapshot antes de reanudar. La persistencia de ZIP pendientes de archivar, pruebas Electron y publicación remota permanecen pendientes.


## v0.39.1.6 — GitHub Remote Integration (partial)

The existing project Git panel now exposes remote HEAD inspection, fetch and non-force push with a preview fingerprint and HoldConfirm. Only an externally configured `origin` matching `https://github.com/OWNER/REPO.git` is supported; extra local Git configuration keys are rejected. The engine uses the trusted Git executable, isolated Git configuration and the fixed Git Credential Manager helper `manager` (no Glass credential storage, no interactive prompts). Authenticate externally first; availability of the helper depends on the installation. Fetch updates the current branch tracking ref without checkout and verifies it against the remote. Push requires a clean observed tree, an up-to-date fetched remote ancestor for existing divergent HEADs, and publishes the reviewed local commit. No force, tags, pull with physical changes, repository creation or OAuth. Remote status may become stale immediately; network failures can occur after a remote side effect, so inspect before retrying. A push publishes reachable commit history, not just the current diff; inspect history for sensitive data before authorizing.

Validation: eight new tests with real local Git and simulated network, 13 existing Git operation tests, nine integration tests and build Git/navigation suites passed. TS/TSX syntax only; full build fails TS2688 (missing vite/client and node types). No actual GitHub credentials/network publication, Windows Credential Manager or Electron UI validation. Internal SemVer 0.39.2-operations.6; visible version v0.39.1.6. No dashboard changes.

## v0.39.1.7 — Chain Git Integration
- ChainRun conserva configuración Git opcional (rama, HEAD inicial, solicitud de push); cada fila mantiene checkpoint committing/committed/blocked y hash. El HEAD esperado avanza únicamente tras un commit confirmado. La aprobación humana sigue separada.
- El adaptador reutiliza build-commit del agente, comprueba inventario y rutas exactas, hashes, rama, padre y árbol limpio. Los recibos por entrega registran cadena, snapshot, hash, estado de pruebas y publicación observada. Un fallo Git no se puede omitir si dejaría cambios mezclados; un ZIP inválido previo a escritura o tests fallidos siguen la política existente.
- Push final opcional con vista previa y HoldConfirm adicional, origin HTTPS GitHub configurado, sin force. No se publica automáticamente ni se almacena credencial. La comprobación remota es puntual. Si se pierde el recibo de un commit realizado, requiere resolución manual, no reintento ciego. No existe exclusión distribuida entre ventanas o procesos externos.
- Se preserva Pearl. Versión interna SemVer 0.39.2-operations.7. Pruebas específicas aprobadas; simulación de 48 commits, operaciones Git locales reales verificadas por separado, remoto simulado. Build completa bloqueada por TS2688 (vite/client y node), Electron y Windows pendientes.

### Native Developer Experience v0.39.1.8
El motor IPC de Electron habilita acciones fijas `native-dev`, `native-install`, `native-terminal` en Windows; el agente HTTP externo no las habilita por defecto. Las revisiones se derivan de raíz, definición, herramientas y hash del manifiesto. `native-dev` exige script dev `vite`, Vite declarado, npm y sin workspaces declarados. El lanzador PowerShell utiliza Start-Process para abrir CMD con salida propia, comunica PID y espera finalización. No acepta texto arbitrario, argumentos ni rutas aportados por el renderer. La detención usa taskkill /T /F y no garantiza Job Object ni recuperación tras caída del motor. El puerto 5173 es exclusivo dentro del supervisor; una conexión TCP no prueba identidad. Instalación y CMD manual bloquean mutaciones mientras están activos y no se contabilizan como pruebas. Confirmación explícita de scripts; no son sandbox. La preparación automática y paralelo permanecen con los comandos autorizados previos.

### Project Entry & Git Setup (v0.39.1.9)
`remote-setup` on existing authenticated Git preview/execute endpoints accepts root and HTTPS GitHub URL. Preview checks authorized root, absence of recovery/operation locks, local Git configuration and ordinary repository, remote emptiness via `ls-remote` (all advertised refs), and derives fingerprint. Execute repeats checks, initializes main with empty template only if absent, then adds origin without overwrite. Observation exposes safe GitHub URL or generic configured marker, never credential-bearing URL. Initial commit reuses explicit reviewed file hashes and same-branch `build-commit` for unborn HEAD; local author identity is required for reliable commit. Up to 100 eligible paths. Git writes are serialized within the agent; external Git operations remain outside this protection. No force push, no pull of remote files, no implicit first commit/push. Setup and publication are separate confirmations.


## v0.39.1.10 — Commit Workflow (DX17–DX24)

- La aplicación individual confirmada registra una solicitud de commit persistente, independiente de las pruebas. Se presenta en el importador; el historial permite retomar la última entrega. No se duplica el diálogo para una cadena.
- Mensaje sugerido por manifiesto válido; si no existe, `Update to v0.0.9` cuando el ZIP contiene esa versión (o `Update to Entrega 0001` si no se identifica una versión). El usuario puede editarlo. La cadena conserva su marcador de identidad y estado de pruebas.
- Git autorizado, comprobación de raíz, inventario y recuperación, rutas exactas (máximo 100), índice limpio respecto a preparación, confirmación prolongada, HEAD y padre verificados. El recibo se mantiene separado de aprobaciones, actualiza el historial Git observado y permite preparar un push opcional con segunda confirmación.
- Aplazar conserva el registro y advierte antes de una aplicación posterior; los cambios ajenos bloquean el commit protegido. Una ejecución incierta se bloquea hasta revisión manual; con árbol limpio puede desbloquearse sin atribuir un commit no comprobado.
- El planificador excluía ya los archivos con mismo tamaño y SHA-256. El agente ahora vuelve a verificar los originales y omite filas idénticas incluso si un cliente las envía; las solicitudes sin cambios se rechazan sin escribir. Se conservan archivos ausentes; no se generan commits vacíos.
- Tests individuales opcionales tras el diálogo; las cadenas conservan su política. Los tests y el lanzamiento siguen siendo acciones distintas. No se modificó el dashboard ni se unificó todavía la interfaz de importación múltiple (DX25–DX32).
- Límites: prueba del componente por sintaxis y reglas de dominio, no navegador/Electron; pruebas Git reales locales y red remota simulada; compilación completa bloqueada por tipos faltantes de Vite/Node. No se certifica Windows ni GitHub real. Los commits manuales externos no se asocian automáticamente. Versión interna SemVer `0.39.2-operations.10`.

## v0.39.1.11 — Unified Build Import (DX25–DX32)

The individual ZIP importer and Build Chain now share the existing ZIP Development surface, permanent heading, history shortcut, Pearl drop styling and inline mode selector (Una build / Varias builds). Multiple files dropped on the individual drop zone open the chain inline. The mounted chain draft is preserved when switching modes; replacing the selection from the individual drop zone requires confirmation. Mode switches are disabled during analysis, picker, commit/test workflow, archive or chain execution, and individual application is prohibited while a persisted chain run exists. Reopen a project with a persisted run to resume in chain mode; close the completed run before returning to single applications. Chain archival and application remain distinct steps within the same surface, using existing policies, optional tests, optional per-build commits, protected final push and error recovery. Single ZIP retains its native Electron picker; multi-ZIP uses the existing multiple file input. No changes to hash comparisons, write engine, CMD, dashboard or Git transport.

Validation: 13 existing selected suites and seven new unified-import checks passed; new interaction checks use a mocked hook/JSX render harness, not real React/Electron. Full compilation attempted; blocked by missing vite/client and node type definitions (TS2688). Real Electron/Windows interaction and complete end-to-end workflow remain pending (DX32 partial). Unarchived queue state remains in memory only, not persisted across closing Glass. Internal SemVer 0.39.2-operations.11; visible version v0.39.1.11.

### v0.39.1.12 — Project Creation Refinement
Creation is isolated from the project list. Individual and multiple ZIP selection share the creation surface. A numbered, gap-free initial chain provisions the first ZIP as the baseline and archives remaining ZIPs sequentially through existing Build Chain snapshots; they are not automatically applied, tested or approved. Retry preserves archived rows in the current session; closing loses unarchived selections. Technology tags are in the identity card. The creation-only hold button uses orange progressive illumination and retains the existing 1100ms guard. Navigation targets the project overview. Internal SemVer: 0.39.2-operations.12. Six selected existing suites and one new static suite passed; full compilation blocked by missing vite/client and node types. Windows/Electron and end-to-end initial chain creation remain unverified.


## v0.39.1.12-hotfix.1 — Git Diagnostics & Initial Commit

- First commit preview and execution resolve only `user.name` and `user.email` from local Git configuration or, if absent, direct global configuration (includes disabled). The effective identity is part of the approval fingerprint and passed only to the commit/identity commands. Global configuration is not copied into the repository. Existing isolation of hooks, external filters and signing is retained.
- Initial HEAD remains optional; review is read-only and no staging occurs without explicit confirmation. No automatic push.
- Failed Git commands now report the subcommand, exit status and bounded local stderr with URL/token redaction; network stderr is deliberately suppressed to reduce credential leakage. Default Git command timeout increased to 15 seconds; Windows index path comparison is case-insensitive.
- Git Setup exposes the authorized absolute project path and native desktop actions to open its folder, open Windows CMD and copy the path. IPC accepts only the root ID and a fixed action, revalidating directory identity.
- Update the existing Glass source folder in place, retaining `repositories`, `managed-backups`, the desktop profile and `.git`. Rebuild and restart, then revisit the existing project's Git panel and review its first commit.
- Validation: real local Git on Linux, simulated remote network, isolated global-identity fixture; Windows CMD/Electron launch and the original Windows failure are not yet reproduced. Full TypeScript/Vite compilation requires local dependencies.

## v0.39.1.12-hotfix.2
Git Integration panels use distinct stable keys per repository to prevent reconciliation duplication.


## v0.40.1 — Project Workspace Visual Foundation

Project-only navigation: Dashboard, Specs, Style, Files, Builds, Branches, Tests, Calendar, Aplicación and Git. Existing URL tabs and legacy tools remain accessible under Más herramientas. Specs, Style, Branches and Calendar are explicitly pending surfaces with links to existing tools; no fabricated data or model integration. Existing Pearl, dashboard and Git operations remain unchanged. Full visual validation in Windows Electron is pending.


## v0.40.2 — Project Dashboard & Roadmap Visualization
Project-only roadmap surface: horizontal selectable milestones, existing project-scoped goal progress, shortcuts to Specs, Style and Files, explicit pending Checklist Log. Existing overview, Git and runtime preserved. No DNA parser or LLM integration yet. Empty or shared goals are not presented as project-specific completion.


## v0.40.3 — Project DNA Cards

- Specs presenta seis tarjetas Pearl con ilustraciones vectoriales, selección y vistas previas individuales.
- La selección se vincula al URL del proyecto; los accesos del dashboard abren su documento correspondiente.
- Catálogo visual independiente; no crea archivos ni interpreta los documentos antiguos. El editor, la persistencia DNA y las APIs se mantienen para sus etapas previstas.
- Contexto anterior disponible mediante Documentos actuales. Dashboard general y Git sin cambios.

### v0.40.4 — DNA Document Workspace
Visual Foundation 04/20. Specs opens a document workspace with read/write modes, a natural-language sheet and optional content guidance. Drafts are held in a non-persisted, project/document-scoped Zustand store for the current application session; switching tabs or projects preserves them, but reload/exit clears them. Read mode renders literal text, including line breaks, without interpreting Markdown or HTML. No repository files, verified checklist entries, commits or API requests are created. The Checklist Log editor is explicitly an unverified draft. Durable persistence and LLM integration remain deferred to their scheduled phases. Existing DNA cards, legacy documents and project navigation remain available.


### v0.40.5 — Style Workspace
Project-only Style surface with current project identity preview and existing identity editor, three interactive drag-return samples, local raster reference gallery (six images per project, 2 MiB each), natural-language exploration notes and a direct link to Visual Alignments. Notes and references are session-only, isolated per project, and never automatically alter DNA or repository files. No LLM calls, file persistence or automatic approval. Motion samples are illustrative, not applied to the project.


### v0.40.6 — File Alignment Workspace

Dual read-only alignment surfaces in Files. Actual paths come from the registered reference, not a live scan. Explicit temporary planned paths are separate from natural-language File List; no semantic parser or automatic DNA updates. Exact path/type comparison, shared search and selection, add/remove planned paths, explicit unknown/excluded states. Empty folders cannot be verified from file inventory. Existing explorer, binding and snapshots retained. Session-only plan; LLM interpretation deferred.


## v0.40.7 — Build Gallery

Builds abre la galería de entregas reales como vista inicial, con tarjetas Pearl, versión en la esquina y capturas vinculadas a la entrega mediante el almacén de evidencias existente. Conserva historial detallado, grafo, comparación y Time Travel. La selección se sincroniza con la entrega del workspace. Añadir build abre el importador existente. No se inventan capturas ni ramas. El stack solapado y las tres superficies de importación se reservan para las siguientes iteraciones.


## v0.40.8 — Glass Build Stack
Dedicated Build Gallery uses a horizontally scrollable, overlapping translucent card stack with backdrop blur, stable selection and keyboard focus. Existing screenshots, timeline, import and comparison remain unchanged. Enhanced drag and stack navigation belong to v0.40.9.


## v0.40.10 — Build Import Surfaces
Three Pearl import cards below the dedicated Build Gallery: individual and linear route to the existing guarded ZIP importer with an explicit one-shot mode request. Pending commits, active chains and existing import work remain protected. The branched option opens an explicitly non-executing preparation surface and links to Branches. Real branch ingestion remains deferred; no new Git writes or dependencies.


## v0.40.11 — Branch Explorer

Read-only horizontal delivery ancestry based on explicit parentDeliveryId links. Unknown ancestry, missing parents, cycles and restoration bases are not inferred. Select a node and open its delivery; Git branches and merges are not executed. Drag and screenshot previews remain pending.


## v0.40.12 — Branch Navigation & Drag
Branch Explorer reuses the horizontal pointer drag hook with a branch-node selector, a 6 px threshold, click suppression and keyboard navigation. Center view clamps both axes to the selected node; reduced motion uses immediate scrolling. Selection stays independent of scrolling. No Git writes or new ancestry. Real Electron gesture validation pending.

### v0.40.13 — Branch Screenshot Preview
Node hover/focus displays the selected build cover (or latest readable screenshot), scoped to project and delivery. Lazy evidence reads verify integrity; object URLs are revoked on exit. Preview is hidden during drag; no Git mutations. Missing evidence is explicit. Electron rendering remains to be validated.


## v0.40.14 — Verification Pipeline
Superficie Pearl de verificación en importación individual y Tests. Muestra recuentos de cambios locales y progreso real de comparación; las fases semánticas DNA, verificación LLM y contrato están explícitamente pendientes. Sin cambios en ejecución, Git ni importación de cadenas.

## v0.40.15 — Human Build Verifier
Pearl split workspace in Application: existing runtime and capture controls alongside read-only manual criteria from the selected delivery test plan. Tests links directly to the selected delivery in Application. No new approval, semantic interpretation, or changes to runtime permissions. Existing annotation workflow preserved; new editor and checklist interactions are reserved for v0.40.16–17. Native viewport may require scrolling to become fully visible.

### v0.40.16 — Annotation Editor
Visual Feedback now uses five primary tools (pencil, arrow, circle, rectangle, click-to-erase) and three colors; original captures and legacy marks remain intact. Right sidebar shows recorded manual criteria (read-only), build notes stored as evidence, screenshot selection/import/refresh and verified gallery cover assignment. Region notes remain attached to the original capture. Checklist editing is deferred to v0.40.17; semantic analysis is not connected. No automatic Git or DNA changes.


## v0.40.17 — Checklist & Tests
Manual review controls in the live verifier and annotation sidebar use the existing Test Center journal. Results require explicit evidence; no automatic approval, command execution or DNA inference. The live verifier only accepts current, open viewer context; historical screenshots may be manually reviewed with evidence. Existing validation is invalidated on new attempts.

## v0.40.18 — Build Calendar
Project-local monthly calendar derived from retained delivery timestamps, with received/applied/verified/publication filters, unique build counts, local dates and direct gallery navigation. Applied is the default. Missing historical events are not reconstructed. Read-only; no Git or DNA mutations.


## v0.40.19 — Intelligence Center
Global Pearl workspace under Más herramientas. Six provider cards, editable in-page model identifier drafts, a default model and per-operation overrides. Credential Vault is explicitly locked until secure desktop integration; no secret inputs, storage, network requests, model discovery, or provider connections. Drafts reset on leaving the page. No change to project files, Git or the general dashboard.


## v0.40.20 — Visual & Kinesthetic Review
Scoped consolidation of Project Workspace and Intelligence Center: keyboard focus, disabled cursor, hidden navigation, long labels, reduced motion, and container-width responsive layout for review panels, DNA cards and calendar. No global dashboard changes, no provider calls, no Git or persistence changes. Visual Foundation iteration 20/20; real Electron/Windows visual acceptance remains pending. Next: v0.41.1 Connected Interfaces (shared project context).

### v0.40.21 — Runtime Diagnostics & Port Detection
Operational stabilization 1/7. Native Vite selects a free loopback port in 5173–5183 before launching with strictPort; explicitly configured server commands retain their authorized port. A bounded HTTP probe distinguishes unavailable ports, TCP without HTTP, non-2xx HTTP responses and HTTP readiness. The viewer exposes the assigned endpoint, latest response and attachment state. HTTP readiness is not proof of socket ownership, successful rendering or build verification. Port selection has a bind/launch race; strictPort prevents silent fallback. Windows CMD/Electron integration and viewer clipping remain pending. Previous TS7022 and TS2345 hotfixes included. No dependencies changed.

### v0.40.23 — Zero-Copy Local Project Import
Native desktop folder selection authorizes an external directory in place. The private glass-local-projects.json catalog stores path and root identity; restart revalidates identities and does not silently adopt replacement folders. Existing inventory and project registration are reused; no source files, dependencies or Git metadata are copied, installed or initialized. Existing context review and inventory limits remain. Git recovery and deletion are subsequent iterations.


### v0.40.26 — Safe Project Deletion
Two explicit deletion modes: remove Glass project data (preserve original code), or move an authorized physical source folder to the OS trash after hold confirmation and a native dialog. A busy engine, pending Git changes, changed folder identity, overlapping roots, or an unauthorized physical source blocks destructive deletion. No GitHub removal or permanent filesystem deletion fallback. Project-scoped workspace, evidence, snapshots, restore records, annotation and idea-board data are cleaned independently; tasks remain detached, historical ledgers and safety backups remain. Local-folder authorization is retained for data-only removal to permit later adoption; full deletion removes its catalog entry after successful trash. Cleanup across browser databases is not atomic; retry data-only if source trash succeeded and later cleanup failed. Actual Electron trash integration and IndexedDB cleanup require Windows verification. Fixed remote symbolic ref naming to preserve origin/HEAD. No new dependencies.


## v0.40.32 — Ordered Commit Sheet
Import .txt, .csv or .json containing double-quoted commit messages separated by commas (optional final comma), or a JSON array. Exact message count must equal the archived chain length; association follows chain position and is stored by snapshot ID. Existing version-keyed JSON and manual overrides remain supported. Invalid replacement clears the previous file and blocks execution until corrected. No changes to Git pacing or publication.
