# Pairtial Glass: Lucid Build — Manual maestro de implementaciones

## Estado actual: v0.39.1.4 — Build Chain Import (entrega parcial; aceptación pendiente)
Base de esta entrega: v0.32.3 (`rep.zip` y `assets.zip` con desktop). El usuario confirmó compilación de TypeScript/Vite y apertura nativa de v0.32.0 en Windows tras limpiar NODE_OPTIONS. Se excluyen dist, dependencias, repositorios y respaldos privados. Se conservan los documentos históricos PEARL_* y las pruebas anteriores. No se reconstruyen resultados no comprobados de versiones anteriores a partir de suposiciones.
**Roadmap activo Core Stable:** 0.38.0 Build Health, 0.38.1 ZIP Engine Hardening, 0.38.2 Safe Recovery, 0.38.3 Persistent History, 0.39.0 Runtime Stability, 0.39.1 Version Integrity (entregas parciales); 0.39.1.1 Project Context (entrega parcial), 0.39.1.2 Progress & Gamification (entrega parcial), 0.39.1.3 Activity & Statistics (entrega parcial); 0.39.1.4 Build Chain Import (entrega parcial), 0.39.1.5 Sequential Build Runner, 0.39.1.6 GitHub Remote Integration, 0.39.1.7 Chain Git Integration, 0.39.2 Desktop Distribution y 0.39.3 Release Candidate pendientes. 0.40.0 Core Stable condicionado a aceptación. Discovery e inteligencia/agentes quedan después; la tabla histórica de abajo conserva la numeración original, no la vigente.

## Roadmap vigente — Lucid Build

40 implementaciones, diez fases. Prioridad: el usuario imagina, incorpora builds, prueba y decide. Inspección técnica opcional salvo autorización o bloqueo necesario. Reutilizar motores anteriores. No declarar estabilidad por numeración.

| Fase | Versión | Implementación | Estado |
|---|---|---|---|
| 1 · Glass Desktop | 0.32.0 | Glass Desktop Foundation | Arranque nativo confirmado por el usuario; aceptación integral pendiente |
| 1 · Glass Desktop | 0.32.1 | Native Bridge | Entregada como código; verificación Electron pendiente |
| 1 · Glass Desktop | 0.32.2 | Environment Manager | Entregada como código; verificación Windows pendiente |
| 1 · Glass Desktop | 0.32.3 | Managed Repositories | Entregada como código; verificación Windows pendiente |
| 2 · Creative Environment | 0.33.0 | Identidad Lucid Build y navegación | Implementada; aceptación visual y Electron pendientes |
| 2 · Creative Environment | 0.33.1 | Project Workspace | Implementada; validación visual pendiente |
| 2 · Creative Environment | 0.33.2 | Application Viewer | Implementada; validación Electron pendiente |
| 2 · Creative Environment | 0.33.3 | Project Creation | Implementación parcial; ejecución condicionada a autorización; validación Electron pendiente |
| 3 · Build Playground | 0.34.0 | Incorporación ZIP desde Workspace | Implementada; validación Electron pendiente |
| 3 · Build Playground | 0.34.1 | Preparación automática y pruebas | Implementada; validación Electron pendiente |
| 3 · Build Playground | 0.34.2 | Evaluación humana | Implementación parcial; restauración manual y validación Electron pendiente |
| 3 · Build Playground | 0.34.3 | GitHub Integration | Parcial: commit local; publicación remota manual |
| 4 · Build Gallery | 0.35.0 | Galería con capturas reales | Entregada |
| 4 · Build Gallery | 0.35.1 | Timeline | Entregada con hotfix |
| 4 · Build Gallery | 0.35.2 | Time Travel | Parcial: copias independientes; preparación del runtime manual |
| 4 · Build Gallery | 0.35.3 | Comparación funcional e historial | Entregada |
| 5 · Experiment Lab | 0.36.0 | Save Slots | Entregada |
| 5 · Experiment Lab | 0.36.1 | Variants | Implementada; validación Electron pendiente |
| 5 · Experiment Lab | 0.36.2 | Parallel Experiments | Implementada parcialmente; validación Electron pendiente |
| 5 · Experiment Lab | 0.36.3 | Experiment Selection / Promote Variant | Parcial: selección y exportación verificadas; incorporación manual mediante Build Playground |
| 6 · Visual Feedback | 0.37.0 | Capturas y anotaciones | Entregada |
| 6 · Visual Feedback | 0.37.1 | Selección y dibujo | Entregada |
| 6 · Visual Feedback | 0.37.2 | Idea Board | Entregada |
| 6 · Visual Feedback | 0.37.3 | Feedback Package | Entregada; validación Electron pendiente |
| 7 · Creative Intelligence | 0.38.0 | Smart Repair | Pendiente |
| 7 · Creative Intelligence | 0.38.1 | Automatic Context | Pendiente |
| 7 · Creative Intelligence | 0.38.2 | Software Genome | Pendiente |
| 7 · Creative Intelligence | 0.38.3 | Sense | Pendiente |
| 8 · Modular Creation | 0.39.0 | Feature Studio | Pendiente |
| 8 · Modular Creation | 0.39.1 | Module Context | Pendiente |
| 8 · Modular Creation | 0.39.2 | Creative Library | Pendiente |
| 8 · Modular Creation | 0.39.3 | Module Integration | Pendiente |
| 9 · Agent Playground | 0.40.0 | Provider Bridge | Pendiente |
| 9 · Agent Playground | 0.40.1 | Agent Runtime Bridge | Pendiente |
| 9 · Agent Playground | 0.40.2 | Autonomous Builds | Pendiente |
| 9 · Agent Playground | 0.40.3 | Human Creative Loop | Pendiente |
| 10 · Public Release | 0.41.0 | Developer Tools y protocolos | Pendiente |
| 10 · Public Release | 0.41.1 | Rendimiento y almacenamiento | Pendiente |
| 10 · Public Release | 0.41.2 | Instalador y pruebas de usuario | Pendiente |
| 10 · Public Release | 0.41.3 | Release Candidate | Pendiente |

Hitos: 0.34.3 Developer Preview, 0.36.3 Early Access, 0.38.3 Public Alpha, 0.40.3 Public Beta, 0.41.3 RC; v1.0.0 solo tras criterios de aceptación. Las antiguas fases de agentes no se descartan: se integran en el nuevo roadmap.

## Histórico de referencia
- v0.21.5: [Pearl Experience](PEARL_EXPERIENCE_v0.21.5.md)
- v0.21.6: [Refinement](PEARL_REFINEMENT_v0.21.6.md)
- v0.21.7: [Compact Pearl](PEARL_REFINEMENT_v0.21.7.md)
- v0.21.8: [Adaptive Pearl](PEARL_REFINEMENT_v0.21.8.md)

## v0.22.0 — Cambios entregados
- Studio de tres pasos: identidad, contexto, preparación. Origen nuevo/existente, tipo, tecnologías, color personalizado, portada y logo SVG con validación reutilizada; objetivo y fecha límite opcionales.
- Documentos maestros: importación Markdown/TXT, plantillas editables, borrador, progreso 0–3 y confirmación explícita.
- Metadatos opcionales `Workspace.setup` y `reviewedAt`. Se reutilizan `silvana-projects` y `pairtial-development-v1`; no se sobrescriben los proyectos antiguos.
- Creación de proyecto en planificación, acceso a preparación desde detalle, bloqueo de activación y nuevas entregas si el contexto Studio no está confirmado. Edición de documento invalida revisión previa.
- La creación no crea ni escribe carpetas físicas. La vinculación de carpetas se realizará en v0.22.2; las entregas conservan el proceso manual anterior.

### Validación ejecutada
- 23/23 pruebas de lógica en `tests/pearl-smoke.cjs`, con adaptador Zustand en memoria. Incluye plantillas, normalización de tecnologías, límites UTF-8, borrador, confirmación inválida, activación y revisión invalidada, compatibilidad antigua.
- Sintaxis TS/TSX, importaciones locales y sintaxis CSS inspeccionadas (155 TS/TSX, 39 CSS).
- Pendientes: build Vite, comprobación semántica completa TypeScript, React en navegador, hidratación real y pruebas de cuota/recuperación de localStorage. El ZIP base no contiene package.json, configuración ni dependencias. El guardado en dos stores no es una transacción durable; recuperación ante fallos de disco se aborda posteriormente.

## Roadmap histórico (v0.22–v0.31; conservado)
| Fase | Versión | Implementación | Estado |
|---|---|---|---|
| I | 0.22.0 | Project Creation Studio | Entregada; validación completa pendiente |
| I | 0.22.1 | Context Foundation | Entregada; validación completa pendiente |
| I | 0.22.2 | Workspace Binding | Entregada; navegador pendiente |
| I | 0.22.3 | Project Workspace UI | Entregada; validación React pendiente |
| II | 0.23.0 | Workspace Explorer | Entregada; validación React pendiente |
| II | 0.23.1 | Universal Delivery Importer | Entregada parcial (RAR directo pendiente); validación React pendiente |
| II | 0.23.2 | Intelligent Path Mapping | Entregada; validación React pendiente |
| II | 0.23.3 | File Diff Studio | Entregada; validación React pendiente |
| III | 0.24.0 | Snapshot Storage | Entregada; persistencia real y React pendientes |
| III | 0.24.1 | Version History | Entregada; validación React e IndexedDB pendientes |
| III | 0.24.2 | Restore Engine | Entregada en modo manual; escritura automática pendiente |
| III | 0.24.3 | Version Graph | Entregada; integración real de navegador pendiente |
| IV | 0.25.0 | Local Workspace Agent | Entregada en modo lectura; navegador/Windows pendientes |
| IV | 0.25.1 | Safe Apply Engine | Entregada en alcance create/replace; recuperación y Windows pendientes |
| IV | 0.25.2 | Conflict Resolver | Entregada; validación de navegador pendiente |
| IV | 0.25.3 | Implementation Recovery | Entregada; rollback de transacciones interrumpidas con propietario verificable, revisión manual de locks antiguos o recuperación interrumpida |
| V | 0.26.0 | Test Center | Entregada; catálogo y resultados manuales, ejecución automática pendiente |
| V | 0.26.1 | Command Runner | Entregada; ejecución autorizada y registro, Windows/React pendientes |
| V | 0.26.2 | Evidence Manager | Entregada; persistencia real y React pendientes |
| V | 0.26.3 | Regression Tracker | Entregada; UI y persistencia real pendientes |
| VI | 0.27.0 | Requirements Registry | Entregada; UI y persistencia real pendientes |
| VI | 0.27.1 | Capability Map | Entregada; UI y persistencia real pendientes |
| VI | 0.27.2 | Coverage Matrix | Entregada; navegador y tipado integral pendientes |
| VI | 0.27.3 | Architecture Synchronizer | Entregada; navegador y tipado integral pendientes |
| VII | 0.28.0 | Git Integration | Entregada en lectura opt-in; Windows y navegador pendientes |
| VII | 0.28.1 | Git Operations | Entregada parcialmente: operaciones locales; push/pull y registro durable pendientes |
| VII | 0.28.2 | AI Context Builder | Entregada; selección explícita y exportación local; navegador pendiente |
| VII | 0.28.3 | Pairtial Delivery Protocol | Entregada; protocolo v1 local, autenticación de origen y navegador pendientes |
| VIII | 0.29.0 | Development Event Engine | Entregada; proyección de registros, correlación local de contexto, navegador pendiente |
| VIII | 0.29.1 | Development Analytics | Entregada; analítica de registros, navegador pendiente |
| VIII | 0.29.2 | Sense Development | Entregada; recomendaciones deterministas y navegación; navegador pendiente |
| VIII | 0.29.3 | Causal Development Model | Entregada; observaciones y candidatos, no inferencia causal; navegador pendiente |

## v0.22.1 — Cambios entregados
- `ContextStudio` sustituye el editor que guardaba cada pulsación por un borrador con guardado explícito, importación, plantilla y notas de revisión.
- `context-history.ts` registra revisiones inmutables por documento en `Workspace.contextHistory`, conserva contenido legado sin fecha inventada, compara líneas con LCS acotado y permite restaurar como nueva revisión.
- `context-format.ts` delimita bloques generados; el inventario observado y el historial de entregas se muestran separados y no se sobrescriben con importaciones de documentos. Los antiguos exportados sin marcadores no se pueden identificar automáticamente.
- `context-export.ts` exporta ZIP sin dependencias con CONTEXT.md, manifest.json, los tres documentos vigentes y opcionalmente historial JSON. No incluye archivos fuente, no inspecciona secretos, ni automatiza sincronización física.
- Se conserva la clave `pairtial-development-v1`, con campos opcionales; al editar por primera vez un documento antiguo se registra el texto anterior. Se conserva la invalidación de la revisión humana.
- Nuevo CSS acotado al Context Studio, sin modificar Dashboard o Agenda. Sidebar actualizado a v0.22.1.

### Validación ejecutada
- 31/31 pruebas de dominio con adaptador Zustand en memoria (23 previas + 8 nuevas: legado, no-op, restauración, límite de historia, bloques generados, diff, diff grande, exportación).
- ZIP de contexto generado y abierto mediante Python zipfile: CRC correcto, rutas esperadas y texto UTF-8 conservado.
- 159 TS/TSX y 40 CSS revisados sintácticamente; importaciones locales resueltas.
- Pendiente: build Vite, comprobación semántica completa y React en navegador; no se incluye package.json ni dependencias. Persistencia real, cuota global y navegación de borradores no se han probado. El borrador no guardado no constituye una revisión y puede perderse al salir de la sección. Historial limitado a 1 MiB por proyecto; no se descartan revisiones automáticamente. Exportar no libera espacio. Al alcanzar límite se requiere migración de almacenamiento.

## Próxima versión prevista al cierre de v0.22.1
v0.22.2 — Workspace Binding: vincular carpeta original autorizada, crear proyecto vacío/importar existente, inventario inicial y exclusiones. No se implementa escritura automática ni restauración de código todavía.

## v0.22.2 — Workspace Binding
- Base: v0.22.1. Nueva vinculación de lectura a raíz local, persistencia del identificador autorizado en IndexedDB, inventario por rutas/tamaño/SHA-256, búsqueda y vista previa de diferencias antes de confirmar. Se admiten raíces vacías creadas por el usuario desde el selector.
- Reglas de exclusión compartidas con ZIP y escaneo manual; protecciones de directorios generados y credenciales comunes. Verificación de entregas desde raíz vinculada; reautorización y alternativa manual. Se bloquea el cambio de referencia durante una entrega pendiente. Ausencias en entregas completas requieren preservar el contenido anterior, no eliminarlo.
- Archivos nuevos: workspace-policy.ts, workspace-binding.ts, WorkspaceBindingPanel.tsx, workspace-binding.css, tests/workspace-binding.cjs. Modificados: archive.ts, development.store.ts, DevelopmentPanel.tsx, context-export.ts, Sidebar.tsx y tres documentos maestros.
- Pruebas ejecutadas: 31/31 smoke tests anteriores, 8/8 nuevas (protecciones, reglas, raíz vacía, recursividad/hash, error de lectura, colisión por mayúsculas, límites, coherencia carpeta/ZIP). Comprobación estricta TypeScript de workspace-policy.ts, archive.ts y workspace-binding.ts superada. No se ha probado la API real de permisos ni IndexedDB.
- Limitaciones: solo lectura; no hay creación física automática, reemplazo, snapshot ni restauración. El escaneo manual no prueba identidad. El navegador puede requerir reautorización. Inventarios de máximo 2500 archivos y 600 KiB de metadatos por escaneo; cuota global de almacenamiento y migración pendientes. Una entrega antigua que contenga archivos ahora protegidos puede no verificarse bajo las nuevas reglas. Compilación Vite y prueba React pendientes por falta de configuración/dependencias completas.
- Siguiente: v0.22.3 — Project Workspace UI.


## v0.22.3 — Project Workspace UI
- Navegación contextual por proyecto: Resumen, Versiones, Contexto, Archivos, Pruebas, Tareas y Git/evidencias. Parámetros `tab` y `delivery` permiten volver a una sección y seleccionar una entrega histórica; el ID desconocido cae en la última entrega disponible. Se conserva el enlace global Añadir avance. No se añaden rutas de aplicación ni stores.
- `WorkspaceOverview.tsx` y `workspace-view.ts`: proyección del estado real del contexto, inventario, pruebas y entregas; distingue última recibida, última aplicación comprobada y última validación declarada. Acción contextual prioriza contexto, inventario, entrega pendiente y pruebas. Historial de entregas navegable; no representa snapshots de código.
- `DevelopmentPanel.tsx`: permite vistas externas de versiones, archivos y pruebas sin duplicar navegación. Pruebas por entrega seleccionada con evidencias y estado declarados. Se exige al menos una prueba para registrar validación. Resultado de escaneo asociado a la entrega que lo inició. Se conserva importación ZIP, verificación manual y exportación del manual.
- `ProjectDetailPage.tsx` / `ProjectWorkspace.css`: cabecera con identidad, acciones, navegación lateral responsive, tarjetas Pearl y estados vacíos. ContextStudio, importador y vinculación se mantienen montados al cambiar de sección dentro del mismo proyecto; los borradores siguen siendo temporales. Se conserva temporizador, tareas y actividad. Sin cambios en Dashboard, Agenda o claves de persistencia.
- Validación ejecutada: 31 smoke tests + 8 workspace binding + 8 workspace view = 47/47. Análisis sintáctico TypeScript/TSX (164 archivos), PostCSS (42 archivos), 548 importaciones relativas resueltas. Pruebas nuevas sobre selección de pestañas/entregas, estados y siguiente acción, referencia vacía, legado y resumen de pruebas. Sin prueba de navegación o borradores en React real.
- Pendientes: compilación Vite y comprobación semántica completa, visual y permisos reales; la base solo incluye src/docs/tests. El borrador no guardado se puede perder al abandonar el proyecto o recargar. Las pruebas siguen siendo declaradas. No se escriben archivos físicos, no hay snapshots, ni restauración de código, ni ejecución automática de comandos. Fase I entregada, no validada integralmente.
- Siguiente: v0.23.0 — Workspace Explorer: árbol de carpetas, búsqueda, lectura autorizada y visor de código con límites.


## v0.23.0 — Workspace Explorer
- Árbol de archivos derivado del inventario confirmado, con carpetas desplegables, búsqueda por ruta/nombre y expansión/contracción. Inspector con tamaño, tipo, ruta y SHA-256 de referencia. El explorador reemplaza la lista plana habitual; la vista previa del escaneo se conserva.
- Lectura explícita del archivo actual mediante el handle autorizado; no se modifica el inventario al leer. Comparación de hash local con referencia, fecha local y tamaño. En inventarios manuales se muestran solo metadatos.
- Visor de texto UTF-8 con números de línea y copia, límite 512 KiB y 10.000 líneas visibles; binarios y codificaciones no admitidas muestran metadatos. No se ejecuta HTML, SVG ni código. Se comprueban exclusiones antes de leer y se descartan respuestas de lecturas obsoletas al cambiar selección. No hay vigilancia automática, edición de archivos ni snapshots.
- Nuevos archivos: workspace-explorer.ts, WorkspaceExplorer.tsx, workspace-explorer.css, tests/workspace-explorer.cjs. Integración en DevelopmentPanel y WorkspaceBindingPanel, versión del Sidebar actualizada. Dashboard, Agenda y persistencia sin cambios.
- Pruebas ejecutadas: 55/55 de dominio (47 anteriores y 8 nuevas sobre árbol, búsqueda, rutas, contenido UTF-8/hash, binarios, límites, exclusiones y archivos ausentes). Comprobación estricta de tipos del motor puro de lectura.
- Pendientes: build Vite, tipado semántico React completo, prueba de permisos/IndexedDB y renderizado en navegador. El ZIP base carece de package.json, tsconfig y dependencias de la aplicación. Las pruebas de lectura utilizan handles simulados.
- Siguiente: v0.23.1 — Universal Delivery Importer.

## v0.23.1 — Universal Delivery Importer
- `DeliveryImporter.tsx`: selector de ZIP/archivos y carpetas, zona drag-and-drop, estado de análisis, prefijo manual, vista previa y confirmación independiente, filtros por tipo de cambio y búsqueda por ruta. Se conserva la verificación de aplicación manual y el contexto previo obligatorio para proyectos Studio.
- `delivery-import.ts`: normalización de entradas de archivos y carpetas, lectura recursiva de entradas arrastradas en Chromium (incluidas tandas sucesivas), análisis de hashes, exclusiones y validación de colisiones de rutas. Una carpeta única pierde su envoltura; ZIP conserva rutas internas. `archive.ts` endurece comprobaciones de directorio central, cabeceras, CRC y límites. Se rechazan enlaces simbólicos ZIP Unix declarados.
- `development.store.ts`: metadatos de origen y destino opcionales, compatibles con registros previos. `DevelopmentPanel.tsx`: integración y revalidación de referencia, documentos y entregas pendientes antes de registrar. No cambia Dashboard, Agenda ni claves de persistencia.
- Pruebas ejecutadas: 55 anteriores + 10 nuevas = 65 pruebas de dominio. Las nuevas cubren archivos sueltos, carpetas, drop simulado por tandas, ZIP, formatos no admitidos, exclusiones, comparación, rutas/colisiones, CRC y límites. Comprobación estricta de tipos del motor de importación.
- Pendientes: RAR/7z directo (se importa la carpeta extraída); mapeo inteligente de carpetas y renombres; contenido de snapshots, reemplazo y restauración; compilación Vite completa y validación React/browser real por falta de package.json, tsconfig y dependencias en la entrega base. La selección y vista previa son temporales y se pierden al salir del proyecto o recargar. No se prueba persistencia real de Zustand ni API de arrastre del navegador. La entrega continúa registrando metadatos, no contenido recuperable. Se conserva por ahora la restricción de una entrega por número de versión; las correcciones múltiples llegarán con el modelo de versionado.
- Siguiente: v0.23.2 — Intelligent Path Mapping.

## v0.23.2 — Intelligent Path Mapping
- `path-mapping.ts`: normalización de prefijo, cálculo de envoltura común y transformación de rutas, sugerencias deterministas por coincidencia exacta con inventario. Alternativas ante destinos ambiguos; no se selecciona una sugerencia automáticamente. Validación estructural y Windows reutilizada por el importador.
- `archive.ts`: inspección del directorio ZIP sin descomprimir archivos; análisis posterior con CRC/SHA-256 y transformación de ruta. `delivery-import.ts`: inspección de rutas, exclusiones aplicadas a origen y destino, rechazo de niveles no compartidos y preservación de límites. No se cambia el sistema de escritura manual.
- `DeliveryImporter.tsx` y `delivery-import.css`: selector de envolturas, sugerencias, advertencia de un destino con más coincidencias, muestra en vivo y origen/destino por archivo en la vista previa completa. Cambiar mapeo invalida el análisis. `development.store.ts` y `DevelopmentPanel.tsx`: `strippedLevels` opcional en entregas, compatible con registros previos. Actualización del indicador de versión.
- Pruebas ejecutadas: 65 anteriores + 10 nuevas = 75 pruebas de dominio. Nuevas pruebas de envolturas, src/src, carpeta src elegida, destinos ambiguos, protección de origen/destino, ramas distintas, entregas completas, colisiones, rutas inválidas y separación entre inspección y CRC. Tipado estricto de los motores de importación y mapeo superado.
- Pendientes: build Vite, tipos de React completos y comprobación de interfaz/navegador; no se incluye package.json, tsconfig ni dependencias. Sugerencias heurísticas y globales, no renombres por archivo ni comparación semántica. RAR/7z directo, snapshots, escritura segura y restauración siguen pendientes. No se guardan bytes de las entregas. Se conserva el bloqueo de versiones duplicadas y entregas pendientes.
- Siguiente: v0.23.3 — File Diff Studio.

## v0.23.3 — File Diff Studio
- Comparación de código antes de registrar la entrega, lectura selectiva ZIP/archivos sueltos/carpeta con hash y mapeo, contenido local autorizado y advertencia si diverge de referencia. Dos modos, filtro de cambios, paginación y finales de línea visibles. Las ausencias no se interpretan como eliminación.
- Pruebas ejecutadas: 75 anteriores + 10 nuevas = 85 pruebas de dominio. Las nuevas verifican reconstrucción de las dos secuencias, finales de línea, límite LCS, mapeo ZIP, validación de hash, exclusiones, binarios/grandes, cambios locales, ausencia y errores de acceso. Tipado estricto del motor `file-diff.ts` y dependencias superado.
- Pendientes: compilación Vite y tipado React completos (base sin package.json, tsconfig ni dependencias), permisos reales, renderizado y rendimiento en navegador. Sin bytes persistidos ni fusión, RAR directo pendiente. Comparación local actual, no snapshot histórico.
- Siguiente: v0.24.0 — Snapshot Storage. Segunda fase entregada salvo compatibilidad RAR directa; no equivale a validación integral.

## v0.24.0 — Snapshot Storage
- Captura de bytes del workspace autorizado y de nuevas entregas, con mapeo/exclusiones existentes; nueva base IndexedDB de manifiestos y blobs deduplicados por proyecto/hash. Guardado del contenido entrante antes del registro de entrega, con revalidación de hashes; `snapshotId` opcional.
- Panel Copias recuperables: captura de carpeta original bajo demanda (también vacía), historial con etiqueta y alcance, métricas lógicas, búsqueda, verificación y exportación de archivos/ZIP. ZIP binario con manifiesto y árbol files/. No se escribe en la carpeta original.
- Pruebas ejecutadas: 85 anteriores + 11 nuevas = 96 de dominio; sintaxis de 173 TS/TSX y 46 CSS, 597 importaciones locales resueltas. Pruebas nuevas: captura y exclusiones, deduplicación lógica, raíz vacía, binarios, ZIP mapeado, discrepancias, manifiestos, rutas/hash/tamaño, verificación de blobs, comparación de inventarios, errores de lectura. El harness `tests/snapshot-browser.cjs` se generó correctamente, pero la ejecución de Chromium fue bloqueada por política de navegación del entorno (ERR_BLOCKED_BY_ADMINISTRATOR). No se cuenta como prueba superada.
- Pendientes: integración real de IndexedDB, persistencia tras recarga, cuota, transacciones y deduplicación física en navegador; Vite y React completos (base sin package.json/tsconfig/dependencias). El snapshot de carpeta es manual y no atómico frente a ediciones externas. Las copias dependen del origen del navegador; exportación externa recomendada, sin importador de backups, borrado, GC ni restauración directa todavía. Las entregas anteriores no son recuperables salvo que el usuario tenga sus archivos originales. Continúa pendiente RAR/7z directo.
- Siguiente: v0.24.1 — Version History: separar versiones objetivo, entregas y estados instalados; relacionar snapshots con historial y permitir múltiples entregas por versión.

## v0.24.1 — Version History
- Agrupación por etiqueta normalizada (espacios exteriores, NFC, mayúsculas/minúsculas); ID estable derivado de la primera entrega, número de intento e ID independiente por entrega nueva. Los proyectos legados mantienen sus datos; no se inventa su ascendencia.
- Permite correcciones de la misma versión después de aplicar o descartar la entrega pendiente. Descarte con motivo y fecha, conserva cambios, snapshot y pruebas; no revierte disco. Exige confirmar un inventario nuevo tras el descarte.
- Registra la última aplicación comprobada como base de cada entrega nueva, no como prueba del origen del código generado por IA. No se crean ramas todavía.
- Historial navegable agrupado, búsqueda por versión, objetivo y archivo recibido, filtro de estado, inspector y acceso a base. Verificación y exportación del snapshot entrante tras comprobar ID, proyecto, tipo y entrega. No confunde entrega parcial con copia del proyecto.
- Resumen y filtros excluyen descartes de acciones pendientes; exportación de contexto añade IDs, intentos, ascendencia registrada, referencias de snapshots y descarte. Se conserva la clave de persistencia original y el formato base del manifiesto.
- 108/108 pruebas de dominio (96 anteriores + 12 nuevas); 175 TS/TSX, 47 CSS y 611 importaciones locales revisados sintácticamente. Sin build completo, renderizado React, persistencia real de IndexedDB o prueba multi-pestaña: el ZIP base carece de configuración y dependencias completas.
- Siguiente: v0.24.2 — Restore Engine. RAR directo sigue pendiente. Los snapshots de entrega no reconstruyen un estado completo instalado; capturas de workspace siguen siendo manuales. No hay escritura física ni restauración automática.


## v0.24.2 — Restore Engine
- Panel de recuperación en Archivos → Copias recuperables. Modos selección, todos (conservar extras) e inventario histórico (solo snapshots de workspace, eliminación explícita manual). Comparar con lectura actual de raíz vinculada, sin entregas pendientes. Validar proyecto, handle, exclusiones vigentes y originales, rutas y colisiones; conservar rutas excluidas.
- Capturar el estado previo, comprobar que coincide con la comparación, guardar respaldo en IndexedDB, verificar bytes históricos a exportar y reescanear antes de generar el paquete. No se escriben archivos físicos. ZIP con `files/` solo para crear/reemplazar, `restore-manifest.json` y `RESTORE.txt` con lista de eliminaciones manuales. El respaldo previo se puede descargar por separado.
- Historial de planes en IndexedDB, referencias a fuente y respaldo, descarga y comprobación posterior contra el inventario esperado completo de archivos admitidos. Tras coincidencia y confirmación humana, actualizar referencia y registrar última restauración; no modificar entregas ni declarar pruebas funcionales superadas. Nuevas entregas después de una restauración comprobada referencian esa restauración como antecedente registrado.
- Preparar un plan exige volver a confirmar referencia antes de registrar otra entrega. Se conserva la posibilidad de confirmar manualmente el inventario; no es un bloqueo transaccional. No usar paquetes históricos sobre una carpeta cambiada sin preparar un nuevo plan.
- Validación: 120 pruebas de dominio (108 anteriores + 11 restauración + 1 ascendencia); 177 TS/TSX, 48 CSS, 624 importaciones locales comprobadas sintácticamente. ZIP de restauración probado por lectura y verificación de contenido. Build Vite, UI React, tipado integral e IndexedDB real pendientes (base sin dependencias/configuración). Capturas y escaneos no atómicos; operaciones de navegador no coordinadas entre pestañas.
- Siguiente: v0.24.3 — Version Graph. Escritura/rollback automatizados y agente local se mantienen para fase IV; RAR directo pendiente.


## v0.24.3 — Version Graph
- Vista alternativa al historial agrupado en Versiones, con canvas de nodos, conexiones dirigidas, carriles para bifurcaciones registradas, zoom 30–150 %, ajuste acotado, arrastre con botón derecho/central, desplazamiento nativo, búsqueda y resaltado por tipo. Inspector y navegación a conexiones, entrega, verificación y exportación de snapshot.
- Proyección de entregas Zustand, manifiestos y restauraciones IndexedDB; vínculos por identificadores explícitos de base, copia entrante, fuente histórica y respaldo. No se infieren relaciones cronológicas, ni ramas Git ni estados completos instalados. Registros legados o referencias ausentes se señalan; errores de consulta se distinguen de ausencia. No crea ramas experimentales, no modifica archivos ni metadatos persistidos.
- Validación: 130 pruebas de dominio (120 anteriores + 10 grafo), 179 archivos TS/TSX, 49 CSS, 636 importaciones locales, integridad ZIP. El grafo se prueba con registros simulados; compilación Vite, tipado integral, React real, interacción, rendimiento con historiales grandes e IndexedDB real pendientes.
- Siguiente: v0.25.0 — Local Workspace Agent. Fase III entregada en alcance actual; restauración física automática, persistencia durable y creación de ramas reales pendientes, RAR directo pendiente.

## v0.25.0 — Local Workspace Agent
- Servicio local Node.js en `agent/local-agent.mjs` sin dependencias, token de sesión, CLI de autorización de raíces, HTTP loopback autenticado, Host/origen restringidos. Listado y lectura de bytes con protecciones permanentes, validación de identidad y rutas, límites y rechazo de enlaces detectables. No escritura, comandos, SQLite ni almacenamiento durable de snapshots en agente.
- Panel Pearl de conexión en Archivos y adaptador compatible con `DirectoryHandle` existente. IDs de agente persistidos como referencias, token solo en memoria. La raíz se confirma tras escaneo; alternativa original de navegador se conserva. Integración con explorador, diff, comprobación, snapshots y preparación de restauración manual. Cambio de proveedor explícito; no se infiere equivalencia de identidades históricas.
- Pruebas: 130 anteriores + 11 nuevas de integración HTTP/cliente = 141. Node.js 22; servidor HTTP real, rutas y lectura de carpeta temporal, token, CORS, host, protección de archivos, enlaces, sustitución de raíz, métodos de escritura rechazados y adaptador que usa escaneo existente. Tipado estricto de cliente y vinculación comprobado. Revisión sintáctica de 181 TS/TSX, 50 CSS y 645 importaciones locales.
- Pendientes: Chrome/Windows reales (incluidos junctions/reparse points), UI React, build Vite y tipos integrales por ausencia de package.json/tsconfig/dependencias en ZIP base; persistencia IndexedDB, concurrencia externa y rendimiento. No es sandbox frente a procesos locales hostiles, ni detector exhaustivo de secretos. RAR directo sigue pendiente.
- Siguiente: v0.25.1 — Safe Apply Engine: planificación, respaldo previo, escritura autorizada y verificación posterior.


## v0.25.1 — Safe Apply Engine
- Aplicación asistida desde Versiones, entrega pendiente con snapshot y raíz del agente. Precondición de referencia exacta de todo el inventario admitido, mapeo y exclusiones vigentes; no se eliminan ausentes. Confirmación explícita, captura de workspace en IndexedDB, verificación de bytes entrantes, reescaneo antes de envío, POST autenticado y verificación posterior del inventario completo. Recibo opcional en entrega y exportación de contexto; no valida pruebas.
- Agente sigue en modo lectura salvo `--backup-dir` externo existente, sin raíces solapadas. Módulo `safe-apply.mjs`: prevalidación, límite de 32 MiB entrantes, hash y precondiciones, backup de originales afectados y journal en disco, lock por raíz en directorio de backup, temporales y sustitución/creación, verificación final. Lock conservado ante error posterior a preparación. No ejecución, borrado de archivos originales, rollback automático ni garantía de atomicidad global; sin defensa plena contra procesos locales hostiles. El diario registra progreso, no garantiza persistencia de directorios ante pérdida de energía.
- Pruebas ejecutadas: 141 anteriores + 11 HTTP reales + 6 de planificación = 158. Node 22/Linux; reemplazo, creación, contenido anterior verificado, protección de rutas, autenticación, divergencia, colisiones, lock, identidad, límites y preservación de ausentes. Sintaxis 182 TS/TSX, 50 CSS, 652 importaciones locales. No se ejecutó simulación de caída a mitad de transacción ni se verificó Windows/Chrome, IndexedDB real, build Vite o tipado integral (ZIP base sin configuración/dependencias).
- Siguiente: v0.25.2 — Conflict Resolver. Resolución selectiva de cambios locales y fusión a partir de base recuperable; recuperación automatizada de interrupciones corresponde a v0.25.3. RAR directo, ramas reales y restauración automática aún pendientes.


## v0.25.2 — Conflict Resolver
- Panel en Versiones → Aplicación asistida → Resolver cambios locales. Inventario real capturado, clasificación de tres estados mediante ruta/hash/tamaño, filtros y visor paralelo de base/local/entrante. Base recuperada por hash del almacenamiento del propio proyecto; ausencia explícita si no existe. Decisiones por conflicto: conservar local, aceptar entrante, editar resultado UTF-8 manualmente. Los cambios locales no contradictorios permanecen intactos. No se realizan fusiones automáticas por fragmentos; editor hasta 512 KiB, puede normalizar finales de línea. Borradores en memoria, no persisten al abandonar el panel.
- El plan se vuelve a calcular sobre una captura nueva que debe coincidir con el inventario revisado. Valida exclusiones, rutas y colisiones, exige todas las decisiones, conserva archivos ajenos a entrega y no elimina rutas. Mantiene modo estricto anterior y protocolo de agente existente; plan resuelto usa hash local real como precondición de escritura. Sin escrituras necesarias, rechaza aplicación automática (se puede verificar manualmente una entrega idéntica o descartarla y confirmar inventario).
- Guarda snapshot previo completo, respaldos físicos del agente y snapshot completo del resultado resuelto tras comprobar hashes; registra `Delivery.resolution` opcional con decisiones, hashes y referencia al snapshot resultante; la entrega y sus bytes originales no se modifican. Exporta resolución en contexto. No valida pruebas automáticamente. Límite de 256 KiB de metadatos de decisiones por operación, 32 MiB entrantes, cuotas del navegador y límites de inventario vigentes.
- Pruebas ejecutadas: 158 anteriores + 11 nuevas de dominio + 1 nueva HTTP de integración = 170. Se probó plan de fusión manual y conservación local contra el agente real Node 22/Linux, incluyendo bytes en disco y respaldo. Sintaxis de 184 TS/TSX, 51 CSS, 667 importaciones locales comprobadas. Sin compilación completa, tipado integral, React real, Chrome/Windows, IndexedDB real ni prueba de interrupción a mitad de aplicación. El ZIP base no trae configuración/dependencias completas. RAR directo, ramas reales y restauración física automática pendientes.
- Siguiente: v0.25.3 — Implementation Recovery: inspección y recuperación de transacciones interrumpidas; no reintentar una aplicación incierta antes de revisar el journal y el disco.


## v0.25.3 — Implementation Recovery
- Archivos → Centro de recuperación: lista de journals físicos por raíz autorizada, inspección de hashes original/entrante/actual, integridad del respaldo, búsqueda y estado de bloqueo. No infiere estado por la lista completed. Acceso HTTP autenticado solo con --backup-dir. Los journals históricos completos se pueden inspeccionar, no revertir desde este panel.
- Safe Apply escribe owner.json en el lock antes de preparar el journal (ID de transacción, raíz y PID). Se rechaza recuperación si la aplicación está activa, el propietario externo vive, no se puede atribuir el lock o existe recovery.lock. Plan revisado ligado a huella de estados/hashes, revalidación antes de mutar y por archivo. Respalda bytes aplicados en recovery-N.bin; restaura originales desde original-N.bin, retira exclusivamente archivos creados por esa transacción que todavía coinciden con su hash. Conserva directorios y archivos no afectados. Si hay divergencia, respaldo inválido o ruta insegura bloquea la operación. Verifica el resultado y registra rolled-back antes de liberar el lock; si el journal ya es terminal, solo permite liberar tras comprobar todos los hashes esperados. No ejecuta código ni reanuda una entrega.
- La recuperación no marca una entrega aplicada ni altera su snapshot. Exige revisión del inventario después de una acción (también si la respuesta fue incierta); descartar la entrega pendiente o comprobar su aplicación en Versiones y confirmar referencia según proceda. Los temporales reservados se excluyen del inventario. Las copias físicas y journals permanecen en disco.
- Pruebas ejecutadas: 170 anteriores + 12 nuevas HTTP = 182. Incluye archivos físicos, rollback, verificación de respaldo, modificaciones posteriores, obsolescencia, autorización, guard concurrente, liberación terminal y muerte real SIGKILL de un proceso ejecutando applyDelivery tras sustituir el primer archivo antes de registrar su progreso, seguido de recuperación vía HTTP. Node.js 22/Linux. Sintaxis 185 TS/TSX, 52 CSS y 670 importaciones locales, tipado estricto del cliente local-agent.ts. No se ha ejecutado build Vite, tipado integral, React real, Chrome/Windows, IndexedDB real ni caída durante el propio rollback. Lock antiguo sin owner.json, lock creado sin journal válido o caída durante recuperación requiere intervención manual offline; sin garantía de atomicidad global ni durabilidad ante pérdida de energía. RAR directo, ramas reales y restauración física de snapshots arbitrarios siguen pendientes.
- Siguiente: v0.26.0 — Test Center. Catálogo de pruebas, instrucciones, expectativas y resultados verificables; no ejecutar comandos automáticamente todavía.


## v0.26.0 — Test Center
- Catálogo permanente con tres definiciones iniciales, pruebas personalizadas, modalidad manual/comando descriptivo, criterios de aceptación, edición, archivo/reactivación y filtro. Cada entrega nueva recibe un plan fijo de las definiciones activas; los cambios posteriores no alteran criterios históricos.
- Vista Pruebas: selector de entrega, métricas por estado, inspector de instrucciones y resultado esperado, formulario de declaración e historial de intentos. El último resultado se refleja en checks, y un nuevo intento invalida la validación declarada. Validación explícita solo con aplicación comprobada, pruebas correctas y evidencia textual. Resultados legados conservados; no se inventan fechas. No se ejecutan comandos ni se certifica automáticamente el código probado.
- Exportación de contexto incorpora `tests/test-records.json` y el manifiesto identifica su presencia. Persistencia compatible con el store existente, máximo 40 definiciones, 200 intentos por entrega, 4096 bytes de evidencia y 512 KiB de catálogo/planes por proyecto; sin poda automática. La cuota global puede ser menor. No se conservan borradores sin guardar ni adjuntos binarios.
- Pruebas ejecutadas: 182 anteriores + 11 nuevas = 193/193, con Node.js 22/Linux. Las nuevas cubren aislamiento, revisión, archivado, planes históricos, intentos sucesivos, guardas, migración legada, validación, límites y exportación. Sintaxis de 187 TS/TSX, 53 CSS y 680 importaciones locales comprobadas. Se conserva la suite HTTP de aplicación y recuperación. No se ejecutó compilación Vite, tipado integral, React real, Chrome/Windows ni persistencia real IndexedDB/localStorage. ZIP base no contiene configuración y dependencias completas. RAR directo, ramas reales y restauración física histórica automática siguen pendientes.
- Siguiente: v0.26.1 — Command Runner. Ejecución autorizada de comandos predefinidos mediante el agente local, captura de resultados y códigos de salida, sin ejecutar comandos recibidos de una IA automáticamente.


## v0.26.1 — Command Runner
- Agente opcional con `--command-config` externo a raíces, catálogo por raíz, ejecución spawn con argumentos fijos, autorización explícita, revisión de comando, consulta y cancelación. Un comando activo, hasta 40 ejecuciones recientes en memoria y 32 KiB de salida por ejecución; timeout hasta 120 s. Bloqueo mutuo con aplicación/recuperación de la misma instancia y lock persistente de la raíz. Plantilla Windows en `agent/commands.example.json`; verificar ruta npm-cli.js y scripts disponibles antes de usar.
- Test Center: selección de comandos autorizados para pruebas de tipo comando, terminal y actualización por polling, duración, código de salida, cancelación y registro automático de procedencia y metadatos. Inventario admitido previo/posterior comprobado; si cambia, resultado pendiente y revisión del inventario requerida. La salida completa queda en memoria; extracto optativo de hasta 2000 bytes en historial y contexto. Si se modifica el workspace mientras corre el comando, se rechaza asociación automática. No se vinculan ejecuciones recuperadas tras desconexión/recarga automáticamente.
- Seguridad: ejecutar scripts otorga permisos del usuario, no es sandbox, puede ejecutar código de la entrega, usar red, leer secretos o modificar rutas externas. Revisar código antes de autorizar. Windows cancela hijo directo, no garantiza árbol completo; POSIX intenta terminar grupo. No coordina otros agentes o procesos; escaneos no atómicos y excluyen rutas protegidas. No sustituye pruebas funcionales.
- Pruebas ejecutadas: 193 anteriores + 10 nuevas HTTP + 5 nuevas de dominio = 208/208 (Node 22/Linux); comprobación de configuración, autenticación, argv fijo, cwd, stdout/stderr, código de salida, cancelación, timeout, límite de salida y bloqueo, elegibilidad, procedencia y extracto opcional. Sintaxis 189 TS/TSX, 54 CSS, 692 importaciones locales y sintaxis Node comprobadas. No se ejecutó build Vite, tipado integral, React real, Windows/Chrome ni IndexedDB real; ZIP base sin configuración/dependencias completas. RAR directo, ramas reales, restauración física histórica automática y recuperación interrumpida siguen pendientes.
- Siguiente: v0.26.2 — Evidence Manager (capturas, logs, adjuntos y referencias a resultados).


## v0.26.2 — Evidence Manager
- Nueva pestaña Evidencias dentro de Pruebas. Capturas raster, logs, reportes, archivos arbitrarios y observaciones; selección de entrega e intento registrado, arrastre o selector, búsqueda y filtro por tipo, inspector, previsualización segura y descarga. Los adjuntos no alteran checks ni verifiedAt.
- `evidence-manager.ts`: preparación, procedencia manual/agente, límites, SHA-256, validación de referencias, transacción conjunta de metadatos y blobs en IndexedDB separado, lectura verificada y exportación ZIP de selección filtrada. Hasta 200 registros y 100 MiB por proyecto, 10 MiB por archivo. No se podan registros ni se comparten adjuntos automáticamente.
- Command Runner permite guardar voluntariamente la salida disponible (hasta 32 KiB) solo si el job está asociado a un intento de la entrega/caso. Conserva truncamiento. Contexto normal excluye adjuntos; paquete independiente con manifiesto y bytes.
- Pruebas ejecutadas: 208 anteriores + 11 nuevas = 219/219 (Node 22/Linux); vínculo, aislamiento, procedencia, bytes, hashes, límites, nombres, firmas y ZIP. Sintaxis 191 TS/TSX, 55 CSS, 704 importaciones locales comprobadas. Harness `tests/evidence-browser.cjs` generado, intento de Chromium sin resultado (timeout); no se verificó persistencia real de IndexedDB. Build Vite, tipado integral, UI React y Windows pendientes. No hay importación del paquete de evidencias ni captura automática de pantalla.
- Siguiente: v0.26.3 — Regression Tracker.


## v0.26.3 — Regression Tracker
- Pestaña Regresiones en Test Center: base y destino de entregas aplicadas, matriz histórica de ocho entregas por página, revisión por celda, indicadores, búsqueda, filtros, inspector bilateral y referencias de evidencias por intento exacto. Descarga de adjuntos verificada por hash. Selección temporal, sin nuevos stores.
- Motor puro: compara último intento de una identidad de prueba estable y criterios equivalentes. Distingue regresión, recuperación, éxito en ambas, fallo persistente, pendiente, nuevas/ausentes y no comparables. Cambios de revisión/criterios/comando/procedencia, evidencia textual ausente y registros heredados no se etiquetan como regresión. El resultado es histórico, no causal; no certifica el workspace actual. Base predeterminada: última anterior validada o anterior aplicada; no asume ramas Git ni continuidad tras restauraciones.
- Informe JSON seleccionable, e informe predeterminado en el contexto exportado si hay dos entregas aplicadas. No exporta adjuntos automáticamente ni cambia validaciones.
- Validación ejecutada: suite Node.js 22/Linux, 219 anteriores + 12 nuevas = 231 pruebas superadas; incluye los tests HTTP del agente. Sintaxis de 193 archivos TS/TSX y 56 CSS, resolución de 714 importaciones locales comprobadas. Pruebas reales del navegador (IndexedDB), build Vite, tipado integral y renderizado React siguen pendientes; ZIP base sin package.json ni configuración/dependencias completas. No hay comparación automática de píxeles ni inferencia causal, seguimiento persistente de incidencias o ramas reales de Git.
- Siguiente: v0.27.0 — Requirements Registry.


## v0.27.0 — Requirements Registry
- Nueva sección Requisitos dentro del workspace, navegación URL, búsqueda, filtros, métricas de estados declarados, editor y consulta de revisiones; historial y archivo no destructivos. Se conserva el borrador al cambiar entre secciones del proyecto, no al abandonarlo o recargar.
- Extracción selectiva de IDs desde las especificaciones guardadas (tablas, encabezados y listas simples); no inferencia semántica ni sobrescritura de existentes. Avisos por discrepancia con texto de origen. IDs estables y reserva de IDs de la fuente para altas manuales.
- Vinculación explícita a entregas, archivos con hash confirmado y definiciones históricas de pruebas; no se modifica el estado de las pruebas. Los estados declarados no acreditan cobertura. Exportación del registro y revisiones en el contexto JSON cuando existe.
- Archivos nuevos: requirements-registry.ts, RequirementsRegistry.tsx, requirements-registry.css, tests/requirements-registry.cjs. Campos opcionales en el store existente; sin dependencias nuevas ni cambios al agente.
- Validación ejecutada: suite Node.js 22/Linux, 231 anteriores + 11 nuevas = 242/242. Sintaxis 195 TS/TSX, 57 CSS, 725 importaciones locales comprobadas. Pruebas de dominio: identidad, revisión, archivado, criterios, extracción explícita, discrepancia de fuente, vínculos válidos/históricos, límites y exportación. Build Vite, tipado integral, renderizado React y persistencia real del navegador pendientes; ZIP base sin package.json/configuración/dependencias completas.
- Limitaciones: extracción heurística restringida a formatos simples con ID; no sincronización bidireccional, importación de requisitos sin ID, jerarquía de capacidades, cálculo de cobertura ni verificación automática. 500 requisitos/768 KiB de datos por proyecto sujetos a cuota global.
- Siguiente: v0.27.1 — Capability Map.


## v0.27.1 — Capability Map
- Nueva pestaña Capacidades (`tab=capabilities`), canvas jerárquico con desplazamiento por arrastre, zoom 25–150 %, ajuste acotado, expansión/contracción, búsqueda y dependencias visibles opcionalmente. Inspector y editor de capacidades, subcapacidades, requisitos y prerrequisitos declarados.
- IDs CAP estables, revisiones, archivado no destructivo y validación de referencias, ciclos de jerarquía y dependencias por separado. No se permite archivar mientras existan hijos o dependientes activos. La reactivación valida referencias a capacidades activas. Conserva los requisitos históricos archivados en los vínculos.
- Resumen por subárbol: deduplicar IDs de requisitos activos, distinguir planificado, en desarrollo, implementado declarado y sin requisitos activos. Mostrar referencias archivadas o ausentes por separado; no computar requisitos de prerrequisitos como hijos, ni declarar cobertura o verificación automática. Exportación opcional `requirements/capability-map.json` junto al registro; no altera documentos ni pruebas.
- Archivos nuevos: capability-map.ts, CapabilityMap.tsx, capability-map.css, tests/capability-map.cjs. Campo opcional del store existente. Sin dependencias nuevas ni cambios al agente. Límites: 300 capacidades, 80 requisitos directos y 40 dependencias por revisión, 512 KiB serializados por proyecto; cuota global del navegador puede ser menor.
- Validación ejecutada: suite de Node.js/Linux, 242 anteriores + 12 nuevas = 254/254; incluye pruebas HTTP anteriores. Sintaxis de 197 TS/TSX, 58 CSS y 734 importaciones locales comprobadas. Pruebas del motor: revisiones, referencias, ciclos, archivo/reactivación, separación de relaciones, agregación, plegado, geometría, presupuesto y exportación. No se ejecutaron los generadores de pruebas de navegador. Build Vite, tipado integral, renderizado React, gestos, rendimiento y persistencia real del navegador pendientes (base sin package.json, configuración ni dependencias).
- Siguiente: v0.27.2 — Coverage Matrix.


## v0.27.2 — Coverage Matrix
- Nueva pestaña Cobertura (`tab=coverage`), matriz paginada por requisito vigente, selector de entrega aplicada, filtros por capacidad/estado, búsqueda, inspector de referencias y resumen por subárbol con deduplicación. Excluye archivados del denominador e indica requisitos sin capacidad.
- Cruza vínculos explícitos de archivo con el hash del inventario registrado actual (no escaneo vivo ni inventario histórico), entregas aplicadas y último intento de la definición histórica exacta en la entrega seleccionada. Pruebas pendientes, heredadas sin intento, incompatibles o de otra entrega no acreditan resultado correcto; resultados del agente requieren inventario coincidente y salida exitosa. No infiere que una prueba cubre semánticamente todos los criterios.
- Respaldo documental registrado exige implementación declarada, criterios no vacíos, fuente manual o título importado coincidente, hashes coincidentes, vínculo a entrega y todos los intentos asociados de esa entrega correctos. No acredita respaldo actual si hay restauración posterior, revisión pendiente, escaneo de referencia posterior o entrega histórica. No implica validación funcional independiente ni identidad de archivos vivos.
- Evidencias: consulta separada de metadatos de IndexedDB por proyecto, entrega, caso e intento exacto (jobId para agente); distinguir consulta no disponible de cero adjuntos. Inspección y comprobación de integridad individual mediante readEvidence; no modifica el estado de pruebas. Informe JSON explícito sin bytes de adjuntos; contexto habitual incluye informe predeterminado sin consultar IndexedDB y marca evidencias desconocidas. No cambia store, agente ni documentos del proyecto.
- Archivos nuevos: coverage-matrix.ts, CoverageMatrix.tsx, coverage-matrix.css y tests/coverage-matrix.cjs. Validación ejecutada: 254 anteriores + 12 nuevas = 266 pruebas superadas (una desconexión ECONNRESET del test HTTP local-agent en paralelo; suite local-agent 11/11 al repetir aislada). Sintaxis de 199 TS/TSX, 59 CSS, 748 importaciones locales. No se ejecutaron generadores de navegador; build Vite, tipado completo, React e IndexedDB real pendientes por base incompleta. No se infiere cobertura de líneas ni se reconstruyen snapshots históricos.
- Siguiente: v0.27.3 — Architecture Synchronizer.


## v0.27.3 — Architecture Synchronizer
- Nueva vista Documentos → Arquitectura → Sincronizar arquitectura. Compara el inventario de la última revisión aceptada con la referencia registrada: altas, ausencias y modificaciones por ruta, tamaño y SHA-256. Primera revisión y cambios de raíz/exclusiones no generan diferencias históricas inventadas.
- Auditoría conservadora de rutas relativas explícitas en código inline Markdown; distingue presentes, no encontradas, excluidas y sin referencia. No interpreta árboles en bloques de código ni responsabilidades de módulos.
- Lectura opcional de carpeta vinculada (agente o handle), con exclusiones y verificación de hashes; no modifica la referencia. Si se detectan diferencias físicas, se requiere registrar la referencia correcta antes de aprobar desde el panel. Lectura no atómica ni seguimiento continuo.
- Propuesta revisable que incorpora o sustituye exclusivamente el bloque PAIRTIAL:ARCHITECTURE, conservando texto manual antes y después. Guardado mediante Context Studio, historial existente e invalidación de revisión humana; rechazo de propuestas obsoletas, bloques manipulados y límites excedidos. Sin cambios en store, agente o dependencias.
- Exportación JSON independiente y `architecture/sync-report.json` en el contexto para IA; informe de referencia, no escaneo en vivo ni análisis semántico.
- Validación: 278 pruebas de dominio/HTTP (266 anteriores y 12 nuevas); se actualizó la expectativa del número de archivos del contexto en la prueba smoke. Suite anterior ejecutada secuencialmente; comprobaciones nuevas de referencias, diferencias, cambio de ámbito, límites, integridad del bloque, CRLF, historial y exportación. Sintaxis de 201 TS/TSX, 60 CSS y 761 importaciones locales comprobadas. Pendientes build Vite, tipado integral, React, permisos reales de navegador/Windows e IndexedDB. No se incluyen configuración raíz ni dependencias.
- Límites heredados: 256 KiB por documento, 1 MiB de historial por proyecto. Los inventarios demasiado grandes se rechazan; no se truncan ni se descartan revisiones. No se deducen renombres, importaciones, responsabilidades o dependencias semánticas.
- Siguiente: v0.28.0 — Git Integration.

## v0.28.0 — Git Integration
- Agente: opción explícita `--git-executable` con ruta absoluta; endpoint GET autenticado por raíz vinculada. Consulta fija de HEAD, rama actual, ramas locales, commits alcanzables y estado de índice/árbol. Sin operaciones Git de escritura ni red.
- UI en Git y evidencias: actualización manual, indicadores, búsqueda, paginación, inspector de commits y padres reales; importación voluntaria de commits a estadísticas por hash. Se conserva importación manual anterior.
- Seguridad: configuración global/sistema y fsmonitor deshabilitados, rechazo de includes, filtros configurados, clones parciales y gitdirs externos detectables. Rutas protegidas ocultas en estado; mensajes de commit no redactados. Solo repositorios confiables, no sandbox. Bloqueo de consultas durante operaciones del mismo agente.
- Límites: 100 commits de HEAD, 200 ramas, 10 000 cambios; 2 MiB y 5 s por proceso Git. Submódulos no inspeccionados, renombres como alta/baja, lectura no atómica. Sin persistir la observación ni exportarla automáticamente.
- Siguiente: v0.28.1 — Git Operations.
- Validación: 287/287 pruebas (278 anteriores y 9 nuevas), 26 suites ejecutadas secuencialmente. Nuevas pruebas HTTP sobre Git real: autorización, HEAD y padres, ramas, estado, índice intacto, repositorio vacío, raíz ajena, configuración rechazada, HEAD separado y renombres. Sintaxis de 202 TS/TSX, 61 CSS y 765 importaciones locales comprobadas. Pendientes build Vite, tipado integral, React, Windows y navegador/IndexedDB. No hay package.json ni dependencias en la base.

## v0.28.1 — Git Operations
- Nuevo permiso separado `--git-write yes`, requiere Git autorizado y carpeta de respaldos; lectura predeterminada intacta. Previsualización y confirmación explícita para stage selectivo, unstage, commit, creación de rama y cambio de rama local limpia. Sin operaciones remotas ni destructivas generales.
- Huella de propuesta con HEAD, rama, ramas observadas, índice, estado, parámetros y hashes de bytes seleccionados para stage. Rechazo de propuestas desactualizadas, conflictos, cambios protegidos, índices especiales, recuperación pendiente y operaciones simultáneas en la instancia. Cambio de rama rechaza rutas protegidas afectadas, enlaces/submódulos y colisiones ignoradas mediante Git; marca referencia del workspace para revisión.
- El agente no crea snapshots ni diarios de rollback Git; los respaldos de Safe Apply no cubren estas operaciones. Git conserva commits; el recibo inmediato de operación es de sesión. Hooks y firma automática deshabilitados, identidad local requerida. Procesos externos no están aislados: cerrar otros clientes Git antes de operar; no garantiza atomicidad ni ausencia de carreras.
- 298/298 pruebas en 27 suites Node (287 anteriores + 11 de operaciones Git HTTP reales). En el primer ensayo del caso de reinicio del servidor, fetch reutilizó un socket cerrado; la prueba se ajustó a Connection: close y pasó. 203 TS/TSX y 61 CSS analizados, 768 importaciones locales resueltas. Git 2.47.3, Node 22.16 Linux.
- Pendientes: push/pull autenticados, historial durable de operaciones, rollback Git, pruebas Windows, React, tipado completo, build Vite e IndexedDB real; ZIP de base sin package.json ni dependencias.
- Siguiente: v0.28.2 — AI Context Builder.


## v0.28.2 — AI Context Builder
- Nuevo modo Documentos → AI Context Builder, separado del contexto completo. Objetivo obligatorio, selección explícita de capacidades y requisitos vigentes, requisitos únicos de subárboles sin expansión automática de dependencias. Sugerencias por vínculos registrados y alerta de hashes históricos; no selecciona archivos automáticamente. Búsqueda y selección manual desde el inventario.
- Documentos individuales y pruebas/Git opt-in (sin selección inicial). Exporta revisiones vigentes de requisitos seleccionados, capacidades elegidas y estados de entregas vinculadas. Pruebas históricas por entrega/caso/revisión exacta, intentos sin notas ni logs, comparación predeterminada de regresiones filtrada por vínculos; hasta 100 commits previamente registrados, no consulta Git en vivo.
- Archivos fuente de texto UTF-8 de raíz vinculada y autorizada, excluyendo rutas protegidas/personalizadas, con coincidencia de tamaño y SHA-256 de referencia y segunda comprobación de bytes serializados. Bloquea referencia pendiente de revisión, archivo cambiado, binario o excedido. No modifica archivos ni inventario, no ejecuta código. Captura no atómica.
- Previsualización íntegra por entrada, confirmación humana antes de descarga ZIP, invalidación ante cambios de selección o workspace. El contenido revisado permanece en memoria: cambios físicos posteriores no alteran el ZIP preparado; no constituye observación actual continua. No guarda token ni envía información a IA. No incluye adjuntos ni logs automáticamente; texto y nombres seleccionados podrían contener secretos.
- Límites: objetivo 8 KiB, 80 archivos, 512 KiB por archivo, 8 MiB de contenido (más margen ZIP); rechaza exceso sin truncar código. No hay expansión semántica de dependencias, estimador de tokens ni integración API.
- Validación: 311 pruebas (298 anteriores en 27 suites, 13 nuevas en ai-context.cjs). Las 28 suites pasaron secuencialmente antes de añadir una prueba específica de regresión; las 13 nuevas pasaron después de la ampliación. 205 TS/TSX, 62 CSS, 788 importaciones locales, ZIP de contexto comprobado. Node 22.16 Linux. No se ejecutaron generadores de navegador; build Vite, tipado integral, React, permisos reales e IndexedDB pendientes por base sin package.json ni dependencias.
- Siguiente: v0.28.3 — Pairtial Delivery Protocol.


## v0.28.3 — Pairtial Delivery Protocol
- Contrato v1 documentado en `docs/DELIVERY_PROTOCOL.md`: ZIP/carpeta con manifiesto reservado, ID de proyecto, ID de entrega único, correlación de contexto declarada, versión, intención, archivos con hash previo/nuevo y tamaño, requisitos, pruebas declaradas y sugerencia de commit.
- AI Context Builder emite un UUID de contexto e instrucciones de respuesta en TASK.md; no mantiene un registro durable de solicitudes ni autentica la correlación.
- Importador detecta el manifiesto, rechaza formatos inválidos sin fallback, verifica contenido exacto, rutas, exclusiones, duplicados y base registrada; separa la envoltura, fija rutas y metadatos. Revalida antes de captura/registro. Solo el payload se almacena en el snapshot.
- Recibo opcional en Delivery, inspector de historial y referencias en manifest de contexto completo. Las afirmaciones de pruebas/requisitos/commit no modifican automáticamente Test Center, registro de requisitos ni Git. Se conservan importador tradicional y aplicación asistida.
- Límites: 64 KiB manifiesto, 100 archivos, 32 MiB payload; sin eliminación, firma, transporte automático o verificación de emisión del contexto. Se conserva el límite de almacenamiento del navegador.

### Validación ejecutada
- 325/325 pruebas en 29 suites secuenciales Node.js (311 anteriores + 14 nuevas). Incluyen ZIP/carpeta, bytes binarios/UTF-8, hashes, proyecto/base, duplicados, rutas, límites, formato y correlación de contexto.
- Tipado estricto aislado de delivery-protocol.ts correcto; sintaxis de 206 TS/TSX, 62 CSS y 795 importaciones locales comprobadas.
- Pendientes: build Vite, tipado integral, React e IndexedDB real; no se incluye package.json ni dependencias completas. Sin prueba de seguridad exhaustiva ni autenticación de origen.
- Siguiente: v0.29.0 — Development Event Engine.


## v0.29.0 — Development Event Engine
- Nueva pestaña Eventos, con línea temporal, filtros, búsqueda, paginación de 40 registros, inspector de procedencia, navegación de relaciones entrantes/salientes y acceso a entregas. Exportación independiente JSON bajo decisión humana.
- `development-events.ts` proyecta hechos registrados por proyecto: revisiones documentales, entregas recibidas/aplicadas/descartadas y validación vigente, snapshots, restauraciones preparadas/comprobadas, intentos de prueba y ejecuciones registradas, evidencias, revisiones de requisitos/capacidades, commits y sesiones explícitamente vinculadas del ledger. Identificadores deterministas por proyecto, fechas normalizadas o desconocidas; no se fabrican relaciones temporales ni causales. Referencias sin destino se cuentan; IndexedDB no disponible se distingue de fuente vacía. Los commits conservan fecha de autor, no duración de trabajo.
- AI Context Builder registra un recibo de preparación para descarga en `Workspace.contextDispatches` (ID, fecha, hash del manifiesto, número de entradas, tamaño del ZIP; hasta 1000 por proyecto). No guarda el contenido del paquete ni confirma descarga, envío o recepción externa. Una entrega que declare el mismo ID en el proyecto puede vincularse al recibo; no autentica remitente. Los paquetes históricos sin recibo no se reconstruyen.
- La proyección no sustituye las fuentes de verdad ni constituye una auditoría inmutable: la validación vigente puede desaparecer tras un nuevo intento; comandos no registrados, journals físicos del agente, operaciones Git no importadas y sesiones sin vínculo explícito no se incorporan. Los metadatos de adjuntos no verifican sus bytes. Sin captura durable de todos los eventos de transición, ni envío automático, ni análisis causal. Exportación separada no contiene bytes de adjuntos, notas de pruebas, logs ni contenido de documentos, aunque títulos/metadatos pueden contener información sensible. No altera el ZIP de contexto anterior.
- Validación: 337 pruebas (325 anteriores + 12 nuevas), 30 suites Node ejecutadas secuencialmente; 12 nuevas reejecutadas tras añadir metadatos estructurados y navegación inversa. Sintaxis de 208 TS/TSX, 63 CSS, 811 importaciones locales comprobadas. Node 22.16 Linux. Pendientes: build Vite, tipado integral, renderizado React y persistencia real del navegador por ZIP base sin configuración/dependencias. No se ejecutaron comprobadores de navegador.
- Siguiente: v0.29.1 — Development Analytics.

## v0.29.1 — Development Analytics
- Analítica en Eventos: ventanas UTC de 7/30/90 días, actividad diaria, entregas, correcciones explícitas, mediana de recepción a aplicación, resultados de intentos, sesiones y comparaciones de regresión por base explícita. Exportación JSON independiente.
- 11/11 pruebas nuevas; sintaxis de 210 TS/TSX, 64 CSS y 820 importaciones locales.
- Sin medición causal ni productividad; fechas desconocidas excluidas, sesiones atribuidas a su finalización, resultados históricos no acreditan estado actual. Pendientes build Vite, tipado integral, navegador e IndexedDB.
- Siguiente: v0.29.2 — Sense Development.

- Suite acumulada: 31 suites Node ejecutadas correctamente (337 pruebas anteriores + 11 nuevas); comprobadores de navegador excluidos.


## v0.29.2 — Sense Development
- Nuevo panel Sense en el workspace del proyecto y acceso directo desde la burbuja Sense al visitar un proyecto. Motor determinista de solo lectura, con recomendaciones agrupadas por prioridad, búsqueda, referencias, navegación a módulos/entrega y exportación JSON. No se ejecutan operaciones ni se modifica el estado de las fuentes.
- Reglas: contexto incompleto o sin revisión, referencia ausente o pendiente de revisión, entrega sin aplicar, fallos vigentes y regresiones por padre explícito, pruebas pendientes y validación humana sugerida, divergencias arquitectónicas registradas, requisitos sin vínculos o sin respaldo actual, requisitos de origen desactualizado y prerrequisitos declarados pendientes. Las pruebas de una referencia restaurada o reescaneada no se presentan como vigentes. La disponibilidad parcial y la ausencia de recomendaciones no acreditan salud del proyecto.
- Validación: 361/361 pruebas en 32 suites Node ejecutadas secuencialmente (348 anteriores + 13 nuevas), incluido agente HTTP/Git. Sintaxis de 212 TS/TSX, 65 CSS y 837 importaciones locales comprobadas. Node 22.16, TypeScript global 5.8.3, Linux. Pruebas de navegador excluidas.
- La base de usuario contiene package.json, lockfile, configuraciones y public/; se conservan sin modificación. Instalación `npm ci --offline` bloqueada por ausencia en caché de Zustand y demás dependencias no instaladas. No se verificó compilación integral de Vite ni tipado semántico completo, React, Windows o IndexedDB. Se excluye dist/ antiguo, que no representa la nueva versión. No se añaden dependencias.
- Limitaciones: análisis de registros, sin escaneo físico ni verificación de adjuntos o causalidad; no consulta journals físicos, no invoca LLM ni automatiza acciones. Las prioridades son reglas de revisión, no una puntuación de productividad; se pueden superponer varios hallazgos sobre la misma entrega.
- Siguiente: v0.29.3 — Causal Development Model; después v0.30.0 — estabilización.


## v0.29.3 — Causal Development Model
- Eventos → Modelo causal: comparación de pruebas por padre aplicado explícito, inspector de ambos intentos, cadena navegable por identidad exacta del intento, enlaces al registro de eventos, evidencias y entregas; búsqueda, filtros, paginación y exportación JSON independiente.
- Motor de solo lectura: reutiliza Regression Tracker, separa regresiones, recuperaciones, fallos persistentes, estabilidad y ambigüedad temporal. Excluye comparaciones no concluyentes; fechas desconocidas, aplicaciones simultáneas, restauraciones y otras aplicaciones registradas dentro del intervalo pueden impedir atribuir una transición. Para comandos utiliza su intervalo registrado. Solo considera el último intento por prueba/entrega, no un historial inmutable de transiciones.
- Candidatos de inspección por vínculos explícitos de la revisión actual de un requisito con entrega, caso y revisión de prueba, ruta y hash anterior/posterior. En conflictos explícitos se toman los hashes de la resolución y se omiten decisiones de conservar local. Cambios entrantes sin decisión registrada no prueban escritura física. No se deduce causalidad a partir de proximidad, nombres o cambios simultáneos. No se acredita el estado actual. Fuentes no disponibles se indican; los adjuntos solo se referencian, no se verifican sus bytes.
- Validación: 375/375 pruebas (361 anteriores + 14 nuevas), 33 suites Node secuenciales; sintaxis de 214 TS/TSX, 66 CSS, 847 importaciones locales. Node 22.16 Linux. npm ci --offline bloqueado por caché ausente de Zustand; no se realizó build integral, tipado semántico completo, React, Windows o pruebas IndexedDB de navegador. Configuraciones originales conservadas; no se añaden dependencias.
- Roadmap principal: 32/32 versiones entregadas con alcances parciales y validaciones pendientes; beta funcional, no release estable. Siguiente v0.30.0: [checklist de estabilización](STABILIZATION_CHECKLIST.md).


## v0.30.0 — ZIP Development Studio
- Cambio de paradigma acordado: ningún formulario de documentación, versión, intención ni ruta en el flujo normal de incorporación. El usuario aporta ZIP, inspecciona y autoriza; Focus calcula los metadatos y aplica los cambios. Los subsistemas previos se conservan.
- Nueva pestaña Desarrollo y accesos desde Resumen, encabezado y barra lateral. Historial queda separado de la incorporación. El contexto incompleto se informa, no impide registrar/aplicar ZIP; Sense lo trata como revisión sugerida.
- Lectura de raíz vinculada, comprobación de inventario, inspección automática de rutas y hashes, mapeo por coincidencias con alternativas visuales cuando no es unívoco. Mapeos equivalentes se agrupan; no se infiere identidad semántica. Protocolo v1 mantiene rutas e identidad explícitas. ZIP normal genera etiqueta interna Entrega NNNN (no versión semántica), resumen factual y fecha automática. Sin cambios, no se crea una entrega.
- Un botón centrado autoriza registro y aplicación; mantiene snapshot entrante, respaldo previo, precondiciones, escritura autorizada mediante agente, comprobación del inventario posterior y recibo. No borra archivos ausentes. Progreso por fases reales, sin porcentajes inventados. Si falla, no declara aplicación ni reintenta automáticamente; registros pendientes se inspeccionan en Versiones y recuperación en Archivos. Límite de escritura 32 MiB. 
- Diff de lectura automática al seleccionar archivo. Contadores filtrables y lista paginada. Si la referencia cambia, se invalida el análisis. El botón de pruebas posterior dirige a la entrega registrada exacta; no se ejecutan pruebas nuevas automáticamente todavía.
- Pruebas: 34 suites de Node, 385 casos aprobados (375 anteriores + 10 nuevos; expectativas de navegación y Sense adaptadas a la política nueva). Sintaxis de 215 TS/TSX, análisis de 67 CSS y 855 importaciones locales sin errores. Instalación offline bloqueada por ENOTCACHED (Zustand); build integral, navegador, Windows e IndexedDB real siguen pendientes. No se certifica una release estable.
- Alcance parcial consciente: el nuevo recorrido está limitado al ZIP; las utilidades de importación de carpetas/archivos y protocolos previos se conservan en dominio, pero el nuevo importador no expone selector de carpetas/archivos sueltos. El asistente de creación, conexión, editores de documentación, pruebas manuales y herramientas históricas conservan interfaz anterior hasta la refactorización específica. No se han cambiado los comandos ni el agente.

## Roadmap de refactorización de experiencia (sustituye estabilización v0.30.0 originalmente prevista)
| Versión | Entrega | Estado |
|---|---|---|
| 0.30.0 | ZIP Development Studio | Entregada; validación integral pendiente |
| 0.30.1 | Automatic Test Execution | Entregada en alcance node:test; validación integral pendiente |
| 0.30.2 | Diagnosis & Commit | Entregada; integración visual y Windows pendientes |
| 0.30.3 | User Test Studio | Entregada parcialmente; prueba visual y Windows pendientes |
| 0.30.4 | Automatic Versioning | Entregada; cierre integrado, validación integral pendiente |
| 0.31.0 | Agent Development Studio | Entregada en alcance de intercambio local; runtime externo pendiente |
| 0.31.1 | Technical Planning & Decision Engine | Entregada en intercambio local; runtime pendiente |
| 0.31.2 | Project Creation Redesign & Managed Repositories | Entregada; validación integral pendiente |
| 0.31.2a | Implementation & Supervision | Reprogramada; pendiente |
| 0.31.3 | Automated Quality & Correction Loop | Pendiente |
| 0.31.4 | Convergencia de pipelines | Pendiente |
| 0.32.0 | Simplificación general y estabilización | Pendiente |


## v0.30.1 — Automatic Test Execution
- Tras aplicación comprobada de ZIP, transición directa a Test Execution. No hay formularios de casos, comandos ni metadatos en el flujo normal. La autorización de ejecución se configura una vez fuera del repositorio mediante `--command-config`, con una única entrada `reporter: "node-test"` por raíz y argumentos fijos `node --test ...`. La acción Aplicar informa que ejecutará la suite autorizada. Sin configuración compatible no se ejecuta nada; se muestra el motivo y una acción de reintento. Otros runners quedan pendientes. No se interpretan comandos del ZIP.
- `node-test-reporter.mjs` y `test-report.mjs`: eventos estructurados, fragmentación UTF-8, casos individuales, grupos suite excluidos, resumen global reconciliado, estados waiting/running/passed/failed/skipped/todo/cancelled. Hasta 2000 casos y 20000 eventos por ejecución; exceso o reporte incompleto no acredita éxito. La lista orientativa de rutas de tests distingue altas/modificaciones, no certifica descubrimiento. Un script sin casos node:test puede contar como un único test de archivo. El orden/latencia dependen de Node y polling; no se inventan porcentajes ni tiempos.
- `AutomaticTestExecution.tsx` muestra tarjetas con nombres, ruta y estado, colores y palomitas, inspector, cancelación y resumen. Se inicia automáticamente solo tras aplicación desde Desarrollo; no al reabrir historial. Revalida inventario admitido y entrega antes y después, registra resumen por intento en la entrega y en exportación de contexto. Si existe caso de catálogo `automated`, registra resultado agregado; los intentos no concluyentes lo dejan pendiente. No se acredita validación funcional ni commit. Resultados detallados permanecen en memoria del agente (hasta 40 jobs), resumen persistente de hasta 40 intentos por entrega y 512 KiB por proyecto; no se persisten logs ni cada tarjeta. Sin reanudación automática tras recarga/desconexión; revisar ejecuciones recientes antes de repetir.
- Validación: 36 suites Node (397 comprobaciones, 385 previas + 12 nuevas), pruebas reales de reporter, casos fallidos/omitidos, scripts sin casos, duplicados y datos parciales. Después de ajustar límites y exportación se repitieron suites relevantes. Sintaxis: 217 TS/TSX, 68 CSS, 868 importaciones locales, sin errores. Node 22.16 Linux. `npm ci --offline` bloqueado por ENOTCACHED (Zustand); build integral, tipado semántico completo, React, Windows e IndexedDB real pendientes. El agente no es sandbox: usar solo ZIP y comandos de confianza. El diagnóstico/commit independiente es v0.30.2.

## v0.30.2 — Diagnosis & Commit
- Transición automática a pantalla independiente al guardar el resultado de la suite; contadores reales, estados fallido/no concluyente y retorno al mosaico. Consulta histórica sin ejecutar.
- Mensaje editable sugerido por manifiesto o recuento factual de archivos. Copia del mensaje y commit local opcional mediante agente con autorización Git. La rama y cantidad de archivos se confirman; sin push.
- Huella SHA-256 del inventario verificado, raíz y exclusiones asociada al resultado. Reescaneo antes de stage/commit, comprobación de propuesta, HEAD/rama, cambios ajenos, índice parcial y rutas ocultas; entregas con resolución manual y resultados previos sin huella requieren revisión/repetición o Git manual. Registro de hash, rama, mensaje, job y fecha en la entrega y exportación.
- Se añaden tipos `TestReport` y `AuthorizedCommand.reporter` ausentes en el cliente anterior. User Test completo queda para v0.30.3; el acceso actual informa que está pendiente y no valida la versión.
- Validación: 37 suites Node, 406 comprobaciones (397 previas + 9 nuevas). Tras ajustes de huella/exportación se repitieron diagnosis, AI context y Test Center. Sintaxis 219 TS/TSX, 69 CSS, 880 imports locales sin errores. `npm ci --offline` bloqueado por ENOTCACHED (Zustand). Pendientes: tipado integral, build Vite, React, Windows, IndexedDB y prueba E2E del botón de commit. Las operaciones stage y commit no son una transacción atómica; ante error comprobar índice/HEAD antes de repetir.

## v0.30.3 — User Test Studio
- Transición directa desde diagnóstico; sesión automática vinculada al job de pruebas y huella de inventario. Reescaneo físico antes de iniciar, lanzar la app y cerrar. Reanudar sesión del mismo job sin duplicar; un nuevo job conserva sesiones anteriores. Aprobación humana independiente del resultado técnico y de `verifiedAt`; cierre de versión en v0.30.4.
- Anotaciones espontáneas con fecha, Ctrl+Enter y guardado de texto pendiente al cerrar. Capturas adjuntas o pegadas mediante Evidence Manager, hasta 30 por sesión; no captura automática de pantalla. Hasta 100 notas de 4096 bytes, 40 sesiones por entrega y 512 KiB de metadatos por proyecto. Los adjuntos viven en IndexedDB; escritura de adjunto y referencia no es atómica y puede quedar evidencia sin vínculo ante fallo. Exportación explícita ZIP con JSON de sesión y capturas verificadas; no se envía a IA ni genera solicitud remota. Exportación normal de contexto incluye metadatos y conteos, no notas ni capturas.
- App en ventana externa, manualmente o con comando `user-test` autorizado en la configuración externa del agente. Enlaces loopback anunciados por el proceso, salida de proceso y cancelación; no iframe ni captura de consola del navegador. El límite existente es 120 s; para pruebas largas abrir app manualmente. No sandbox. No certifica disponibilidad de URL ni ejecución externa. El cierre requiere detener proceso autorizado; revalidación no atómica respecto a procesos externos.
- Validación: 38 suites Node ejecutadas con salida 0, 11 comprobaciones nuevas (417 acumuladas según recuento previo). Repetición de AI context y Development Events después de actualizar exportación. Sintaxis 221 TS/TSX, 70 CSS, 890 imports locales sin errores. `npm ci --offline` bloqueado por ENOTCACHED (Zustand); pendientes build integral, tipado completo, React, Windows, IndexedDB y prueba E2E de lanzamiento.


## v0.30.4 — Automatic Versioning
- Aprobar User Test transiciona automáticamente al cierre; reapertura desde Pruebas muestra diagnóstico/cierre registrado sin repetir suite. Se mantiene el identificador de la entrega, no se fabrica SemVer. `Delivery.releases` contiene recibos históricos por job, ligados a sesión humana, huella de inventario, snapshot definitivo, conteos y hash de commit si corresponde exactamente al job. No modifica `verifiedAt` ni las comprobaciones manuales heredadas. No declara estabilidad o publicación.
- Captura completa de archivos admitidos por las reglas del workspace, validación de bytes de snapshot, comprobación de evidencias vinculadas, ausencia de procesos activos del agente y nuevo escaneo físico antes de registrar cierre. ID determinista por proyecto/entrega/job para reutilizar una captura guardada si el registro se interrumpe. Operación idempotente por job; una nueva suite conserva cierres anteriores. Límite 40 cierres por entrega y 512 KiB de metadatos por proyecto.
- Vista independiente de finalización con exportación del snapshot definitivo y del contexto documental vigente; historial con filtro de cierres y exportación comprobada por huella. El manual maestro generado incorpora el cierre, arquitectura conserva inventario generado, especificaciones manuales permanecen intactas. Exportación de contexto incluye recibos y evento `delivery.closed` relacionado con aplicación y snapshot. No se escriben documentos físicos del repositorio ni se infieren requisitos.
- Validación: 39 suites Node con salida 0; 430 comprobaciones (417 anteriores + 13 nuevas). Sintaxis 223 TS/TSX, 71 CSS, 907 importaciones locales sin errores. Pruebas de cierre con adaptadores simulados de persistencia y agente; no equivalen a prueba E2E en navegador. Build y tipado integral pendientes (dependencias sin caché en la entrega anterior), así como React, IndexedDB real y Windows. Captura y guardado de recibo no constituyen una transacción atómica; pueden quedar snapshots sin enlace y no se garantiza exclusión de procesos externos ni persistencia multiventana.
- Siguiente: v0.31.0 Agent Development Studio; no estable todavía.


## v0.31.0 — Agent Development Studio
- Desarrollo ofrece dos modos: ZIP y agentes, sin formularios de metadatos. El nuevo estudio recibe una intención natural, comprueba el inventario físico y genera una solicitud JSON con identidad, referencia SHA-256 y roles. Conserva el recorrido ZIP existente.
- `agent-development.ts` registra solicitudes, procesa lotes de eventos declarados con secuencia, ámbito, dependencias y estados estrictos, deduplica repeticiones y conserva el historial local. La red visual y el inspector reflejan datos importados, no una ejecución simulada. Cierre de seguimiento local no cancela al agente.
- Correlación declarada de ZIP estructurados por proyecto y contextId; el botón dirige al importador seguro existente. No se escribe, ejecuta código ni llama a API desde el nuevo estudio. Contrato para agentes propios: `docs/AGENT_DEVELOPMENT_PROTOCOL.md`. No se ha conectado Pairtial Core todavía.
- Validación: 40 suites de Node ejecutadas correctamente, 12 comprobaciones nuevas del motor (442 acumuladas según conteo anterior de 430). Sintaxis de 225 TS/TSX, 72 CSS y 917 importaciones locales comprobadas; build completo, React, Windows y persistencia real pendientes.
- Siguiente: v0.31.1 Technical Planning & Decision Engine; decisiones estructuradas y revisión de planes.

## v0.31.1 — Technical Planning & Decision Engine
- Revisión técnica sin formularios: importar especificación estructurada del agente, ver archivos previstos y criterios de prueba, escoger alternativas mediante tarjetas y aprobar estrategia. No se selecciona automáticamente la recomendación del agente. Admite cero decisiones adicionales.
- Las solicitudes nuevas exigen aprobación de la revisión antes de admitir eventos de inicio de Engineer/Quality. Las solicitudes antiguas conservan su comportamiento. Identidad y huella de referencia obligatorias; rutas seguras, revisión consecutiva e historial de propuestas, máximo ocho revisiones, 64 KiB por propuesta y 256 KiB por historial de agentes. Tras aprobación la propuesta no se sustituye; una estrategia distinta requiere nueva solicitud.
- Reinspección física y protección frente a cambios concurrentes en el store al aprobar. Comprobante JSON con plan, SHA-256, opciones elegidas y fecha. No es firma, no valida resultados ni autoriza escrituras. No se ejecutan agentes ni se impone todavía el alcance del plan a las entregas ZIP.
- Validación: 41 suites de Node ejecutadas sin error (excluidos dos generadores de pruebas de navegador); 10 comprobaciones nuevas, 452 acumuladas según el conteo anterior de 442. El test anterior de agentes conserva un fixture explícito de protocolo legado; los nuevos tests verifican la barrera. Sintaxis de 227 TS/TSX y 73 CSS, 930 importaciones locales comprobadas. Instalación npm offline bloqueada por Zustand ausente de caché; build, tipado completo, React, Windows y persistencia real pendientes.
- Siguiente: v0.31.2 Implementation & Supervision.

## v0.31.2 — Project Creation Redesign & Managed Repositories
- Prioridad modificada por solicitud del usuario: simplificación de creación de proyectos antes de continuar Implementation & Supervision. Cambio visible de marca a Pairtial Glass; claves de persistencia históricas conservadas.
- Nombre prominente, tarjetas de origen, selector de framework/lenguaje, identidad visual inferior. Sin campos de descripción, objetivo, fecha ni revisión documental obligatoria.
- Agente opt-in con `--managed-dir` y `--npm-cli`: Vite oficial en staging con plantilla permitida y Git init main; importación de ZIP con contenido validado por hash, exclusiones y sin ejecutar scripts. Repositorios internos autoautorizados; inventario real y registro sin elegir carpeta externa. Colisiones no sobrescriben.
- La sesión muestra archivos realmente leídos y navega a la página del proyecto. Contexto existente se importa cuando corresponde sin afirmar revisión humana. Los proyectos anteriores no se migran. El repositorio gestionado no admite desvinculación desde Workspace Binding.
- Verificación: 452 comprobaciones de 41 suites anteriores, más 13 comprobaciones de dos suites nuevas (465 en total); 228 TS/TSX, 73 CSS, 937 importaciones locales analizadas. HTTP real y Git real en Linux, generador npm simulado para comprobar argumentos y creación de archivos. npm ci offline bloqueado por Zustand. No se ha comprobado create-vite contra registro real, Windows, React o persistencia real en navegador.
- Límites: 32 MiB por importación de contenido admitido, máximo 2500 archivos; solo plantillas Vite web en origen nuevo. No instala dependencias, no hace commit/push inicial, no conserva historia Git de ZIP. Configuración de comandos de test por raíz sigue siendo explícita. Si la respuesta se pierde tras publicar el repositorio o falla la persistencia, el repositorio físico puede quedar sin ficha; conservarlo, no sobrescribir ni borrar. Eliminar ficha no borra disco.
- Siguiente: retomar Implementation & Supervision y rediseño de la página del proyecto según instrucciones.

## v0.31.2-hotfix.1 — Corrección de recarga durante creación
- Base: `pairtial-glass-v0.31.2-src.zip`. Se identifica vigilancia Vite no aislada como causa probable del reinicio reportado. Se excluyen repositorios y respaldos de vigilancia, servicio de archivos y lint.
- Recuperación por raíces gestionadas identificadas por el agente. Botón para actualizar inventario de raíces y recuperar las que carecen de ficha, sin nueva creación física. Se rechaza duplicar vinculaciones.
- Pruebas específicas: configuración Vite inspeccionada con adaptador, 6 comprobaciones de cliente y 8 HTTP con Git real. Sintaxis: 228 TS/TSX, 73 CSS, 938 importaciones locales. No se ejecutó Vite real ni Windows; no se confirma todavía la corrección en navegador.

- Suite acumulada: 467 comprobaciones PASS en 44 suites Node (excluidos generadores de pruebas de navegador); ALL_OK.


## v0.32.0 — Glass Desktop Foundation
- Integración Electron 45.5.0 independiente del paquete React; ventana, perfil estable, protocolo propio, IPC limitado y motor existente en proceso principal con puerto efímero y token no expuesto. Las operaciones siguen pasando por las validaciones anteriores. No requiere Vite ni agente en terminal al abrir la compilación. La CLI anterior continúa disponible.
- Detección inicial Node, Git y npm; uso de Node externo para el generador y comandos autorizados. Config opcional fuera del ZIP, no instalación automática de herramientas. Conservación de repositorios y respaldos; no renombrar la carpeta ni operar simultáneamente con la CLI.
- Transferencia explícita de estado anterior por archivo de perfil, 17 claves conocidas, tres bases IndexedDB, blobs con hash, destino vacío, marcador de importación interrumpida, límite 256 MiB. Sin copiar permisos del navegador, fusionar perfiles o migrar físicamente repositorios. Pantalla de bienvenida antes de hidratar stores.
- Validación ejecutada: **46/46 suites de Node, 485 comprobaciones PASS** (467 anteriores, 12 nuevas del motor y adaptador, 6 del codec de perfil). Git y HTTP reales con repositorios temporales, bytes/respaldos, reinicio, comandos autorizados con Node externo, rutas permitidas, respuesta binaria y degradación de herramientas. 231 TS/TSX, 74 CSS, 949 imports locales, sin errores de sintaxis o resolución local. Comprobación semántica aislada del bridge/codec con TypeScript 5.8.3, Node 22.16. Todos los JS/MJS/CJS comprobados con node --check.
- Bloqueos: registro npm no alcanzable (EAI_AGAIN); npm ci offline ENOTCACHED (Zustand); instalación Electron/lockfile independiente ENOTCACHED; build incompleto por tipos de vite/client y node ausentes. Los harness HTML se generaron, pero Chromium bloqueó navegación localhost por política del entorno (ERR_BLOCKED_BY_ADMINISTRATOR). No se ejecutó Electron ni se validó IPC real, perfil IndexedDB real, render React, build integral ni Windows. Los 485 resultados son pruebas Node, no certificación E2E.
- Siguiente: v0.32.1 Native Bridge, con aceptación manual de la fundación antes de ampliar el transporte.

## v0.32.0-hotfix.1 — Corrección del bloqueo de compilación TypeScript
- El usuario confirmó instalación de npm y Electron en Windows. `tsc -b` reportó seis errores antes de iniciar Vite/Electron (4 TS1294, 1 TS2367, 1 TS6133).
- `RemoteDirectory` declara propiedades y realiza asignaciones explícitas en el constructor, conservando comportamiento y `erasableSyntaxOnly`. `WorkspaceOverview` elimina la comparación inalcanzable con `docs` (contexto sigue accesible). `getPlannerCandidates` deja de extraer `preferences` sin utilizar, conservando el contrato de entrada.
- Sin cambios de dependencias, configuración de TypeScript, persistencia ni motor Electron. Se conserva versión npm 0.32.0; etiqueta visible y entrega identifican hotfix.1.
- Regresión ejecutada: 46/46 suites Node, 485 líneas PASS; transpilación de los tres archivos con TS 5.8.3 sin diagnósticos, sin propiedades de parámetros. npm ci offline bloqueado por Zustand no cacheado; compilación integral con TS 6.0.3 y arranque Electron Windows pendientes de verificar.
- En instalación existente basta extraer el código actualizado y ejecutar `npm run desktop`; no hace falta reinstalar dependencias. No ejecutar npm audit fix indiscriminadamente.
- Siguiente: verificar build y ventana real antes de v0.32.1.


## v0.32.1 — Native Bridge · primer laboratorio visual
- Base hotfix.1. Mantiene perfil, repositorios, backups, stores y modo web. El usuario confirmó apertura de la versión anterior en Windows; no se extrapola a la versión nueva.
- Se sustituye HTTP interno por adaptador en memoria del mismo handler autorizado, sin socket escuchando en escritorio. IPC conserva allowlist, límites de entrada/salida y controles de raíces, Git, comandos y recuperación. El CLI web sigue usando HTTP autenticado. Reintento de inicio sin volver a pedir tokens; actualizar la conexión nativa mantiene los handles existentes y las operaciones en curso no se reintentan automáticamente.
- Lanzador Node ejecuta el CLI Electron instalado localmente sin shell, eliminando NODE_OPTIONS y ELECTRON_RUN_AS_NODE solo del entorno hijo. Se conserva la configuración global del sistema.
- Selector nativo ZIP para creación/importación y entregas; cancelación no modifica datos, máximo 100 MiB, bytes con nombre/mtime, sin dar ruta absoluta a React. El parser anterior sigue validando el archivo. Drag & drop y modo web conservados.
- User Test incluye vista nativa local mediante WebContentsView, sesión temporal separada sin preload/Node/IPC privilegiado. Se restringe a HTTP(S) loopback con puerto y mismo origen; permisos, ventanas emergentes y descargas denegados. No es aislamiento del proceso servidor que ejecuta la app. El usuario abre una URL ya ejecutándose (sugerida desde salida del comando autorizado o introducida manualmente). Captura PNG real de hasta 10 MiB, vinculada a sesión y entrega por el gestor de evidencias, con miniaturas verificadas. Comparación opcional por deslizador/arrastre o lado a lado contra una sesión anterior aprobada con captura disponible, no comparación semántica de CSS. Sin inventar imágenes de builds antiguas.
- UX: crear, incorporar, probar, conservar/descartar es el norte; la información de ingeniería queda disponible, no se añade como requisito de inspección. El piloto mantiene los requisitos existentes de entrada a User Test. La simplificación integral del ciclo, galería global, panel de gestures/anotaciones, lanzamiento automático y comparador avanzado de estilos siguen en fases posteriores.
- Validación de código: 492 comprobaciones PASS en 47 suites; 7 nuevas pruebas de entorno de lanzamiento, política y geometría de preview, transporte y selector ZIP, selección de capturas históricas. Se verificó motor real con archivos, Git, respaldos y comandos sin listener. Análisis sintáctico de 234 TS/TSX, 75 CSS y 967 imports locales. npm ci offline bloqueado por caché ausente de Zustand; compilación integral, comportamiento de WebContentsView, captura real, selector nativo y prueba visual en Windows pendientes. No se declara estable.


## v0.32.2 — Environment Manager · preparación visual
- Reutiliza v0.32.1 sin migrar perfil, claves, repositorios, backups ni alterar el ciclo de aplicación/validación anterior. Consulta nativa explícita y de solo lectura de herramientas; versiones reales de Node, npm y Git con argumentos fijos, timeout y salida limitada. Sin ejecutar scripts de proyectos ni instalar dependencias. Las rutas de herramientas se resuelven al arrancar, por lo que nuevas instalaciones requieren reiniciar Glass. Cache de las comprobaciones de versión de 15 s.
- Detección en raíz autorizada: package.json, gestores/lockfiles, tecnologías declaradas, nombres de scripts habituales y presencia física de bibliotecas directas (hasta 200). Reconoce marcadores de Godot/Rust/Python/HTML sin gestionar esos runtimes. Distingue no encontrado, no comprobado, configuración ambigua y preparado para intentar arrancar. No comprueba versiones, dependencias transitivas, compatibilidad ni ejecución. Se rechazan raíces no autorizadas, no se siguen enlaces y la lectura del manifiesto es acotada y verificada; cambios externos concurrentes siguen siendo posibles. No se devuelven scripts completos, rutas absolutas ni secretos.
- Tarjeta Pearl de preparación en resumen, User Test y panel de motor integrado. Resultado comprensible con detalles opcionales, no es un requisito previo para probar ni incorporar builds. Para raíces web o referencias manuales no se simula diagnóstico.
- Native Preview: presets PC/Tablet/Móvil cambian dimensiones de la superficie WebContentsView. Tablet hasta 768 px, móvil hasta 390 × 844 px, acotados a la ventana y zoom de Glass. No emulan hardware ni navegador móvil; se mantienen las capturas y comparación previa. No se habilita ejecución de proyectos no autorizados.
- Validación ejecutada: 48/48 suites Node, 503 líneas PASS (492 anteriores y 11 nuevas). Pruebas de versión real Node, archivos reales, dependencias, rutas, marcadores, seguridad de raíz y endpoint nativo. Análisis sintáctico: 235 TS/TSX, 76 CSS, 972 imports locales; node --check del motor y escritorio. npm ci offline bloqueado ENOTCACHED por Zustand; build integral, Electron/IPC real, tamaños de viewport y render Windows pendientes. No se declara estable.
- Preparación e instalación automática de dependencias, ejecución y pruebas de nuevas builds siguen en v0.34.2; esta versión no descarga runtimes, no modifica PATH, no instala paquetes ni ejecuta comandos no autorizados. Siguiente: v0.32.3 Managed Repositories, consolidación de persistencia y recuperación.

## v0.32.3 — Managed Repositories · biblioteca local
- Reconcilia fichas y repositorios por identidad física exacta, no por nombre.
- Actualización real del catálogo al abrir Proyectos y mediante botón. El motor conserva raíces externas autorizadas, revoca las gestionadas ausentes y rechaza cambios en la identidad de la carpeta contenedora.
- Recuperación de repositorios sin ficha desde Proyectos. No ejecuta código, no sobrescribe archivos. Si existe un workspace huérfano con la misma identidad, recuperar su ficha mantiene el projectId, contexto, referencias de capturas, snapshots e historial; identidad visual y nombre de ficha se reconstruyen con valores por defecto.
- Advierte si una carpeta no se localiza o si varias fichas reclaman un repositorio. No reasigna automáticamente por nombre ni borra datos. No se detectan carpetas fuera del almacenamiento autorizado.
- Conserva la infraestructura visual de v0.32.1 y v0.32.2. Siguiente: v0.33.0 — identidad Lucid Build y navegación, sin volver a implementar los motores.
- Validación: 513 comprobaciones superadas en 50 suites (503 anteriores y 10 nuevas). Análisis de sintaxis de 237 TS/TSX, 77 CSS y 981 imports relativos sin errores. npm ci --offline bloqueado por Zustand 5.0.15 ausente de caché; compilación integral, recuperación de fichas en UI y Electron Windows pendientes.

## v0.33.0 — Lucid Build Identity & Navigation

- Nueva marca vectorial de placas translúcidas, navegación Studio / Projects / Playground / Gallery / Library y acceso separado Developer Tools.
- Playground conecta con incorporación y pruebas existentes; Gallery conecta con historial real; Library informa que su catálogo aún no existe. Las portadas son arte Pearl, no capturas.
- Developer Tools conserva acceso a inspección por proyecto y rutas personales anteriores. Studio conserva el dashboard previo hasta v0.33.1. No se cambian contratos IPC, almacenamiento ni permisos.
- Navegación adaptativa, foco visible y respeto a movimiento reducido.
- Verificación: consultar VALIDATION_v0.33.0.md. Siguiente: v0.33.1 Studio.

### v0.33.0 — Corrección visual del menú (solicitada por el usuario)
- Se restaura el Sidebar de v0.32.3 exactamente, salvo el indicador de versión.
- Se retiran los estilos específicos del menú Lucid; se conservan las rutas nuevas, sin añadir accesos visuales no aprobados.
- Cualquier cambio de diseño futuro requiere aprobación explícita previa del usuario.
- Verificación: comparación de fuentes con v0.32.3; pendiente ejecución visual en Electron.

## v0.33.1 — Project Workspace (roadmap reformulado y aprobado)
- Dashboard de constancia, mosaico y menú global preservados (solo número de versión).
- Entrada por defecto al espacio creativo; inspector derecho opcional conserva las secciones técnicas y sus URLs explícitas.
- Historial horizontal de entregas reales, selección sin restaurar archivos, miniaturas solo de evidencias existentes.
- Acceso a User Test si la referencia y suite son elegibles; en otro caso se dirige a pruebas o historial. Se conservan los controles de autorización e inventario.
- HoldConfirm: pulsación continua de 1100 ms, ratón/táctil/teclado, cancelación al soltar, perder foco o salir del control. Aplicado a aprobación humana existente. No publica ni ejecuta Git.
- Paradigma anti-formularios: acciones principales grandes, iconos vectoriales, respuesta a la interacción; futuras decisiones GitHub mediante tarjetas visuales, no radio buttons.
- Product Discovery se planificará aparte: intención, segmentación humana y traducción a especificaciones técnicas, sin decisiones de producto no autorizadas.
- Siguiente v0.33.2 Application Viewer: integración directa de ejecución en lienzo. Autoarranque al crear en v0.33.3; GitHub en v0.34.3.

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

Validación: 61/61 suites aprobadas; compilación bloqueada por tipos vite/client y node ausentes. La provisión desde la interfaz y Electron no se probaron de extremo a extremo. Siguiente: v0.35.3 comparación visual y funcional, previa aprobación.


## v0.35.3 — Build Comparison
Comparador de dos entregas por ID, accesible desde Gallery y Timeline. Reutiliza capturas verificadas y sus URLs existentes; permite escoger evidencia por lado y seleccionar otra build. Modos antes, después, deslizador, lado a lado, superposición y mapa RGBA de diferencias. El mapa exige dimensiones idénticas y un máximo de 8 millones de píxeles, no reescala para calcular diferencias; cambios de estado y encuadre pueden producir diferencias sin implicar regresión. Resumen de intención, cambios de entrega, comprobaciones, última suite, decisión humana y recibo Git realmente registrados; no ejecuta dos aplicaciones simultáneamente ni deduce capacidades desde screenshots. No modifica repositorios ni evidencias. Dashboard, Pearl y menú salvo versión conservados. Hotfix GitOperations conservado.
Validación: 62/62 suites, incluidas pruebas de comparación de píxeles, selección e identidad y sintaxis TSX. Compilación bloqueada por tipos vite/client y node ausentes; interacción Canvas y Electron no verificada de extremo a extremo. Siguiente: v0.36.0 Experiment Lab, previa aprobación de diseño.


## v0.36.0 — Save Slots
Experiment Lab 1/4. Acceso desde Project Workspace. Guarda el contenido observado de la carpeta vinculada aunque no coincida con la referencia de build, sin commit ni escritura en el proyecto. Reutiliza Snapshot Storage con metadatos explícitos de Save Slot, deduplicación SHA-256 y segundo escaneo de inventario; rechaza procesos activos del agente y cambios de referencia. No es una captura atómica: detener ediciones externas. Nombre e intención opcionales, tarjetas ilustradas y HoldConfirm. Si el inventario coincide con la build actual, vincula una captura previa verificada como referencia, no como captura nueva del slot. Si no hay evidencia válida, muestra un icono. Recuperación y exportación por Time Travel, en repositorios independientes; no instala ni inicia aplicaciones históricas automáticamente. Límites existentes de snapshots (2500 archivos, 200 MiB total, 50 MiB por archivo) e importación gestionada (32 MiB). No guarda RAM, estado de ejecución, dependencias ni archivos excluidos. Almacenamiento IndexedDB local, exportar copias de seguridad. Dashboard, Pearl, menú salvo versión y galería conservados.
Validación: 63/63 suites, incluida prueba de ámbito, identidad, exportación verificada y sintaxis TSX. Compilación bloqueada por tipos vite/client y node ausentes; persistencia y recuperación desde Electron no probadas de extremo a extremo. Siguiente: v0.36.1 Experimental Variants, previa aprobación.


## v0.36.1 — Experimental Variants
Experiment Lab agrupa proyectos registrados por experimentOrigin (projectId, slotId, createdAt). Reutiliza Time Travel, verificación de snapshots y Managed Repositories para crear copias independientes. Cada alternativa conserva sus propios registros y evidencias; las portadas históricas se identifican como tales. No se fusionan archivos, no se inicia ejecución paralela ni se cambia el proyecto original. Las copias requieren Git y Managed Repositories; mantienen el límite de importación de 32 MiB. Siguiente: v0.36.2 Parallel Experiments, previa aprobación.

Validación v0.36.1: 64/64 suites aprobadas; compilación bloqueada por tipos vite/client y node ausentes; Electron no verificado.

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

## v0.39.1.5 — Sequential Build Runner (entrega parcial)
- Aplicador de cadenas archivadas mediante el flujo seguro existente, selección de política de tests y errores, pausa en límites de build, journal en el workspace, reconciliación explícita tras interrupciones.
- Mantiene una entrega pendiente como máximo; no inventa aprobaciones. Tests fallidos ignorables solo con referencia verificada; escrituras inciertas bloqueadas.
- Pruebas del coordinador con adaptadores simulados y regresiones del agente HTTP de recuperación. No se verificó el flujo de 48 aplicaciones reales integrado en Electron. Compilación bloqueada por dependencias faltantes; no se ejecutó la suite completa.
- Siguiente: GitHub Remote Integration; luego Chain Git Integration.


## v0.39.1.6 — GitHub Remote Integration (partial)

The existing project Git panel now exposes remote HEAD inspection, fetch and non-force push with a preview fingerprint and HoldConfirm. Only an externally configured `origin` matching `https://github.com/OWNER/REPO.git` is supported; extra local Git configuration keys are rejected. The engine uses the trusted Git executable, isolated Git configuration and the fixed Git Credential Manager helper `manager` (no Glass credential storage, no interactive prompts). Authenticate externally first; availability of the helper depends on the installation. Fetch updates the current branch tracking ref without checkout and verifies it against the remote. Push requires a clean observed tree, an up-to-date fetched remote ancestor for existing divergent HEADs, and publishes the reviewed local commit. No force, tags, pull with physical changes, repository creation or OAuth. Remote status may become stale immediately; network failures can occur after a remote side effect, so inspect before retrying. A push publishes reachable commit history, not just the current diff; inspect history for sensitive data before authorizing.

Validation: eight new tests with real local Git and simulated network, 13 existing Git operation tests, nine integration tests and build Git/navigation suites passed. TS/TSX syntax only; full build fails TS2688 (missing vite/client and node types). No actual GitHub credentials/network publication, Windows Credential Manager or Electron UI validation. Internal SemVer 0.39.2-operations.6; visible version v0.39.1.6. No dashboard changes.

## v0.39.1.7 — Chain Git Integration
- ChainRun conserva configuración Git opcional (rama, HEAD inicial, solicitud de push); cada fila mantiene checkpoint committing/committed/blocked y hash. El HEAD esperado avanza únicamente tras un commit confirmado. La aprobación humana sigue separada.
- El adaptador reutiliza build-commit del agente, comprueba inventario y rutas exactas, hashes, rama, padre y árbol limpio. Los recibos por entrega registran cadena, snapshot, hash, estado de pruebas y publicación observada. Un fallo Git no se puede omitir si dejaría cambios mezclados; un ZIP inválido previo a escritura o tests fallidos siguen la política existente.
- Push final opcional con vista previa y HoldConfirm adicional, origin HTTPS GitHub configurado, sin force. No se publica automáticamente ni se almacena credencial. La comprobación remota es puntual. Si se pierde el recibo de un commit realizado, requiere resolución manual, no reintento ciego. No existe exclusión distribuida entre ventanas o procesos externos.
- Se preserva Pearl. Versión interna SemVer 0.39.2-operations.7. Pruebas específicas aprobadas; simulación de 48 commits, operaciones Git locales reales verificadas por separado, remoto simulado. Build completa bloqueada por TS2688 (vite/client y node), Electron y Windows pendientes.

## v0.39.1.8 — Developer Experience / Native CMD
DX01–03: acciones nativas Windows en el visor, descubrimiento de npm/Vite y ejecución en la raíz autorizada. DX04: instalación explícita, no automática; revisar inventario después de cambios. DX05–06: supervisor existente, puerto fijo y detección TCP, detención/reinicio de CMD mediante árbol de procesos (sin certificación Windows). DX07: tareas de pruebas y CMD separados, se mantienen los comandos configurados. DX08: GitRemote usa GitBranch. Siete suites seleccionadas pasan en Linux; nueve pruebas nuevas de contrato, sin lanzar CMD real. Compilación bloqueada por TS2688 (vite/client y node). Pendientes: navegación al Resumen y Git Setup (0.39.1.9), Commit Workflow (0.39.1.10), Unified Build Import (0.39.1.11), Desktop Distribution. No se modifica Pearl ni la estructura de navegación.

## v0.39.1.9 — Project Entry & Git Setup
DX09–10: direct navigation to explicit overview after successful creation (no delay, no implicit server launch). DX11: large clickable Git card in existing overview. DX12–15: preview/confirm authorized GitHub HTTPS empty remote, initialize only if `.git` absent, preserve existing remotes and branch; ordinary repositories on main only. DX16: explicit first-commit preview and protected confirmation, separate push. Reuses existing Git and observed commit statistics. No changes to global Operations Center or build import. Nine selected suites passed; nine Git setup checks after final refinement, using local Git and simulated network. Static navigation checks, syntax checks, not full Electron navigation tests. Full build blocked (TS2688 Vite/Node types). Requires Git local identity, preconfigured credential manager, and tests on Windows. Next: DX17–24 Commit Workflow.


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

### v0.40.24 — Existing Project Adoption & Git Recovery
Existing authorized folders are inspected using the read-only Git endpoint. Up to 100 HEAD-reachable commits are copied into project statistics, never synthesized as Glass deliveries. Git inspection failure does not prevent local adoption; the Git panel exposes diagnostics. The Git panel includes up to 200 cached remote refs (including symbolic refs), configured remote names and truncation indicators. No fetch, checkout, credential retrieval or source relocation is performed. Ordinary repositories only; remote references may be stale.

### v0.40.25 — Minimal GitHub Connection
Existing origin is displayed without requiring reconfiguration. New empty remote setup keeps preview and hold confirmation. Local path tools and remote operations are grouped in disclosures. No Git backend or authentication changes.


### v0.40.26 — Safe Project Deletion
Two explicit deletion modes: remove Glass project data (preserve original code), or move an authorized physical source folder to the OS trash after hold confirmation and a native dialog. A busy engine, pending Git changes, changed folder identity, overlapping roots, or an unauthorized physical source blocks destructive deletion. No GitHub removal or permanent filesystem deletion fallback. Project-scoped workspace, evidence, snapshots, restore records, annotation and idea-board data are cleaned independently; tasks remain detached, historical ledgers and safety backups remain. Local-folder authorization is retained for data-only removal to permit later adoption; full deletion removes its catalog entry after successful trash. Cleanup across browser databases is not atomic; retry data-only if source trash succeeded and later cleanup failed. Actual Electron trash integration and IndexedDB cleanup require Windows verification. Fixed remote symbolic ref naming to preserve origin/HEAD. No new dependencies.

## v0.40.27 — Operational Integration & Regression Tests
- Operational stabilization delivery 7/7; 27/107 roadmap deliveries. Windows acceptance remains open.
- Added a single-fixture lifecycle regression over real Git, persisted external roots, native safe apply, dirty/cancelled deletion and simulated trash. 16 selected suites passed.
- Full build unavailable in the test environment (missing installed Vite/Node types); offline audit cannot establish current advisories. No dependency upgrades or design changes.
- Next planned build: v0.41.1 Shared Project Context, after human acceptance.


### v0.40.28 — Dirty Git deletion hotfix
Explicit native confirmation allows trashing a repository with pending Git changes. Cancellation, identity checks, Git status recheck and trash-only behavior remain. No automatic commit or push.

## v0.40.29 — Build Version Indicators & Paced Git Chains
- Explicit filename version feedback; validation unchanged.
- Sequential commits and optional verified per-build push; persistent error boundaries and 25-second minimum pacing for new Git chains.
- Version-only, detailed and JSON message modes. Automated tests use a simulated clock and publication adapter; Windows/Electron and real GitHub publication still require validation.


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

### v0.40.34 — Archived chain continuation / external HEAD adoption

- Added a deliberate continuation point for existing archived runs, including a manually committed/pushed first build. Prior rows are recorded as `adopted`, not claimed as individually published. Their ZIPs and existing delivery history are retained; no repeated commit or Git history rewrite.
- A new execution can start at a chosen version of an already archived chain without importing the ZIP again. Commit sheets accept either the original complete sequence or the exact remaining suffix, with version/ID mapping preserved.
- Recovery normalizes old root-wrapped snapshot manifests, remaps commit descriptions, adopts the actual clean Git HEAD and current inventory after confirmation, and runs the remaining builds with the existing 25-second interval. It retains real conflict, dirty-tree, transaction and remote checks. If a nested directory was already committed, it warns and preserves it rather than silently deleting tracked files.
- Active runs hide redundant import controls; duplicate selections can be discarded in favor of existing archives. Failed replacement of a commit sheet retains the previous sheet.
- Validation: eight targeted suites passed, including 23 real Git commits and pushes to a temporary local bare remote after a manual v0.0.16 commit, with exact messages and no duplicate v0.0.16. The integration test uses an adapter and a virtual pacing clock; full Windows/Electron/GitHub testing remains pending. Full compilation in the test environment is blocked by missing Vite/Node type dependencies (TS2688). No claim of stable release.
- Planning correction: future feature milestones require a vertical acceptance gate for archive → execute → publish → external recovery → restart; failed milestones must not be represented as stable.

## v0.40.34.1 — Nested Project Foundation: Hierarchical Project Model (1/6)

- Extraordinary phase inserted before the requested v0.40.35 Progressive Build Composer; original 3/12 phase progress remains unchanged. Base is the supplied v0.40.34 source (archived-chain continuation). Keep its recovery features.
- Root projects retain their current `silvana-projects` storage key and `projects` list. A separate `nestedProjects` catalog in the same persisted state holds stable IDs, immediate parent IDs, names, parent-relative paths and creation timestamps. Legacy profiles lacking this field resolve to an empty catalog. Profiles with explicit malformed catalogs are rejected by transfer validation; catalog operations validate persisted data and fail closed.
- Arbitrary-depth ancestry resolves to the top-level repository project ID. Planned build and execution paths are composed from ancestor paths, and Git mode is always shared. No native root registration, permissions, actual folder discovery, file writes, commands, builds or Git operations are enabled for modules yet. A planned scope explicitly carries `authorization: 'unverified'`.
- Reject missing parents, duplicate IDs, cycles, sibling path overlap (case-insensitive lexical comparison), absolute paths, traversal, common Windows reserved names, ADS, short-name aliases, `.git` and `node_modules`. Actual canonical path, junction/reparse-point and repository ownership checks are deferred to the native scope phase.
- Modules are not included in existing root-project screens or legacy operations. Future UI will show direct children only in their parent's dashboard. Leaf unlink changes metadata only. Root removal checks for children before source trash and data cleanup; native cross-process deletion safeguards are still pending. Demo roots cannot register children.
- User-approved scope: unlimited nesting, modules share the root repository, independently allocated nearby runtime ports initially; reverse-proxy path routing is an optional later investigation. Compound chains and independent nested Git repositories are deferred.
- Delivery is incremental because `desktop/` and `scripts/` were not supplied. No new dependencies; package SemVer remains 0.40.34 for compatibility with the existing desktop package, and `glassBuild` plus the sidebar identify the delivery as 0.40.34.1.
- Validation: 10 model/profile checks; eight selected test suites passed, including legacy chain recovery with real local Git. Strict standalone typecheck of the model and syntax checks of six TS/TSX files passed. Full build blocked by missing `vite/client` and Node typings (TS2688); real Zustand browser hydration and native Windows integration not verified here.
- Next: v0.40.34.2 Scoped Workspace & Isolation (requires actual native desktop source). Then navigation, scoped build chains, shared Git engine and runtime/integration gate. No stable release or functional module build import is claimed at this stage.


## v0.40.34.2 — Nested Project Foundation: Scoped Workspace & Isolation (2/6)

- Added a native, session-local scope catalog (`agent/scoped-workspaces.mjs`), with a distinct scope identity and a shared repository root. Native configuration is explicit; renderer metadata alone grants nothing. Parent scope is the nearest registered ancestor; arbitrary depth is supported within filesystem constraints.
- Existing module directories must have exact spelling and canonical paths; symlink/junction redirects, protected names, duplicate paths, independent Git metadata on the authorization path, and overlapping repository roots are rejected. Repository and directory identities are checked again during scope operations.
- `/v1/scopes?root=<repositoryId>` exposes authorized read-only scope metadata without physical absolute paths; `/v1/entries` and `/v1/file` accept the scope ID for reads. Scopes never become ordinary roots. Parent/module inventories exclude registered descendant modules.
- Existing parent `/v1/apply`, `/v1/restore`, and recovery contexts reject writes to protected descendants and ancestor replacement. Module writes remain disabled; Git mutations and starting commands on opted-in repositories are blocked pending coordination. Managed root refresh is blocked while scopes are active; restart with the trusted configuration to refresh identities. Other projects and installations without scope config retain existing behavior.
- Standalone agent supports `--scope-config` using a local JSON array of repositoryPath and relativePath entries; see `agent/scoped-workspaces.example.json`. Configure externally, not from an imported build. Desktop IPC wiring and renderer navigation require the omitted desktop/ sources; no UI change except build label.
- Validation: scoped-workspaces HTTP suite (11 cases) plus 8 existing suites. Linux filesystem and real local Git fixtures; no Windows/Electron validation. Node path checks are defense in depth, not an OS-level sandbox against concurrent local process manipulation. No full build/chain support or Git translation yet. Package SemVer unchanged (0.40.34), glassBuild 0.40.34.2.
- Next: v0.40.34.3 Nested Project Navigation, after desktop/ sources are available; v0.40.34.4 Scoped Build Chains; v0.40.34.5 Shared Repository Git Engine; v0.40.34.6 Module Runtime & Integration Gate.


## v0.40.34.3 — Nested Project Foundation: Nested Project Navigation (3/6)

- Added a direct-child Subprojects panel to each parent dashboard with rounded cards, parent-relative name/path registration and hold-to-confirm. Registration never creates, moves, installs or modifies physical files. It is blocked when the root has an open chain or the parent reports an active import/deletion. Root projects remain the only entries in the existing global project list and selectors.
- Added a dedicated `/projects/:projectId/modules/:moduleId` route; validates the actual repository ancestry, supports arbitrary depth, provides clickable ancestor breadcrumbs and immediate-parent return. The module dashboard uses its own identity for version summary and never mounts the legacy root DevelopmentPanel, GitIntegration or runtime tools. Leaf records without a development workspace may be unlinked by hold-confirm; source and native configuration are not changed.
- Read-only inspection queries `/v1/scopes` for the exact composed relative path and then `/v1/entries` by its native scope ID; no general root handle is exposed and no permission is inferred from catalog metadata. Errors and absent authorization are visible. The result is a point-in-time inventory of direct entries only.
- Conservative temporary UI gate: a root with registered modules opens its dashboard and does not mount legacy build, file, Git, runtime and other non-dashboard workspace tools until integrated scope support is available. Unlinking the last empty leaf restores ordinary navigation if no registered modules remain. This is a renderer guard, not a protection against external processes or other clients. Native agent protections still require trusted scope configuration. Root projects without modules retain their tools; opening a project with no tab now defaults to Dashboard, and explicit Playground URLs preserve application navigation. No other global dashboard redesign.
- Desktop and scripts sources still absent; no Electron folder picker, IPC changes, native automatic authorization, build writes, Git mutations or independent ports implemented in this delivery. Do not use module chains until scoped build and Git gates are completed.
- Validation: 7 new route/client checks (including actual HTTP requests to a native agent with a real temporary Git repository); 8/9 selected suites passed. The project deletion suite is blocked by missing desktop/engine.mjs, not verified. Ten changed TS/TSX files passed syntax transpilation; strict standalone navigation model typecheck passed. Full build remains blocked by missing vite/client and node typings (TS2688); no actual browser/Electron UI validation. No npm dependencies added. SemVer remains 0.40.34; glassBuild and sidebar are 0.40.34.3.
- Next: v0.40.34.4 Scoped Build Chains, requiring the omitted desktop/ and scripts/ to integrate safely.

## v0.40.34.4 — Nested Project Foundation: Scoped Build Chains (4/6)

- Explicit native `--scope-write yes` with a trusted external scope catalog and external backup directory; defaults to read-only. Only authenticated native scope IDs can reach apply/restore/recovery. Generic root listing, Git and commands still exclude modules. Repository-level durable lock coordinates parent, siblings and descendants; journals and recovery ownership remain scope-specific. One agent process/backup directory per repository is required; no concurrent external edits or OS sandbox guarantee.
- Nested dashboard opens the existing Build Chain Import and Sequential Build Runner through a dedicated scoped adapter. Exact root/catalog verification, initial module inventory, module-relative path checks, protected descendant rejection, separate archived/linked delivery snapshots, pre-write backup, changed files only, exact post-write inventory verification, and module-local delivery history. Partial/full ZIPs use merge-only semantics; identical content records a delivery without rewriting it. Reuses pause/error/skip policy; uncertain writes require journal review and reconciliation. No commands/tests, commits, pushes, composed chains or new root repos. Parent operational UI stays held as in v0.40.34.3.
- Recovery list and preview/confirmation available in the module dashboard; restore/recovery backend is scoped. Explicit recovery of an interrupted write is limited to journal-supported rollback/release, not arbitrary historical version selection. Metadata includes pending delivery/source/backup identity; no automatic adoption of external changes. Full ZIP destination identity is user-selected, not inferred from package names.
- Validation: 9 native scoped chain tests, 4 client/plan tests using real ZIPs and HTTP/native agent against temporary Git repositories; nine prior selected suites passed (92 regression checks, total 105). Syntax transpilation for eight changed TS/TSX files and Node syntax checks for four agent modules passed. Full TypeScript build blocked by absent vite/client and node definitions (TS2688). No React/Electron rendering or actual IndexedDB/browser persistence test, nor Windows execution. Standalone opt-in route is available; Electron integration remains blocked by missing desktop/ and scripts/ in supplied archive. No dependency changes; npm SemVer remains 0.40.34, glassBuild v0.40.34.4.
- Next: v0.40.34.5 Shared Repository Git Engine (path translation, commits confined to module changes, shared HEAD/branch and publication coordination); v0.40.34.6 Module Runtime & Integration Gate. Resume original v0.40.35 after these two builds.

### v0.40.34.5 — Shared Repository Git Engine (Nested Project Foundation 5/6)

- Scope-specific native Git capability maps module paths onto the one authorized repository; verifies completed apply journal identity, hashes, exact paths, current branch, existing HEAD, and whole-repository index/worktree before committing. Preview fingerprints bind scope and journal. No arbitrary stage/branch/switch or empty commits.
- Scoped chain adapter reuses commit message editor, paced commits, explicit publication choices and verified remote HEAD; default module publication is off. Per-module receipts are stored independently. An ambiguous commit with no persisted receipt requires manual review rather than guessing or retrying. Git Workspace exposes shared HEAD, branch, origin and module receipts, not independent branches.
- Remote operations use existing strict HTTPS GitHub policy; push publishes whole branch. CI status integration proposed for original Git Workspace v0.40.39, not part of this build. Tests/runtime, parent workspace integration, and Electron authorization remain pending; no desktop/ or scripts/ sources provided. Full build blocked by unavailable vite/client and node types. No new dependencies. Local tests use real Git and HTTP, remote tests simulated; no live GitHub or Windows validation.

### v0.40.34.6 — Module Runtime & Integration Gate (Nested Project Foundation 6/6, experimental implementation)

- Explicit `--scope-runtime yes` with an external trusted command configuration, native scope catalog and backup directory; no implicit command permission from catalog metadata. Shared repository remains a single Git root. Explicit commands for parent and module IDs use the correct cwd. Dedicated grouped execution supports up to eight distinct loopback Vite server ports (fixed configuration; no automatic assignment), one running job per scope, and exclusive ordinary tasks. Existing generic parallel experiments remain limited to two. The repository-level recovery lock gates both parent and child starts; existing agent-wide command/mutation gates are retained. No concurrent writes/commits while a server or task is active.
- Runtime dashboard panel for parent and nested modules reuses authorized commands, in-memory output, readiness probes and independent stop controls. Starts require hold-confirm. Jobs do not stop when navigating. No changes to the general dashboard or global module catalog. An explicitly authorized exclusive task ID `test` can be selected for per-build tests after verifying module binding and command revision; process exit/report and existing inventory verification drive the result. No test is inferred from a delivery. Example configuration uses ports 3430/3431, configurable fixed ports. No path-based reverse proxy, native CMD windows, automatic port assignment, OS sandbox, orphan recovery after agent crash, or integrated Electron authorization in this increment.
- Integration gate remains OPEN: desktop/ and scripts/ missing, full TypeScript build and real Windows/Electron validation not possible from the supplied base. Parent legacy build/Git operations still restricted with registered modules; no production recommendation. Six planned experimental increments delivered, not six production-validated increments. Original roadmap v0.40.35 Progressive Build Composer can resume on this experimental foundation while tracking the open gate. SemVer unchanged, glassBuild/sidebar v0.40.34.6. No npm dependencies added.
- Validation: 8 new agent HTTP/runtime tests and 4 client tests; 14/14 selected suites after updating the earlier navigation assertion that expected runtime to remain permanently disabled. Real local child processes and HTTP fixtures, not actual Vite/Electron. Eight TS/TSX syntax transpilation checks and two Node syntax checks passed. `npm run build` failed TS2688 because vite/client and node types are absent. Complete integration remains pending.

### v0.40.35 — Progressive Build Composer (Fase I-C, 4/12; incremental experimental)
- Original roadmap resumed after Nested Project Foundation 6/6 experimental increments. Same BuildChainImport used by normal workspaces and modules; no changes to the dashboard layout, agent authorization, Git engine, or native command runner.
- Existing selected ZIPs are retained on each new batch. Sort each incoming batch numerically only; preserve prior manual order, stable row IDs, edited versions, full/partial flags, and wrapper settings. Drag by row grip, or use existing up/down buttons. Total cap remains 100 ZIPs. Duplicate versions remain explicit validation errors. No project writes while composing.
- Project-specific IndexedDB `pairtial-chain-drafts` stores ZIP blobs and file identity, queue order, current chain ID, policy, and archived/failed/skipped state. Draft is bound to the workspace root identity; a different binding requires explicit discard. Saving indicators, retry and explicit discard preserve previously archived snapshots. A draft is restored when opening the chain importer again in the same browser profile/origin. Draft cleanup is scoped to project deletion. Draft bytes are not included in portable profile export/import yet.
- Compare-and-swap revisions prevent stale saves; Web Locks serialize composer changes and archiving within the origin, fail closed when unsupported. Draft saved before archiving and after each ZIP; existing immutable snapshots are reconciled by chain ID, position, version, archive and settings if the browser closes between archive and draft update. Missing/ambiguous matching snapshots block continuation. No automatic rewrite of archive history. Existing applied chain recovery remains separate. No new npm dependencies. npm SemVer remains 0.40.34 pending desktop compatibility validation; glassBuild/sidebar 0.40.35.
- Validation: 9 new Node tests with real ZIPs plus 10 prior selected suites (11/11 selected suites); 7 TS/TSX files transpile with no syntax diagnostics. Includes HTTP local-agent regressions with temporary repositories. Browser fixture `tests/chain-draft-browser.cjs` generated and JavaScript syntax checked, but Chromium localhost navigation blocked (ERR_BLOCKED_BY_ADMINISTRATOR); IndexedDB persistence/reload and actual drag/drop not verified in a browser. Full `npm run build` fails TS2688 (missing vite/client and node types). desktop/ and scripts/ still missing; Electron/Windows and nested module integration gate remain open. Saving very large drafts and browser quota/eviction behavior require real-world testing. No claim of production stability.
- Next: v0.40.36 Unified Build Metadata Editor: associate commit messages with stable ZIP identities and preserve them through reordering, rather than delaying the metadata to execution. Existing commit editor and messages unchanged in this build.

## v0.40.36 — Unified Build Metadata Editor (I-C 5/12)

- Optional Precursor v1 commit descriptor parser and root-scoped ZIP inspection, including wrapped ZIPs and Soul-presence detection.
- Composer edits version, commit and full/partial status per ZIP before archival. Filename discrepancies warn, traditional ZIPs and invalid metadata can be edited manually. Message remains associated through draft persistence and archive recovery. Manual wrapper changes invalidate the inspection; re-read available.
- Archived messages feed the runner's metadata mode; legacy version-only, detailed and sheet modes retained. Manual overrides take precedence. No changes to native permissions or commit pacing.
- This incremental delivery uses its own `lucid-build/last-update/commit.json` as the first optional Precursor descriptor. `docs/PRECURSOR_METADATA_V1.md` documents the slice and revised roadmap. Three discipline modes and semantic overrides planned for 0.40.38; verification external to repository.
- Tests: `tests/precursor-metadata.cjs` exercises real ZIPs, validation, nested isolation, round-trip draft and snapshot, effective messages. Regression suites run on reconstructed base. Full build blocked by missing Vite/Node types; Electron and Windows remain unverified; desktop/ and scripts/ absent from provided archive. Individual delivery surface unchanged, use composer even for one ZIP. No new npm dependencies.

## v0.40.37 — Build Pipeline, Change Manifest & Motion (I-C 6/12, experimental)

- Optional root `change-manifest.json` v1 parser (512 KiB maximum) with portable path validation, exact root selection and typed create/modify/delete/rename declarations. Features and technical changes are descriptive. No new dependencies. Traditional ZIPs remain supported; invalid metadata reports a warning, not a semantic gate.
- SHA-256 inventory comparison against the reference immediately before each sequential build via both root and scoped adapters, with distinct counts for new, modified, identical, omitted, undeclared, operation mismatches and unobserved declarations. Known last-update metadata paths are labeled separately; no implicit deletion or actual rename. Existing safe-apply policy remains unchanged. Read-only selected-build preview against saved reference and current-build report with filterable/paginated inspector; active operation highlighting respects reduced motion. Reports transient, not evidence persisted; individual importer unchanged.
- Nine new parser/comparison tests, six TS/TSX syntax checks, strict isolated parser typecheck; 12 selected suites passed including local scoped HTTP application, chain Git/pacing, metadata and draft regressions. Full build fails due to missing vite/client and node type packages. No browser/Electron visual testing, native desktop integration still open (desktop/ and scripts/ absent). No claim of semantic verification or production stability. This package includes its own commit descriptor and change manifest. Next v0.40.38: Domain Integrity, Override & Process Recovery; Free/Assisted/Controlled modes with optional semantic exceptions and non-bypassable filesystem boundaries.

## v0.40.38 — Domain Integrity, Override & Process Recovery (I-C 7/12, experimental)

- Optional Change Domain v1 parser, exact root path, bounded JSON, portable literal/recursive paths, deny precedence, operation and feature checks, manifest/domain identity and version comparison. Independently approved contract stored in the Glass workspace, bound to reference inventory hash and root. Incoming metadata never grants authority. Free/Assisted/Controlled selectable in archived runner, frozen per chain, Free default for existing workspaces. File/build exceptions bound to full fingerprint; chain exceptions bound to root, chain and ordered snapshot IDs. Hold-confirm before authorizing; local capped decision history outside project. No verification.json.
- Both root and module adapters provide a fresh domain report; controlled gate stops before applying even if safe-error skipping is enabled. Existing native safety and Git checks remain unchanged. Safe pause after preparation and cancellation of unstarted rows; uncertain transactions cannot be cancelled or bypassed. Existing recovery reused. No deletion/rename implementation, OS sandbox, full semantic classification or Soul mapping. Legacy single importer remains outside the policy; use Varias builds with one ZIP if needed.
- Tests: 11 new domain/pipeline cases; 13/13 selected suites (including local native scoped apply/Git and safe-apply). Seven TS/TSX syntax checks. Full build remains blocked by missing vite/client and node types. No actual browser/Electron/Windows validation; desktop/ and scripts/ absent. Local decision storage is bounded and not a signed audit log. SemVer unchanged; glassBuild/sidebar v0.40.38. No dependency changes.
- Next: v0.40.39 Git Workspace & Semantic History (separate commit, publication, CI and domain status; semantic associations).

## v0.40.39 — Git Workspace & Semantic History (I-C 8/12, experimental)

- Reuse existing local branch/remote controls and per-build/end-of-chain publication. Display local HEAD vs origin tracking ref, explicitly distinguish stale tracking from live verification; no force or new mutation permissions. Semantic details keyed by exact commit hash and recorded chain receipts, with snapshot-bound declared domains/features and local domain audit decisions. Module history limited to its recorded deliveries. Parent with modules gains a read-only Git view; native restrictions unchanged.
- Separate historical publication receipt (individual HEAD vs final chain HEAD), local test state, domain audit and CI. Explicit anonymous public GitHub Actions query for the selected SHA, up to 50 runs; no credentials, no polling; no fabricated CI result on absence/failure. Link to GitHub commit checks. No verification.json. See docs/PRECURSOR_SEMANTIC_GIT_V1.md.
- Validation: eight new semantic Git tests, five TS/TSX syntax checks, 13 selected suites passed (real local Git and simulated network). Full build blocked by missing vite/client and node types; no live Actions, Electron or Windows validation; desktop/ and scripts/ absent. No new npm dependencies. SemVer remains 0.40.34; glassBuild/sidebar 0.40.39.
- Next: v0.40.40 Git History & Semantic Version Recovery.

## v0.40.40 — Git History & Semantic Version Recovery (I-C 9/12, experimental)

- Added native ancestor-commit recovery preview and execute routes using raw Git blob comparisons, exact scope catalog, clean repository, stable HEAD/branch/index, selected path fingerprints and existing safe-apply journal. No history rewrite, automatic commit or push. Restore regular tracked code and metadata files, including binary content and explicit additions/removals; protect other modules, descendants and protected paths.
- Existing Git Workspace and module semantic history now expose a recovery panel with whole-scope comparison, selected files and hold-confirm. Captures full admitted inventory before and after, verifies expected hashes, records a capped local recovery receipt and updates the workspace reference only after successful verification. Uncertain results require review. Soul and Last Update are identified separately; no automatic feature/roadmap semantic reconciliation until Soul Engine; no verification.json. Parent with modules remains read-only in UI.
- Tests: 7 new native HTTP/real Git cases and 5 inventory/classification cases, 13/13 selected suites passed; 8 TS/TSX syntax checks. An initial regression assertion compared index bytes to a snapshot taken before an intentional external `git restore`; corrected test to capture the index immediately before recovery. Full build blocked by missing vite/client and node type definitions. No Electron/Windows or browser validation; desktop/ and scripts/ absent. Raw Git blob limit 2 MiB per file, 32 MiB incoming; CRLF/filter mismatches, special modes and path conflicts may block. No automatic commit, especially module deletions. No new dependencies. SemVer remains 0.40.34, glassBuild/sidebar 0.40.40. See docs/PRECURSOR_SEMANTIC_RECOVERY_V1.md.
- Next: v0.40.41 Precursor Foundation & Soul Engine.

## v0.40.41 — Precursor Foundation & Soul Engine (I-C 10/12, experimental)

- Optional eight-document Soul reader, exact scope-relative paths, bounded UTF-8, JSON identity, strict CSV inventories, stable feature/build IDs, dependency DAG and reference validation. Markdown is preserved; explicit fenced JSON domain mapping supports protected paths and optional architecture/branding/navigation/dependency/functional categories. Feature/build/domain relationships and separate declared progress ratios; supplied progress numbers are ignored and no self-certification is inferred. No verification.json.
- Precursor · Soul collapsed panel on existing root/module dashboards; load saved hash-checked reference bytes (cache or bound handle), inspect catalog/roadmap/map, prepare missing templates, edit local draft, hold-confirm export changed documents and calculated projection as a partial ZIP. No direct repository writes, no automatic adoption. Draft edits are not persisted by this panel. Existing UI distribution and native permissions otherwise retained.
- Sequential chain report extends existing Domain Integrity with PRE-DELIVERY Soul rules, optional per-ancestor protected paths translated relative to the module, explicit alignment flags, identity/roadmap/feature consistency, and old/new Soul ID removal warnings. Uses saved references, not a global live ancestor scan. Missing ancestor reference or malformed Soul yields semantic issues, not invented permissions; Free ignores issues, Assisted warns, Controlled uses existing explicit exceptions. Fingerprints bind observed Soul context. Existing physical authorization unchanged; legacy individual importer remains outside policy. No automatic application of Last Update deltas or Development Missions yet.
- Validation: 11 new Soul tests, 14/14 selected suites including new suite (real local Git and scoped agent regressions), strict isolated parser/policy typecheck, 9 TS/TSX syntax checks. Full build remains blocked by TS2688 missing vite/client and node types. No Electron/Windows or browser rendering/IndexedDB validation. desktop/ and scripts/ absent. No dependencies added; SemVer unchanged, glassBuild/sidebar 0.40.41. See docs/PRECURSOR_SOUL_V1.md.
- Next: v0.40.42 Precursor Build Package & Development Mission.

## v0.40.42 — Precursor Build Package & Development Mission

Phase I-C, build 11/12 (experimental). Added v1 cumulative CSV delta projection, exact base digest and incoming generated-state comparison, explicit derived ZIP export before archive, mission export with roadmap objective, dependency checks, proposed domain, Soul context and explicitly selected hash-checked source, and optional human domain approval via the existing registry. Code and generated Soul enter the existing safe-apply transaction together. Precursor remains optional; Free/Assisted/Controlled and exceptions remain intact. No verification.json. No automatic mutation of archived chains; each delta must be materialized against its immediate reference. No agent execution or transport, no Electron/Windows verification. See PRECURSOR_BUILD_PACKAGE_V1.md.
