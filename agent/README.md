# Pairtial Local Agent — v0.25.3

Requiere Node.js 20+ (pruebas ejecutadas con Node.js 22). Sin dependencias adicionales. No es un servicio remoto ni un agente de IA. Solo ofrece lectura por defecto; `--backup-dir` habilita creación y reemplazo de archivos mediante el flujo de aplicación. No hay comandos de shell ni ejecución automática de código. La recuperación autorizada puede retirar archivos creados por una transacción interrumpida si coinciden exactamente con su hash.

## Windows CMD

En una terminal, desde la raíz de Pairtial Focus:

```cmd
node agent/local-agent.mjs --root "C:\Users\diext\pairtial-focus"
```

Puedes repetir `--root "C:\ruta\otro-proyecto"` para autorizar otras carpetas concretas. No autorices la carpeta de usuario completa ni unidades enteras. El proceso imprime las raíces autorizadas con sus identificadores abreviados y un token aleatorio por arranque. Mantén esa terminal abierta. No compartas el token ni lo guardes en Git. Ctrl+C detiene el servicio y revoca el token.

En una segunda terminal, ejecuta `npm run dev` como siempre. Abre el proyecto en Focus, Archivos → Carpeta de trabajo → Pairtial Local Agent. Introduce puerto 47831 y token. Selecciona una raíz, escanea y confirma el inventario. Si el proyecto ya usa el selector de carpetas del navegador, desvincúlalo explícitamente antes de cambiar al agente; conserva el inventario histórico. Los snapshots antiguos conservan su identidad original (un cambio de proveedor no demuestra equivalencia física para restaurarlos).

El token solo permanece en memoria de la interfaz. Tras recargar o reiniciar el agente, vuelve a conectarlo. El ID de raíz se deriva de la ruta canónica y la identidad del directorio; reemplazar/mover la raíz requiere revalidación. No se crea una autorización de carpetas desde una petición HTTP.

Por defecto se aceptan los orígenes exactos `http://localhost:5173` y `http://127.0.0.1:5173`. Si Vite inicia en otro puerto, reinicia el agente añadiendo `--origin http://localhost:5174` (ajusta al origen exacto que muestra Vite). `--port 47832` cambia el puerto del agente; introdúcelo en la interfaz. No habilites exposición por LAN, túneles o proxies. El navegador puede pedir acceso a la red local; si rechaza la conexión, conserva el flujo anterior con el selector de carpetas.

## API v1 (GET autenticado; POST de aplicación opcional)

- `/v1/roots`: protocolo, modo y raíces autorizadas (ID y nombre, sin ruta absoluta).
- `/v1/entries?root=<id>&path=<ruta relativa>`: directorio; `path=` corresponde a la raíz.
- `/v1/file?root=<id>&path=<ruta relativa>`: bytes, tamaño y fecha de modificación.

El cliente utiliza `Authorization: Bearer <token>`, sin cookies, redirecciones ni caché. Escucha exclusivamente en `127.0.0.1`. Host y orígenes permitidos se validan. Las protecciones permanentes se comprueban en servidor; las exclusiones personalizadas del proyecto se aplican en el cliente antes de descargar cada archivo. No es un detector exhaustivo de secretos. Se rechazan rutas inválidas, nombres incompatibles, enlaces simbólicos/junctions detectables y archivos con múltiples hardlinks. Las lecturas comprueban identidad y cambios; no son un aislamiento contra procesos locales hostiles ni una captura atómica. Archivos de hasta 50 MiB; 10.000 entradas por directorio; el inventario mantiene sus límites de 2.500 archivos y 200 MiB. Los archivos leídos por el agente se transfieren completos (incluso si el visor después los clasifica como grandes). Los snapshots completos siguen en IndexedDB; la aplicación asistida conserva además los originales afectados y el diario en la carpeta externa de respaldo.

## Pruebas

`node tests/local-agent.mjs` utiliza TypeScript instalado en el proyecto (como las pruebas existentes). Comprueba el servicio HTTP real y el adaptador de frontend en Node. No equivale a validación de Chrome o de Windows. El ZIP fuente no incluye package.json ni dependencias del frontend.

## Aplicación asistida (opt-in)

Primero crea una carpeta de respaldos fuera de todas las raíces que autorices. No uses una carpeta padre de las raíces ni una unidad completa. En CMD:

```cmd
if not exist "C:\Users\diext\pairtial-backups" mkdir "C:\Users\diext\pairtial-backups"
node agent/local-agent.mjs --root "C:\Users\diext\pairtial-focus" --backup-dir "C:\Users\diext\pairtial-backups"
```

El modo `safe-apply` solo se habilita con ese argumento. Vincula la raíz del agente y confirma su inventario. Importa una entrega con snapshot; en Versiones pulsa **Respaldar y aplicar entrega**. Se compara todo el inventario admitido con la referencia, se solicita confirmación, se guarda snapshot previo en IndexedDB y se envían únicamente archivos nuevos/modificados (máximo 32 MiB de contenido entrante). No se eliminan ausentes. El servicio autentica POST `/v1/apply`, comprueba los bytes SHA-256, vuelve a verificar precondiciones por archivo, guarda originales y journal, crea/reemplaza archivos con temporales y comprueba hashes posteriores. La interfaz reescanea y registra aplicación solo si todo el inventario admitido coincide. Las pruebas funcionales siguen pendientes. Evita ediciones concurrentes, sincronizadores y procesos que cambien el código. Prueba primero en una copia de un proyecto; aplicar al propio Focus mientras Vite lo observa puede recargar la interfaz.

Cada operación crea `apply-<uuid>/journal.json` y los `original-N.bin` necesarios en la carpeta externa. El journal identifica qué ruta corresponde a cada original, hashes antes/después, archivos creados y progreso. El bloqueo `<root-id>.lock` impide otra aplicación sobre esa raíz usando esa misma carpeta de respaldo. Si falla tras preparar el respaldo, el bloqueo se conserva; no lo elimines ni cambies la carpeta de respaldo para eludirlo. Detén el agente, inspecciona el journal y los hashes actuales, recupera manualmente los originales en sus rutas si corresponde (los nuevos archivos/directorios requieren revisión explícita), y conserva los respaldos. Solo después de resolver y verificar manualmente el estado se puede retirar ese bloqueo con el agente detenido. Un cierre inesperado puede dejar un bloqueo y temporales aunque no haya journal completo. Desde v0.25.3 existe rollback explícito de transacciones interrumpidas con propietario verificable; véase la sección siguiente. Si se pierde la respuesta HTTP, no reintentes sin comprobar el disco. Las operaciones no son transaccionales en conjunto ni resistentes a un proceso hostil local; solo se respalda contenido y modo básico, no ACL/propietarios ni fechas. No se migra IndexedDB. En Windows quedan pendientes las pruebas de renombrado, hardlinks NTFS, archivos bloqueados y permisos reales.

Pruebas adicionales: `node tests/safe-apply.mjs` y `node tests/safe-apply-plan.cjs`.


## Centro de recuperación (v0.25.3)

Si se interrumpe una aplicación, no repitas la entrega. Conecta el agente con la misma raíz y la misma carpeta `--backup-dir`. Abre Archivos → Centro de recuperación y pulsa Consultar transacciones. Inspecciona el journal activo y los hashes. El campo completed puede estar incompleto si se cerró el proceso después de escribir. El motor comprueba el contenido real.

Las transacciones nuevas guardan `owner.json` en `<root-id>.lock` antes de tocar los archivos. Si el proceso propietario externo sigue vivo, el bloqueo no es recuperable; detén ese proceso antes de intentar la recuperación. El agente que recibió un error y ya terminó la operación puede recuperarla en la misma sesión. Si todos los archivos afectados están en el estado anterior o posterior y sus originales se verifican, podrás autorizar el rollback. Se conservan los contenidos que se van a revertir en `recovery-N.bin`, se restauran los originales y se retiran solamente archivos creados por la transacción que coincidan con su hash. Se conservan directorios, otros archivos y respaldos. Si hay una edición posterior o respaldo corrupto, no se habilita la recuperación automática. Si el journal es complete o rolled-back y aún tiene lock, solo se libera tras verificar el estado terminal. No revierte transacciones completas normales.

- GET `/v1/recovery?root=<id>`: listado de journals de esa raíz y estado de bloqueo.
- GET `/v1/recovery?root=<id>&id=<uuid>`: inspección de archivos, respaldos, acción posible y huella de plan.
- POST `/v1/recovery`: raíz, ID, acción rollback/release y fingerprint de inspección. Exige modo de escritura, token y plan vigente. Guarda estados recovering/rolled-back y verifica hashes antes de desbloquear.

**Casos manuales:** si el lock no tiene owner.json (incluidas versiones anteriores), el journal no existe o no es válido, o se interrumpió el propio rollback y quedó `recovery.lock`, no se autoriza desbloqueo automático. Detén todos los agentes y otros procesos que escriban en el proyecto, conserva una copia de la carpeta de respaldo y del workspace, inspecciona el ID de raíz, el journal y los hashes actuales. No borres un bloqueo sin comprobar qué operación lo creó y que no queda ninguna operación activa. Si el journal es recuperable y el único impedimento es un guard residual de rollback interrumpido, después de comprobar offline que ningún proceso escribe, puedes retirar únicamente la carpeta vacía `recovery.lock` dentro del lock de esa raíz, reiniciar el agente e inspeccionar otra vez antes de autorizar cualquier acción. Si el lock es antiguo o no tiene journal atribuible, la recuperación y liberación deben resolverse manualmente tras verificar el disco; no fabriques owner.json ni modifiques el journal para habilitar rollback. No borres temporales reservados hasta comprobar offline que son huérfanos. El motor no elimina directorios creados, no restaura ACL/fechas/propietarios, no protege contra un proceso hostil local y no garantiza atomicidad de un conjunto de archivos o durabilidad ante corte de energía.

Después de recuperar, revisa Versiones: el estado de entrega no se modifica automáticamente. Descarta la entrega pendiente si revertiste sus cambios y confirma el inventario en Archivos, o comprueba una aplicación completa si corresponde. Nunca asumas que un journal complete demuestra que el frontend registró el recibo. Prueba sobre una copia antes de usar el agente en un repositorio importante.

Prueba adicional: `node tests/implementation-recovery.mjs` (HTTP real y proceso de aplicación interrumpido, comprobado en Linux/Node 22).

## v0.26.1 — Command Runner (opcional)
Copia `agent/commands.example.json` a una ubicación externa a **todas** las raíces autorizadas, por ejemplo `C:\Users\diext\pairtial-commands.json`. Edita cada `root`, `id`, `label`, `executable`, `args` y `timeoutMs` para tus proyectos. `node` se resuelve al ejecutable Node que inicia el agente; otros ejecutables deben ser rutas absolutas (en Windows, `.exe`). No se ejecutan `.cmd`/`.bat` mediante shell. El ejemplo utiliza `npm-cli.js` de una instalación estándar de Node en Windows: verifica esa ruta y que existan los scripts de package.json; elimina o adapta `typecheck` si no existe. El JSON es una plantilla, no una autorización automática.

```cmd
node agent/local-agent.mjs --root "C:\Users\diext\pairtial-focus" --backup-dir "C:\Users\diext\pairtial-backups" --command-config "C:\Users\diext\pairtial-commands.json"
```

El catálogo se carga al inicio; reinicia para modificarlo. Autenticación y CORS iguales al resto de la API. `GET /v1/commands?root=...` lista comandos y hasta 40 ejecuciones recientes en memoria; `&id=...` consulta una ejecución; `POST /v1/command/start` acepta raíz, ID, revisión y confirmación, no argumentos arbitrarios; `POST /v1/command/cancel` solicita cancelación. Un solo proceso activo en la instancia, excluyente con aplicaciones y recuperaciones de esa instancia. Si existe lock físico de la raíz, no inicia. No coordina con otros agentes o procesos externos. El agente no persiste logs crudos; hasta 32 KiB de salida por ejecución en memoria. Un extracto opcional puede incorporarse al registro de prueba y al contexto exportado. No guardes secretos en argumentos ni en logs.

**Ejecutar código es distinto de leer o aplicar archivos.** Incluso un script npm permitido puede ejecutar código modificado, procesos secundarios, escribir fuera del proyecto, leer secretos o acceder a la red con tus permisos. No es un sandbox. Revisa el código y los scripts antes de confirmar; no uses comandos de instalaciones o descargas no confiables. El límite de tiempo de tareas está entre 100 y 120000 ms. En modo server es el límite de arranque. En POSIX se intenta terminar el grupo de procesos; Windows intenta taskkill /T /F y reporta si no pudo confirmarlo. No garantiza la terminación de todos los descendientes. Un proceso externo puede sobrevivir a cancelación, cierre abrupto o interrupción del agente; verifica el administrador de tareas antes de aplicar más cambios. Para servidores de desarrollo de larga duración se requiere el modo server autorizado explícitamente. Si se pierde la conexión durante una ejecución, consulta el historial reciente antes de repetir. No se asocian automáticamente ejecuciones recuperadas después de recarga o reconexión; los resultados no son certificados de funcionalidad. La interfaz contrasta el inventario admitido con la referencia antes y después y marca pendiente si no coincide; no es una captura atómica ni cubre archivos excluidos. El comando elegido debe corresponder a la prueba seleccionada.

## Git Integration (v0.28.0)

Lectura Git opt-in, independiente de `--backup-dir` y `--command-config`. Localiza el ejecutable con `where git` (Windows) y usa su ruta absoluta, por ejemplo:

```cmd
node agent/local-agent.mjs --root "C:\ruta\proyecto" --git-executable "C:\Program Files\Git\cmd\git.exe"
```

En Proyectos → Archivos conecta el agente y vincula la raíz del repositorio. En Git y evidencias pulsa Actualizar. El endpoint autenticado `GET /v1/git?root=<id>` no acepta argumentos Git ni rutas externas. Solo consulta HEAD, ramas locales, los últimos 100 commits alcanzables desde HEAD y estado de índice/árbol de trabajo; no consulta remotos ni modifica el índice intencionalmente (`--no-optional-locks`). Los padres fuera de la ventana conservan su identificador. Máximo 200 ramas, 10 000 cambios, 2 MiB por subproceso, 5 s por comando; errores de límites no producen resultados parciales. Los renombres se muestran como altas/bajas y los submódulos no se inspeccionan. Se ocultan rutas protegidas en el estado, no se redactan asuntos de commits. El historial se guarda solo si se autoriza incorporarlo a las estadísticas, sin duplicar hashes. No se exporta automáticamente la observación Git en el contexto.

Solo para repositorios locales de confianza con directorio `.git` propio: se rechazan gitdirs enlazados, alternates detectables, includes de configuración, filtros configurados y clones parciales; se deshabilitan configuración global/sistema, fsmonitor, locks opcionales y lazy fetch. No constituye un sandbox frente a repositorios, ejecutables o procesos locales hostiles; la lectura no es atómica ni impide cambios externos. No habilitar Git sobre repositorios de origen no confiable. No hay fetch, push, checkout, commit, stage ni reset por API en esta versión. Windows y navegador pendientes de prueba integral.

## Operaciones Git locales (v0.28.1)

Activa explícitamente `--git-write yes` además de `--git-executable` y `--backup-dir`. Sin este permiso, Git sigue siendo de solo lectura. Usa repositorios de confianza y cierra otros clientes Git, editores con Git automático y procesos de modificación antes de ejecutar.

```cmd
node agent/local-agent.mjs --root "C:\Users\diext\pairtial-focus" --backup-dir "C:\Users\diext\pairtial-backups" --git-executable "C:\Program Files\Git\cmd\git.exe" --git-write yes
```

La identidad para commit debe configurarse en el repositorio (`git config --local user.name` y `git config --local user.email`); el agente no utiliza configuración global. Hooks y firma automática se deshabilitan en estas operaciones: si son requeridos por tu flujo, realiza el commit manualmente. Stage selectivo no prepara eliminaciones; unstage requiere HEAD. Commit incluye todo el índice, no solo los archivos seleccionados anteriormente. Switch requiere árbol limpio, sin cambios protegidos visibles y sin índices especiales; no sobrescribe archivos ignorados mediante Git. Revisa el inventario de Pairtial tras cambiar de rama.

Las propuestas se verifican de nuevo, pero procesos externos pueden cambiar el repositorio entre comprobación y ejecución. No hay rollback, snapshot ni diario Git; el permiso de respaldos se exige para detectar bloqueos de recuperación existentes. Si una respuesta se pierde o Git falla, inspecciona el estado real antes de reintentar. Push/pull, merge, reset, stash, borrado de ramas, firma y publicación remota quedan fuera de esta versión.


## Automatic Test Execution (v0.30.1)

Con Node 22+ y una raíz de confianza, incorpora una única entrada con `"reporter": "node-test"` a tu configuración de comandos externa. Consulta `automatic-tests.example.json`. `args` debe empezar por `--test`; el agente inserta el reporter propio. No permite seleccionar un reporter arbitrario desde la interfaz. Configura patrones que realmente correspondan a la suite completa de tu proyecto: por ejemplo `['--test','tests/**/*.test.mjs']` (en JSON usa comillas dobles), o `['--test']` para descubrimiento estándar de Node. Los archivos nuevos que encajen en el patrón se descubren al iniciar la suite. Los scripts de pruebas sin `node:test` pueden contarse como un test por archivo. No se deben incluir generadores de harness de navegador ni asumir que ejecutarlos valida el navegador. Vitest, Jest, Pytest y otros requieren adaptadores posteriores.

Guarda la configuración fuera de todas las raíces autorizadas y reinicia el agente con `--command-config` y `--backup-dir`. Si existe exactamente una suite estructurada, Aplicar ZIP la ejecuta automáticamente después de incorporar y comprobar la entrega; esto autoriza ejecutar código recibido. Usa únicamente ZIP y código de confianza: no es un sandbox. La configuración explícita es opt-in; los comandos manuales anteriores no se ejecutan solos. El reporte se consulta por job ID y queda en memoria; los resultados se presentan conforme Node emite eventos, no necesariamente en el instante exacto de ejecución. Resumen por intento persistido en la entrega; no se guardan detalles por tarjeta ni logs automáticamente. Si se pierde conexión, consulta ejecuciones recientes antes de repetir. Las pruebas omitidas y resultados no reconciliados no certifican éxito. Windows y navegador pendientes de comprobación integral.

### User Test Studio (v0.30.3)
Después de una suite completa, User Test registra una sesión humana vinculada al job y al inventario validado. Puedes abrir la app por separado (sin configurar un comando nuevo) o añadir la entrada de `user-test.example.json` al archivo externo de comandos ya autorizado, adaptando raíz y argumentos al proyecto. Reinicia el agente al modificar la configuración. No añadas comandos desde ZIP recibidos. El ejemplo usa Vite instalado en el proyecto; para apps nativas utiliza un ejecutable autorizado. El botón inicia el comando `user-test` sin reporter, con confirmación; las tareas antiguas siguen limitadas a 120 s y los logs a 32 KiB. El modo server conserva la sesión tras disponibilidad TCP y muestra el puerto local autorizado; un socket abierto no certifica identidad ni salud HTTP. El agente no es un sandbox; solo ejecutar código de confianza.

## Repositorios gestionados de Pairtial Glass (v0.31.2)

Desde la raíz del proyecto Windows, ejecuta `agent\start-glass.cmd`. El script busca Node y Git en PATH y npm-cli.js junto a Node, autoriza `repositories/` y `managed-backups/` y permite los orígenes locales de Vite 5173 y 5174. Copia el token en la conexión del Studio, una vez por sesión. Si la instalación de Node tiene npm en otra ubicación, inicia directamente:

```cmd
node agent/local-agent.mjs --managed-dir "%CD%\repositories" --backup-dir "%CD%\managed-backups" --git-executable "C:\Program Files\Git\cmd\git.exe" --git-write yes --npm-cli "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js" --origin http://localhost:5174
```

La carpeta de respaldos debe existir. No autorices a la vez la raíz padre de Glass y sus repositorios gestionados: el almacenamiento no puede solaparse con raíces antiguas ni respaldos. Puedes añadir `--root` para proyectos anteriores no solapados y `--command-config` externo para autorizar sus comandos; los nuevos repositorios requieren configuración explícita de tests tras crearlos. No se instala ni ejecuta automáticamente código importado. Desde cero utiliza `npm create vite@latest` (requiere red o caché, Node compatible), con plantilla enumerada, sin interacción ni instalación inmediata. El agente no es un sandbox. Importa solo ZIP de confianza; las protecciones de rutas no constituyen análisis de malware. No se copia `.git` histórico, ni se crea commit o remoto automáticamente. Límite de importación inicial: 32 MiB admitidos, 2500 archivos. Los repositorios se conservan al cerrar o borrar la ficha; si ocurre un fallo de registro tras escribirlos, no se sobrescriben automáticamente.

## v0.32.0: motor integrado en Glass Desktop

En escritorio ya no se ejecuta manualmente este script ni se copia el token. El proceso principal Electron aloja `createAgent`, conserva autenticación interna y aplica las mismas restricciones. El modo CLI sigue disponible; no se debe ejecutar CLI y desktop simultáneamente sobre los mismos repositorios. Consulta `../desktop/README.md` para la configuración de herramientas, comandos, raíces y límites. Los permisos de ejecución de código siguen siendo opt-in. No se instala automáticamente Node/Git/npm ni se ejecuta un ZIP entrante sin el flujo de autorización correspondiente.

### Preparación automática (v0.34.1)

`build-preparation.example.json` muestra los tres comandos autorizados para un proyecto npm/Vite con lockfile y pruebas Node. Adapta raíz, ruta de npm y argumentos a tu proyecto; integra las entradas en la configuración externa `--command-config` existente, sin duplicar IDs. `npm ci` puede ejecutar scripts de dependencias y solo debe autorizarse para proyectos de confianza. No se instala nada si no se detectaron cambios de manifiestos/lockfiles en la entrega. Se requiere una suite `node-test` completa y aprobada antes de lanzar `user-test`. El proceso de preparación no es un sandbox y conserva los límites de tiempo del agente.

### Direct historical recovery (v0.38.2)
`POST /v1/restore` uses the same authenticated safe-apply envelope and external backup lock as `/v1/apply`. Explicit removals require an existing SHA-256 in `before`, `after: null`, `size: 0`, and empty `data`. Normal apply does not permit removal. Never derive removals from ZIP omissions. Use the RestorePanel preview and stop all external edits first. On interruption inspect the recovery journal; removed files can be recovered from verified original bytes. Do not remove unknown or guarded locks automatically.

## Runtime Stability v0.39.0

Configura `"mode":"server"` únicamente para `user-test` con `node`, `node_modules/vite/bin/vite.js`, `--host 127.0.0.1`, `--port` fijo (1024–65535) y `--strictPort`, sin reporter. Consulta user-test.example.json. Reinicia el motor después de editar la configuración externa; las configuraciones antiguas siguen siendo temporales. El timeoutMs limita el arranque hasta la primera conexión TCP, no la duración de la sesión; el puerto se comprueba periódicamente. No hay prueba de propiedad del socket ni salud HTTP. Un puerto puede ser ocupado por un proceso externo después de la comprobación inicial. El registro de servidor conserva los últimos 32 KiB. Detén los procesos antes de aplicar ZIP, restaurar o salir; el cierre de escritorio sigue bloqueado si existe una operación. No hay adopción de procesos huérfanos tras cierre abrupto ni límites de CPU/RAM. Lean y Lake pueden configurarse como tareas mediante ejecutables absolutos autorizados, no como servidores persistentes; no probados con Lean real.


## v0.39.1.6 — GitHub Remote Integration (partial)

The existing project Git panel now exposes remote HEAD inspection, fetch and non-force push with a preview fingerprint and HoldConfirm. Only an externally configured `origin` matching `https://github.com/OWNER/REPO.git` is supported; extra local Git configuration keys are rejected. The engine uses the trusted Git executable, isolated Git configuration and the fixed Git Credential Manager helper `manager` (no Glass credential storage, no interactive prompts). Authenticate externally first; availability of the helper depends on the installation. Fetch updates the current branch tracking ref without checkout and verifies it against the remote. Push requires a clean observed tree, an up-to-date fetched remote ancestor for existing divergent HEADs, and publishes the reviewed local commit. No force, tags, pull with physical changes, repository creation or OAuth. Remote status may become stale immediately; network failures can occur after a remote side effect, so inspect before retrying. A push publishes reachable commit history, not just the current diff; inspect history for sensitive data before authorizing.

Validation: eight new tests with real local Git and simulated network, 13 existing Git operation tests, nine integration tests and build Git/navigation suites passed. TS/TSX syntax only; full build fails TS2688 (missing vite/client and node types). No actual GitHub credentials/network publication, Windows Credential Manager or Electron UI validation. Internal SemVer 0.39.2-operations.6; visible version v0.39.1.6. No dashboard changes.

### Experimental native scoped workspaces (v0.40.34.2)

Copy `scoped-workspaces.example.json` to an external, trusted configuration file and adapt its paths to existing directories. Every `repositoryPath` must already be explicitly authorized via `--root` or managed discovery, and have its own ordinary `.git` directory. Register ancestors as scopes if they are also modules. Never list modules as `--root` separately. Example (standalone agent, optional read-only mode):

```cmd
node agent/local-agent.mjs --root "C:\Projects\syntaxtral" --scope-config "C:\GlassConfig\scopes.json"
```

If normal write mode with an external backup directory is enabled, the parent file API excludes and protects registered module paths; module write API requests remain forbidden. Git write operations and new commands on opted-in repositories are suspended until scoped Git/runtime coordination. Root listing is unchanged; authenticated `GET /v1/scopes?root=<repositoryId>` lists scope IDs, relative paths and ancestry. `GET /v1/entries?root=<scopeId>&path=` and `/v1/file` permit scoped reads. A changed directory identity invalidates the scope configuration until restart. No Electron IPC, UI registration, or module chain application is introduced by this increment. Do not enable this experimental config for production chains yet. It is not an OS sandbox.

### Scoped build chains (v0.40.34.4, standalone experimental mode)

Module writes require a trusted external scope catalog **and** explicit `--scope-write yes` plus an external backup directory. The default remains read-only for modules. All registered paths for the parent in Glass must exactly match the native catalog before the module client is enabled. Do not register a module as a separate root. Example with actual paths substituted (close Electron and other agents using the same repository first):

```cmd
node agent/local-agent.mjs --root "C:\Projects\syntaxtral" --scope-config "C:\GlassConfig\scopes.json" --backup-dir "C:\GlassBackups" --scope-write yes
```

Use the browser development surface with the agent's allowed loopback origin and session token. The parent must already be bound to that authorized root in this profile. Do not share the token, run simultaneous agents, or edit the module from another program while the chain runs. `/v1/scopes` now advertises `safe-apply` only when native opt-in and backups are available. `/v1/apply`, `/v1/restore`, and `/v1/recovery` accept the scope ID, not a renderer-supplied filesystem path; normal apply never deletes. The scope remains excluded from the generic `/v1/roots` list, Git, and commands. All scope transactions use the repository's backup lock filename; the owner and journal are still pinned to the exact scope ID. Recover in the owning scope only. External changes and incomplete journals must be reviewed before retry. This is not a filesystem sandbox; use one agent and one backup directory per repository.

The frontend module dashboard reuses the existing importer and runner with tests, commits and push disabled. It keeps separate delivery snapshots, baseline, transaction state and receipts. Full archives are merge-only, not directory replacements. The parent workspace remains held until coordinated Git/runtime integration. Desktop IPC configuration is not included in this partial build; native Electron wiring requires the omitted `desktop/` sources. Browser integration, IndexedDB persistence, Windows junctions and full npm build require local verification. No project files or dependencies are moved.

### v0.40.34.5 — Shared repository Git (experimental)

Add `--git-executable` and `--git-write yes` to the existing scoped-write startup command. A scope ID may now request a build-commit preview and execution, or remote-status/fetch/push. Build commits require the exact module-relative paths, delivery ID and completed native apply transaction ID. The agent translates paths to the shared repository, verifies the journal and its hashes, rejects changes outside the delivery (including staged changes unrelated to it), and requires an existing HEAD and the current branch. The proposal fingerprint binds the scope and transaction. Branch switching, generic stage/commit, pull, and parent Git writes remain disabled for opted-in repositories. Identical builds without a write journal cannot generate an empty commit. Push publishes the whole shared branch, not a module alone; remote verification is not CI verification. Git operations share the existing agent operation gate and respect the repository recovery lock; external Git clients and other agents are not covered. Keep a single agent and close other writers. Electron integration, Windows and live GitHub authentication remain unverified.

### v0.40.34.6 — Scoped runtime and optional chain tests (standalone experimental mode)

Use the same trusted external scope catalog and external backup folder as v0.40.34.5. Copy `agent/scoped-commands.example.json` to an external location and adapt every absolute path, executable and argument to your actual installation. Remove entries whose project or script does not exist; keep the native scope catalog and Glass module tree identical. The example assumes a local Vite installation in each project and a valid npm `test` script in the module. This version does not install dependencies or choose ports automatically. Never authorize code or commands you do not trust; spawned code has the OS permissions of the user, including access outside the selected directory.

For a disposable test repository and one standalone agent only (substitute your actual paths):

```cmd
node agent/local-agent.mjs --root "C:\Projects\syntaxtral" --scope-config "C:\GlassConfig\scopes.json" --backup-dir "C:\GlassBackups" --scope-write yes --scope-runtime yes --command-config "C:\GlassConfig\commands.json"
```

For scoped commits, add `--git-executable` with the trusted absolute Git executable and `--git-write yes` as in v0.40.34.5. Do not run the integrated Electron agent and this agent over the same repository. In a separate terminal, run `npm run dev` from Glass (default frontend port 5173), connect the browser UI to the standalone agent using its session token, and use the already bound parent project and matching module tree. No token or configuration is written to Git. Reconnect through the existing Local Agent panel in the module Build Playground if necessary. The parent dashboard and each module have an Execution panel with independent job history/output and hold-confirm start/stop. Leaving a dashboard does not stop its job. Only explicitly authorized `user-test` Vite servers, loopback, fixed unique ports and `--strictPort` may run simultaneously within a shared repository (up to eight; one active job per scope). Ordinary tasks are exclusive. Existing global mutation gates require all agent jobs to finish before apply, recovery or Git writes/inspection. A durable repository recovery lock blocks starts for both parent and descendants. Ports are checked but the HTTP probe cannot authenticate ownership of the endpoint; external processes can race to bind. Check the actual output if readiness is uncertain.

An explicit task with ID `test` in the module enables the optional per-build tests after the Build Playground verifies its binding and test command revision. No task is inferred from untrusted ZIP metadata. The chain waits for the process exit and rechecks its baseline using the existing adapter. Nonzero exit, timeout, incomplete report or changed source is not success. No automatic retry after a lost process receipt. If the agent dies, inspect any orphaned process manually before restarting; do not assume a persistent server was terminated. Windows uses the existing best-effort `taskkill` process-tree handling, not a Job Object. Logs/jobs are in-memory and session-local. Native CMD windows, automatic port allocation, path-based reverse proxy, and reopening parent build/Git controls remain outside this partial delivery. This is not the completed Electron integration gate: desktop/ and scripts/ are missing from the supplied base; run only on a disposable copy until Windows and end-to-end integration are validated.
