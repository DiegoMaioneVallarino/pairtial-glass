# Pairtial Glass: Lucid Build

**Imagine. Build. Play. Repeat.**

## v0.32.0 — Glass Desktop Foundation (en desarrollo, no estable)

La aplicación React y sus motores anteriores se mantienen. Electron proporciona una ventana de escritorio y arranca el motor local automáticamente, sin copiar tokens ni iniciar un segundo servidor. Esta entrega contiene código fuente, no un instalador ni binarios Electron.

### Arranque Windows

Desde la carpeta original de Glass (no mover ni renombrar si contiene repositorios):

```cmd
npm ci && npm run desktop:install && npm run desktop
```

`npm ci` instala las dependencias de la interfaz desde su lockfile. `desktop:install` instala Electron 45.5.0 en el subproyecto `desktop/` y genera su lockfile; este ZIP no contiene el lockfile nuevo porque el registro npm no estuvo disponible en la verificación. `desktop` compila la interfaz y abre Electron, sin Vite dev ni la terminal del agente. En sesiones posteriores puedes abrir `start-glass-desktop.cmd` o `npm run desktop`; `npm run desktop:open` abre la última compilación existente sin recompilar.

Requiere Node/npm compatibles con las dependencias existentes (recomendado Node 24 LTS) y Git para nuevos repositorios. El motor detecta instalaciones ordinarias en PATH y ubicaciones habituales de Windows. Si una herramienta falta, la interfaz puede iniciar en modo degradado. No se instalan herramientas de sistema automáticamente. Detén el agente web previo antes de usar el escritorio; no operes ambos motores sobre los mismos repositorios.

### Si ya utilizabas Glass en el navegador

Electron tiene su propio perfil, no accede directamente al localStorage ni IndexedDB de Chrome/Edge. Antes de abrir el escritorio por primera vez:

1. Actualiza la carpeta de Glass con este ZIP sin borrar `repositories/` ni `managed-backups/`.
2. Ejecuta `npm run dev` y abre **exactamente el mismo origen anterior** (host y puerto, por ejemplo `http://localhost:5174`). Si era 5174, inicia Vite con `npm run dev -- --port 5174 --strictPort`.
3. En la barra lateral, abre **Transferir datos**, o visita `/profile-transfer` en ese mismo origen. Exporta tu perfil y guarda el archivo JSON de forma privada. Cierra las demás pestañas de Glass durante la exportación para evitar cambios concurrentes.
4. Detén Vite y el agente anterior. Arranca Electron y elige **Importar datos del navegador** en la bienvenida, antes de crear proyectos o cargar datos demo. La importación se admite solo sobre un perfil vacío y conserva el original. Si prefieres empezar sin importar, también puedes recuperar las fichas de repositorios físicos gestionados desde la creación de proyectos, pero eso no reconstruye el historial previo.

La transferencia incorpora las 17 claves conocidas de Zustand/demo y los almacenes de snapshots, evidencias e historial de restauración. Los blobs conservan sus bytes y SHA-256. Límite del paquete JSON: 256 MiB; por encima se rechaza sin exportación parcial. No se exportan credenciales, handles de carpetas ligados al navegador, configuraciones de comandos ni archivos físicos. No hay fusión de perfiles. La transferencia es una función nueva aún no validada en navegador real en esta entrega; conserva siempre la copia original. En escritorio los datos se guardan en el perfil `Pairtial Glass` de appData y no dependen del puerto temporal del motor.

### Repositorios y permisos

`repositories/` y `managed-backups/` permanecen en la carpeta original del proyecto. No están incluidos en la entrega de código y no se eliminan al actualizar. La raíz se identifica con las mismas reglas que el agente previo, por lo que las fichas importadas pueden conservar su vinculación si la ruta física y la identidad de directorio no han cambiado. Las carpetas externas previamente vinculadas pueden requerir autorización de nuevo. Copia `desktop/config.example.json` a `glass-desktop.local.json` si necesitas configurar raíces externas, ejecutables absolutos o un archivo externo de comandos autorizado. Consulta `desktop/README.md`. La configuración explícita de comandos se conserva como opt-in y solo debe apuntar a código de confianza.

### Modo web anterior

`npm run dev` + `agent\start-glass.cmd` continúa disponible. En este modo todavía se requiere el token de sesión del agente. Conserva las funciones anteriores, incluidos los mecanismos de recuperación, ZIP, tests, Git, contexto, desarrollo y agentes. Los proyectos importados no se ejecutan automáticamente por el simple hecho de importarlos.

### Verificación

`npm test` ejecuta las suites Node sin generadores HTML de navegador. Ver `docs/DEVELOPMENT_PROGRESS.md`, `docs/TECHNICAL_SPECIFICATION.md`, `docs/ARCHITECTURE.md` y `desktop/README.md` para alcance y limitaciones. El instalador, el gestor de herramientas completo, el puente nativo definitivo y la validación de Electron en Windows son trabajo de las siguientes versiones.

### Hotfix 0.32.0-hotfix.1
Corrige seis diagnósticos TypeScript sin desactivar comprobaciones. Si npm y Electron ya están instalados, extraer sobre el proyecto existente y ejecutar `npm run desktop`. Mantener repositorios y respaldos.

## v0.32.1 — Native Bridge (en desarrollo)
El escritorio utiliza IPC directo sin servidor HTTP interno; el modo web continúa disponible. `npm run desktop` recompila e inicia, `npm run desktop:open` abre el build existente. El nuevo launcher elimina opciones Node incompatibles únicamente en el hijo Electron. No es necesario reinstalar si ya está instalado Electron 45.5.0. Mantén repositorios y respaldos existentes. En User Test, **Probar dentro de Glass** abre una URL local de confianza ya en ejecución; **Captura** registra un PNG real en la sesión. Si existen capturas de una build anterior aprobada, el comparador visual permite deslizar o ver lado a lado. El piloto no automatiza lanzamiento de todas las aplicaciones ni reemplaza todavía el Playground previsto. Compilación y funcionamiento nativo de esta versión pendientes de verificar en Windows.

## v0.33.2 — Application Viewer

En Electron, entra al proyecto vinculado a una raíz del agente, selecciona su entrega aplicada vigente y pulsa **Abrir visualizador** → **Iniciar aplicación**. Se utiliza exclusivamente el comando local autorizado `user-test` (sin reporter) y la URL loopback HTTP(S) con puerto que anuncia su salida. Si hay un proceso activo, el visor intenta recuperarlo. Selecciona PC, tablet o móvil para cambiar el encuadre; no son emuladores de hardware. La captura PNG se incorpora al historial de evidencias si la ejecución pertenece a la referencia comprobada y el inventario continúa coincidiendo. Una captura no aprueba la build.

Detén el proceso antes de pasar a la evaluación o incorporar otra versión. Cerrar el visor no detiene el proceso; se conserva el límite de 120 s del agente. Si no se muestra el visor, comprueba que el área completa del lienzo esté visible. Las aplicaciones no web, los procesos sin URL anunciada y las versiones históricas no se ejecutan dentro de este visor. No se modifica el modo de autorización del agente ni el flujo Git.

## v0.33.3 — Project Creation
Elige el origen visual, confirma manteniendo pulsado y abre el Workspace. El visor inicial arranca únicamente con un comando user-test previamente autorizado; si falta, muestra el bloqueo. GitHub remoto y preparación automática siguen pendientes.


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
Galería interna accesible desde el historial del Project Workspace. Explora entregas por ID (incluidos reintentos), capturas verificadas por hash, vista ampliada, portada favorita persistente y última decisión humana registrada; muestra la rama y hash local registrados cuando existen. Reutiliza Evidence Manager y estilos del Workspace, sin editar archivos de proyecto, ejecutar builds históricas ni modificar Git. Si no hay captura verificable, muestra un estado vacío; no genera screenshots. La portada también se usa en la tira del Workspace. Abrir la galería oculta el visor, no detiene su proceso. Se conservan dashboard general, menú salvo versión, galería global y Pearl. Las capturas históricas son evidencias registradas, no prueba de ejecución actual. Siguiente: v0.35.1 Timeline interactivo.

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
Experiment Lab agrupa proyectos independientes por Save Slot de origen. Crea variantes mediante Time Travel y abre sus Workspaces para incorporar ZIP, probar y evaluar. No ejecuta variantes simultáneamente ni integra cambios al original.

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

Unified health diagnostics and lockfile inventory, explicit verification commands, restricted desktop status and JSON export in existing Environment Manager. 71/71 suites passed. Full compilation and Windows GUI acceptance blocked by missing local dependencies; see [Build Health](docs/BUILD_HEALTH.md). Core Reliability remains in progress; Discovery and agents remain deferred.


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


### v0.39.1.1 — Project Context
En Centro de operaciones, usa el selector de la cabecera para alternar entre Visión general y cada proyecto. Conserva la distribución Pearl original. La acción para retirar/cargar datos ficticios está en Más herramientas. La perspectiva se conserva localmente; no modifica sesiones activas ni los datos del proyecto. Para el camino individual, vincula un objetivo existente en la edición del proyecto. La versión mostrada es la última aplicación registrada, no una auditoría del disco.

El número visible es 0.39.1.1; los manifiestos npm/Electron utilizan el SemVer válido 0.39.2-operations.1. Próximas iteraciones: Progress & Gamification, Activity & Statistics, Desktop Distribution y Release Candidate. No se declara Core Stable hasta superar las comprobaciones de compilación y aceptación.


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

### v0.39.1.5 — Sequential Build Runner

En Desarrollo → Build Chain, archiva los ZIP y selecciona la cadena en «Aplicar cadena archivada». Confirma con HoldConfirm. Usa una raíz del agente en modo safe-apply con respaldos. El ejecutor verifica cada snapshot, prepara la entrega contra la referencia actual, reutiliza la aplicación transaccional existente y registra el resultado antes de avanzar. No elimina archivos ausentes ni concede aprobación humana. La opción de tests utiliza únicamente la suite temporal autorizada con reporter node-test; requiere código de confianza y no constituye sandbox. Los errores previos a la escritura y los resultados de tests no satisfactorios pueden omitirse; una escritura, ejecución o referencia incierta exige revisión. Las entregas parciales con huecos detectados no se aplican automáticamente. El journal de aplicación se guarda en el workspace existente; tras interrupción, revisa Versiones y Centro de recuperación, y pulsa «Comprobar recuperación y preparar continuación». La cola de ZIP aún no archivados sigue siendo temporal. No hay commits automáticos ni push en esta entrega.


## v0.39.1.6 — GitHub Remote Integration (partial)

The existing project Git panel now exposes remote HEAD inspection, fetch and non-force push with a preview fingerprint and HoldConfirm. Only an externally configured `origin` matching `https://github.com/OWNER/REPO.git` is supported; extra local Git configuration keys are rejected. The engine uses the trusted Git executable, isolated Git configuration and the fixed Git Credential Manager helper `manager` (no Glass credential storage, no interactive prompts). Authenticate externally first; availability of the helper depends on the installation. Fetch updates the current branch tracking ref without checkout and verifies it against the remote. Push requires a clean observed tree, an up-to-date fetched remote ancestor for existing divergent HEADs, and publishes the reviewed local commit. No force, tags, pull with physical changes, repository creation or OAuth. Remote status may become stale immediately; network failures can occur after a remote side effect, so inspect before retrying. A push publishes reachable commit history, not just the current diff; inspect history for sensitive data before authorizing.

Validation: eight new tests with real local Git and simulated network, 13 existing Git operation tests, nine integration tests and build Git/navigation suites passed. TS/TSX syntax only; full build fails TS2688 (missing vite/client and node types). No actual GitHub credentials/network publication, Windows Credential Manager or Electron UI validation. Internal SemVer 0.39.2-operations.6; visible version v0.39.1.6. No dashboard changes.

### v0.39.1.7 — Chain Git Integration
En Build Chain → Aplicar cadena archivada, habilita opcionalmente **Commit por build** y **Preparar push final**. La rama y HEAD inicial se fijan al confirmar; requiere Git autorizado y árbol limpio. Cada entrega aplicada se registra con un commit de rutas y hashes exactos (máximo 100 rutas, sin eliminaciones); el mensaje distingue tests superados, no ejecutados o ignorados. No es aprobación humana. La publicación usa el origin HTTPS GitHub existente, sin force y con una segunda confirmación. El historial conserva el recibo del commit y la publicación observada. Los fallos Git se detienen sin mezclarse con la siguiente build: revisa Git y recupera antes de continuar. Si el commit existe pero se perdió el recibo, la recuperación automática queda bloqueada. No uses otro proceso Git durante la cadena. Pruebas dirigidas, no validación integral Electron; red GitHub simulada y build completa bloqueada por dependencias ausentes.

## v0.39.1.8 — Native Developer Experience (Windows)
En Electron, el Application Viewer ofrece CMD visible para proyectos npm con `scripts.dev` igual a `vite` y Vite declarado. La acción de inicio utiliza Node/npm detectados por el motor, equivalente a `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort`, con la raíz autorizada como directorio de trabajo. No requiere `user-test` en command-config para este caso. El puerto debe estar libre; no se certifica identidad mediante TCP. La sesión es persistente después del arranque. Para scripts personalizados, usa Abrir CMD y ejecuta tus comandos manualmente. Instalar dependencias es una acción explícita (`npm install`); si cambia package-lock.json, revisa la referencia antes de iniciar otra operación. Cierra CMD antes de aplicar ZIP, operar Git o cerrar Glass. Los comandos automáticos y el modo paralelo mantienen su configuración existente; los tickets de preparación previamente autorizados conservan su comando original. El log de Glass no duplica la salida de la consola externa. No hay sandbox para scripts npm. La ventana nativa y taskkill requieren validación real en Windows. La versión interna SemVer es 0.39.2-operations.8. También se sustituye el icono Github no exportado por GitBranch.

### v0.39.1.9 — Project Entry & Git Setup
After project creation, Glass navigates directly to `?tab=overview`; the initial server is no longer launched implicitly. The large GitHub card opens the existing Git section. Paste an HTTPS GitHub URL, preview an empty remote, hold to connect. Existing remotes are never overwritten. If the authorized root has no `.git`, the confirmed setup initializes it on `main`; an existing repo must already be on `main`. GitHub credentials remain outside Glass. To create the first commit, review up to 100 regular new files, confirm, then preview and confirm Push separately. If author identity is missing, configure `git config user.name "Your name"` and `git config user.email "you@example.com"` from the project CMD; the agent isolates global configuration. No changes to project files on connection; do not operate Git externally concurrently. Empty remote verification is point-in-time; normal push rejects non-fast-forward updates. Windows/GitHub/Electron integration not yet verified. Full build blocked in test environment by missing Vite/Node types. Internal SemVer: 0.39.2-operations.9.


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
Fix duplicate React sibling keys in Git Integration (setup, remote, operations). No publication policy changes.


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

### v0.40.9 — Build Stack Interaction
Dedicated gallery supports mouse drag after a 6 px threshold, bounded scroll, click suppression after drag, pointer cancellation, native touch scrolling and keyboard Arrow/Home/End navigation. No repository writes or new dependencies. Electron visual/pointer validation remains pending.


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

### v0.40.22 — Application Viewer Connection & Recovery
Clips native preview to visible viewport and scrolling ancestors, rejects sampled occlusion, bounds initial layout wait and main-process navigation, and reconnects without restarting the server. Partial preview changes viewport size; Windows visual verification pending.

### v0.40.23 — Zero-Copy Local Project Import
Native desktop folder selection authorizes an external directory in place. The private glass-local-projects.json catalog stores path and root identity; restart revalidates identities and does not silently adopt replacement folders. Existing inventory and project registration are reused; no source files, dependencies or Git metadata are copied, installed or initialized. Existing context review and inventory limits remain. Git recovery and deletion are subsequent iterations.

### v0.40.25 — Minimal GitHub Connection
Existing origin is displayed without requiring reconfiguration. New empty remote setup keeps preview and hold confirmation. Local path tools and remote operations are grouped in disclosures. No Git backend or authentication changes.


### v0.40.26 — Safe Project Deletion
Two explicit deletion modes: remove Glass project data (preserve original code), or move an authorized physical source folder to the OS trash after hold confirmation and a native dialog. A busy engine, pending Git changes, changed folder identity, overlapping roots, or an unauthorized physical source blocks destructive deletion. No GitHub removal or permanent filesystem deletion fallback. Project-scoped workspace, evidence, snapshots, restore records, annotation and idea-board data are cleaned independently; tasks remain detached, historical ledgers and safety backups remain. Local-folder authorization is retained for data-only removal to permit later adoption; full deletion removes its catalog entry after successful trash. Cleanup across browser databases is not atomic; retry data-only if source trash succeeded and later cleanup failed. Actual Electron trash integration and IndexedDB cleanup require Windows verification. Fixed remote symbolic ref naming to preserve origin/HEAD. No new dependencies.

### v0.40.27 — Operational Integration & Regression Tests
- Adds `tests/operational-lifecycle.mjs`: one disposable external repository is adopted without copying, reopened after engine restart, updated using the native safe-apply route, protected from dirty deletion, and removed using a simulated trash adapter. No remote network operations are performed.
- Corrects the unavailable-Git diagnostic. No interface redesign or dependency changes.
- Acceptance remains conditional on Windows/Electron verification, full compilation and a live dependency audit. The selected 16 Node regression suites passed; the native viewer and actual Windows recycle bin were not exercised end-to-end.


### v0.40.28 — Dirty Git deletion hotfix
Explicit native confirmation allows trashing a repository with pending Git changes. Cancellation, identity checks, Git status recheck and trash-only behavior remain. No automatic commit or push.

### v0.40.29 — Build Version Indicators & Paced Git Chains
Filename version indicators retain mandatory unique versions. New Git-enabled chains default to one commit per build, with a minimum 25-second wait after the preceding confirmed commit before applying the next build. Select version-only, detailed, or JSON messages keyed by exact version. Optional per-build publication pins origin and branch, verifies remote HEAD, and blocks the queue on uncertainty. Local-only and separately confirmed final push remain available. No empty commits are fabricated; unchanged deliveries remain subject to existing preflight checks.


### v0.40.30 — Verified Git Publication
Default per-build publication for detected origin, explicit local-only choice, and pending publication action for completed local chains. Retains the 25-second interval and verified remote HEAD.


## v0.40.31 — Individual Commit Editor
- Edit each archived chain build's commit message before confirming execution. Manual edits keyed by snapshot ID override version-only, imported JSON or detailed defaults; reset restores the selected base. Drafts are scoped to the selected chain in the mounted runner.
- Validate messages before Git starts; freeze resolved messages in the persisted chain run. Existing commits are not rewritten. JSON import remains strict, and automatic detailed messages retain actual test status for unedited rows. No changes to pacing, commit sequencing or publication.
- Manual Windows/Electron validation remains required.


## v0.40.32 — Ordered Commit Sheet
Import .txt, .csv or .json containing double-quoted commit messages separated by commas (optional final comma), or a JSON array. Exact message count must equal the archived chain length; association follows chain position and is stored by snapshot ID. Existing version-keyed JSON and manual overrides remain supported. Invalid replacement clears the previous file and blocks execution until corrected. No changes to Git pacing or publication.

### v0.40.33 — Chain recovery and ZIP root guard
Detect matching project wrappers at chain archive; reject previously archived nested roots before application/commit. Accept Git-visible subset of verified delivery paths and stage in bounded batches (up to workspace limit 2500). Remove branch-list truncation as a commit blocker. Explicit retry resumes a reconciled blocked commit with persisted messages; no force push. Explicit recovery of the first uncommitted nested delivery validates the pre-apply backup, creates normalized immutable snapshots, remaps all messages, retires only verified duplicate files via native backed-up restore, and resumes publication. Other ambiguous states stop with diagnostics. Explicit identical-build commits are allowed in recovery mode; no remote history rewrite.

### v0.40.34 — Continue an existing archived chain

If the first build was committed/pushed outside Glass, open Desarrollo → Aplicar cadena archivada. In the active execution, select the first unexecuted version and hold **Adoptar HEAD actual y continuar desde…**. Confirm the observed HEAD and destination. If there is no active execution, select the existing archived chain and **Comenzar desde** the next version; the original full commit sheet or the exact remaining suffix is accepted. Do not reimport identical ZIPs. Recovery keeps the original snapshots, normalizes wrapped paths, and never force-pushes or removes already committed files. Git must be clean; genuine conflicts and active transactions require resolution. If the previous execution was discarded before the messages were persisted, reload the commit sheet.
