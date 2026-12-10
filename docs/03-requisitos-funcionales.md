# Requisitos funcionales

## 1. Propósito y convenciones

Este documento define el comportamiento funcional esperado del sistema. Cada requisito tiene un identificador único, criterios de aceptación verificables y las decisiones pendientes que lo condicionan.

- **Prioridad MVP:** debe existir para cerrar el MVP.
- **Prioridad MVP condicionado:** forma parte del MVP, pero su implementación requiere que se resuelva la decisión indicada.
- **Estado pendiente:** no puede implementarse hasta resolver la decisión referenciada.
- **`P-xx`:** decisión pendiente registrada en `09-decisiones-arquitectonicas.md`.

Los criterios de aceptación describen resultados observables. No definen tablas, endpoints ni componentes.

## 2. Resumen por módulo

| Módulo | Rango | Requisitos |
|---|---|---|
| Autenticación y usuarios | RF-001 – RF-007 | 7 |
| Gestión de tareas | RF-020 – RF-038 | 19 |
| Objetivos anuales | RF-050 – RF-057 | 8 |
| Planificador semanal | RF-070 – RF-084 | 15 |
| Cierre diario | RF-100 – RF-104 | 5 |
| Dashboard | RF-090 – RF-095 | 6 |
| Estadísticas | RF-110 – RF-115 | 6 |
| Configuración | RF-130 – RF-135 | 6 |
| **Total** | | **72** |

---

## 3. Autenticación y usuarios

### RF-001 — Registro de cuenta

- **Descripción:** un visitante puede crear una cuenta propia con el identificador y las credenciales que se aprueben.
- **Comportamiento esperado:** el sistema valida los datos, rechaza identificadores duplicados y crea una única cuenta. Las credenciales nunca se almacenan ni se muestran en texto plano. El acceso inmediato posterior al registro se ajusta a la decisión P-01.
- **Criterios de aceptación:**
  - [ ] Un visitante con datos válidos crea exactamente una cuenta.
  - [ ] Un identificador ya registrado se rechaza con un mensaje claro y sin crear una cuenta.
  - [ ] Los datos inválidos se rechazan sin persistir información parcial.
  - [ ] La contraseña no se devuelve en respuestas ni se registra en logs.
- **Prioridad:** MVP.
- **Dependencias:** P-01.

### RF-002 — Inicio de sesión

- **Descripción:** un usuario registrado puede iniciar sesión con sus credenciales.
- **Comportamiento esperado:** el sistema verifica las credenciales, inicia una sesión y permite el acceso a las rutas privadas. Las credenciales incorrectas producen un error genérico que no revela si el identificador existe.
- **Criterios de aceptación:**
  - [ ] Credenciales válidas permiten el acceso.
  - [ ] Credenciales inválidas se rechazan sin iniciar sesión.
  - [ ] El mensaje de error no distingue entre identificador inexistente y contraseña incorrecta.
  - [ ] El usuario autenticado accede únicamente a sus propios datos.
- **Prioridad:** MVP.
- **Dependencias:** P-01.

### RF-003 — Cierre de sesión

- **Descripción:** un usuario autenticado puede cerrar su sesión.
- **Comportamiento esperado:** la sesión deja de ser válida y las rutas privadas vuelven a estar protegidas.
- **Criterios de aceptación:**
  - [ ] Tras cerrar sesión, las operaciones privadas se rechazan.
  - [ ] El navegador no conserva credenciales utilizables.
  - [ ] El cierre de sesión es idempotente: repetirlo no produce errores.
- **Prioridad:** MVP.
- **Dependencias:** P-01.

### RF-004 — Protección de rutas y sesiones

- **Descripción:** las rutas y operaciones privadas requieren una sesión válida.
- **Comportamiento esperado:** un visitante que intenta acceder a una ruta privada es redirigido al acceso o recibe una respuesta de no autorizado, según el contexto.
- **Criterios de aceptación:**
  - [ ] Ninguna ruta privada muestra datos sin sesión válida.
  - [ ] Una sesión expirada o inválida se trata como no autenticada.
  - [ ] La comprobación se realiza también en el servidor, no solo en la interfaz.
- **Prioridad:** MVP.
- **Dependencias:** P-01.

### RF-005 — Recuperación de contraseña

- **Descripción:** un usuario que olvidó su contraseña puede iniciar un proceso de recuperación por el canal que se apruebe.
- **Comportamiento esperado:** el sistema no revela si el identificador existe, emite un mecanismo temporal de un solo uso y permite establecer una nueva contraseña. El canal y los detalles técnicos se resolverán en P-02 antes de su implementación; la funcionalidad permanece en el alcance del MVP.
- **Criterios de aceptación:**
  - [ ] La solicitud produce una respuesta uniforme exista o no la cuenta.
  - [ ] El mecanismo de recuperación es de un solo uso y caduca.
  - [ ] La nueva contraseña cumple la política aprobada.
  - [ ] El mecanismo no permite acceso permanente ni reutilización.
- **Prioridad:** MVP.
- **Dependencias:** P-01, P-02.
- **Estado:** Incluido en el MVP; canal y detalles técnicos pendientes (P-02).

### RF-006 — Cambio de contraseña

- **Descripción:** un usuario autenticado puede cambiar su contraseña conociendo la actual.
- **Comportamiento esperado:** el sistema verifica la contraseña actual, valida la nueva y la almacena de forma segura.
- **Criterios de aceptación:**
  - [ ] Sin la contraseña actual, el cambio se rechaza.
  - [ ] La nueva contraseña cumple la política aprobada.
  - [ ] La contraseña anterior deja de funcionar.
  - [ ] El cambio no expone contraseñas en respuestas ni logs.
- **Prioridad:** MVP.
- **Dependencias:** P-01.

### RF-007 — Consulta y edición del perfil

- **Descripción:** un usuario autenticado puede consultar y editar los datos de su perfil permitidos por el modelo aprobado.
- **Comportamiento esperado:** el sistema muestra únicamente los datos del usuario autenticado y guarda los cambios validados.
- **Criterios de aceptación:**
  - [ ] El perfil mostrado corresponde al usuario autenticado.
  - [ ] Los campos editables se actualizan correctamente.
  - [ ] Los campos no editables no pueden modificarse desde la interfaz ni desde una petición manipulada.
  - [ ] No es posible consultar ni editar el perfil de otro usuario.
- **Prioridad:** MVP.
- **Dependencias:** P-01.

---

## 4. Gestión de tareas

### RF-020 — Crear tarea

- **Descripción:** un usuario autenticado puede crear una tarea propia, con modalidad diaria o semanal.
- **Comportamiento esperado:** el sistema registra la tarea con título no vacío, su modalidad y los atributos aprobados: descripción, clasificación, prioridad, fecha de vencimiento, período de planificación y frecuencia de repetición. La creación no exige hora ni bloque horario, y no asigna programaciones automáticamente.
- **Criterios de aceptación:**
  - [ ] Una tarea con título válido y modalidad diaria o semanal se crea y aparece en las vistas del usuario.
  - [ ] Una tarea sin título se rechaza.
  - [ ] Una modalidad distinta de diaria o semanal se rechaza.
  - [ ] Los atributos opcionales ausentes no impiden la creación.
  - [ ] La creación no exige hora, bloque horario ni programación.
  - [ ] La tarea queda asociada exclusivamente al usuario autenticado.
- **Prioridad:** MVP.
- **Dependencias:** P-04, P-06, P-07, P-12.

### RF-021 — Editar tarea

- **Descripción:** el propietario puede modificar los atributos editables de una tarea.
- **Comportamiento esperado:** los cambios se validan y persisten; los cambios sobre una tarea recurrente se ajustan a la política de edición de series (P-12).
- **Criterios de aceptación:**
  - [ ] El propietario modifica los campos permitidos y ve los cambios persistidos.
  - [ ] Los datos inválidos se rechazan sin alterar la tarea.
  - [ ] Un usuario no puede editar tareas ajenas.
  - [ ] El alcance de edición de una serie recurrente respeta P-12.
- **Prioridad:** MVP.
- **Dependencias:** P-04, P-06, P-07, P-12.

### RF-022 — Eliminar o archivar tarea

- **Descripción:** el propietario puede retirar una tarea de su flujo de trabajo mediante la política que se apruebe.
- **Comportamiento esperado:** la tarea deja de aparecer como activa; la decisión entre borrado físico, lógico o archivado está pendiente (P-10).
- **Criterios de aceptación:**
  - [ ] La tarea retirada deja de mostrarse como activa.
  - [ ] La operación solo afecta al propietario.
  - [ ] El sistema no elimina datos de otras entidades sin la política aprobada.
  - [ ] La acción es confirmada por el usuario.
- **Prioridad:** MVP condicionado.
- **Dependencias:** P-10.

### RF-023 — Listar tareas

- **Descripción:** el usuario puede consultar una lista de sus tareas.
- **Comportamiento esperado:** la lista muestra solo tareas propias y permite distinguir su modalidad, su estado de finalización y sus atributos principales.
- **Criterios de aceptación:**
  - [ ] La lista contiene únicamente tareas del usuario autenticado.
  - [ ] Las tareas retiradas no aparecen por defecto.
  - [ ] La lista indica al menos título, modalidad, estado de finalización y fecha o período relevante.
  - [ ] Las tareas completadas siguen siendo consultables.
  - [ ] Una lista vacía muestra un estado vacío comprensible.
- **Prioridad:** MVP.

### RF-024 — Filtrar y ordenar tareas

- **Descripción:** el usuario puede filtrar y ordenar sus tareas.
- **Comportamiento esperado:** los filtros admitidos incluyen estado de finalización, prioridad, clasificación y rango temporal; el orden puede aplicarse por los campos aprobados.
- **Criterios de aceptación:**
  - [ ] Los filtros se combinan sin mostrar tareas ajenas.
  - [ ] El orden seleccionado se refleja en la lista.
  - [ ] Los filtros sin resultados muestran un estado vacío claro.
  - [ ] La combinación de filtros no produce errores.
- **Prioridad:** MVP.
- **Dependencias:** P-04, P-06, P-07.

### RF-025 — Ver detalle de tarea

- **Descripción:** el usuario puede consultar el detalle completo de una tarea propia.
- **Comportamiento esperado:** se muestran sus atributos, su modalidad, su estado, su período de planificación, su recurrencia y sus vínculos permitidos. El detalle distingue el estado de la tarea del estado de cada programación.
- **Criterios de aceptación:**
  - [ ] El detalle corresponde a una tarea del usuario autenticado.
  - [ ] Una tarea inexistente o ajena produce un resultado no encontrado.
  - [ ] El detalle distingue modalidad, período de planificación, vencimiento, recurrencia y estado.
  - [ ] Las programaciones de la tarea se muestran con su estado propio.
- **Prioridad:** MVP.

### RF-026 — Completar o reabrir tarea

- **Descripción:** el propietario puede marcar una tarea u ocurrencia como completada y revertir esa acción manualmente.
- **Comportamiento esperado:** el estado de finalización de la tarea cambia y se refleja en dashboard y estadísticas. Completar una tarea no modifica su fecha de vencimiento ni su período de planificación. El estado de la tarea es independiente del estado de sus programaciones: completar todas las programaciones no completa automáticamente la tarea, y completar la tarea no completa automáticamente sus programaciones. Las tareas completadas conservan su información y siguen siendo consultables.
- **Criterios de aceptación:**
  - [ ] Marcar como completada actualiza el estado y la fecha de finalización cuando corresponda.
  - [ ] Reabrir devuelve la tarea a un estado no completado.
  - [ ] Completar una tarea solo ocurre mediante acción manual del usuario.
  - [ ] Completar todas las programaciones no completa automáticamente la tarea.
  - [ ] Completar una ocurrencia no completa automáticamente las demás, salvo regla aprobada.
  - [ ] Las tareas completadas siguen siendo consultables y no se eliminan automáticamente.
  - [ ] La operación solo afecta a datos del propietario.
- **Prioridad:** MVP.
- **Dependencias:** P-07, P-12.

### RF-027 — Asignar prioridad

- **Descripción:** el usuario puede asignar una prioridad a una tarea.
- **Comportamiento esperado:** la prioridad pertenece al catálogo que se apruebe (P-07) y se muestra de forma consistente.
- **Criterios de aceptación:**
  - [ ] Solo se aceptan valores del catálogo aprobado.
  - [ ] La prioridad se conserva al editar otros campos.
  - [ ] La prioridad puede filtrarse y ordenarse.
- **Prioridad:** MVP condicionado.
- **Dependencias:** P-07.

### RF-028 — Registrar fecha de vencimiento

- **Descripción:** el usuario puede registrar la fecha de vencimiento de una tarea.
- **Comportamiento esperado:** el vencimiento es independiente del período de planificación y de la recurrencia. El modelo exacto de fecha y zona horaria está pendiente (P-06).
- **Criterios de aceptación:**
  - [ ] La fecha se guarda y se muestra según el modelo aprobado.
  - [ ] Una fecha inválida se rechaza.
  - [ ] Cambiar el período de planificación no cambia el vencimiento.
  - [ ] El sistema puede identificar tareas vencidas no completadas.
- **Prioridad:** MVP condicionado.
- **Dependencias:** P-06.

### RF-029 — Asignar período de planificación

- **Descripción:** el usuario puede asignar a una tarea un período de planificación con inicio y fin.
- **Comportamiento esperado:** el período indica cuándo se planea trabajar en la tarea; no implica repetición ni modifica el vencimiento.
- **Criterios de aceptación:**
  - [ ] Se acepta un período con inicio y fin válidos.
  - [ ] Un período con fin anterior al inicio se rechaza.
  - [ ] El período puede consultarse y filtrarse.
  - [ ] Cambiar la recurrencia no altera el período de planificación.
- **Prioridad:** MVP.
- **Dependencias:** P-06.

### RF-030 — Configurar frecuencia de repetición

- **Descripción:** el usuario puede indicar si una tarea se repite y con qué patrón.
- **Comportamiento esperado:** la frecuencia genera ocurrencias; no define por sí sola el período de planificación ni la fecha de vencimiento.
- **Criterios de aceptación:**
  - [ ] Una tarea puede ser puntual o recurrente.
  - [ ] El patrón se guarda y se muestra de forma comprensible.
  - [ ] Una frecuencia inválida se rechaza.
  - [ ] La frecuencia no sobrescribe el período de planificación.
- **Prioridad:** MVP.
- **Dependencias:** P-06, P-12.

### RF-031 — Gestionar ocurrencias

- **Descripción:** el sistema representa cada repetición concreta de una tarea recurrente como una ocurrencia con identidad propia.
- **Comportamiento esperado:** cada ocurrencia puede tener su propio estado de finalización y puede consultarse en la fecha que le corresponde.
- **Criterios de aceptación:**
  - [ ] Las ocurrencias generadas son distinguibles entre sí.
  - [ ] Completar una ocurrencia no altera las demás sin regla aprobada.
  - [ ] Las ocurrencias respetan el patrón y las excepciones aprobadas.
  - [ ] Editar o eliminar una serie respeta P-12.
- **Prioridad:** MVP.
- **Dependencias:** P-06, P-12.

### RF-032 — Clasificar tareas

- **Descripción:** el usuario puede clasificar sus tareas según el esquema que se apruebe.
- **Comportamiento esperado:** el esquema puede ser categorías, etiquetas, proyectos o una combinación; la decisión está pendiente (P-04). El sistema no impone un esquema hasta su aprobación.
- **Criterios de aceptación:**
  - [ ] La clasificación aprobada se asigna y se muestra.
  - [ ] No se aceptan clasificaciones ajenas al usuario.
  - [ ] La clasificación puede usarse para filtrar.
  - [ ] Cambiar la clasificación no altera otros atributos.
- **Prioridad:** MVP condicionado.
- **Dependencias:** P-04.

### RF-033 — Buscar tareas

- **Descripción:** el usuario puede buscar entre sus tareas por texto.
- **Comportamiento esperado:** la búsqueda se aplica únicamente a los datos del usuario y devuelve coincidencias comprensibles.
- **Criterios de aceptación:**
  - [ ] La búsqueda no devuelve tareas de otros usuarios.
  - [ ] Una búsqueda sin coincidencias muestra un estado vacío.
  - [ ] La búsqueda puede combinarse con filtros.
  - [ ] El texto se trata de forma segura.
- **Prioridad:** MVP.

### RF-034 — Registrar notas o descripción

- **Descripción:** el usuario puede añadir texto libre a una tarea.
- **Comportamiento esperado:** el texto se guarda asociado a la tarea y se muestra en el detalle.
- **Criterios de aceptación:**
  - [ ] El texto se conserva al editar otros campos.
  - [ ] El contenido se muestra como texto, sin interpretar código.
  - [ ] Los límites de longitud se aplican según la decisión correspondiente.
- **Prioridad:** MVP.
- **Dependencias:** P-08 para la herramienta de validación y los límites que se aprueben.

### RF-035 — Vincular tarea a objetivo anual

- **Descripción:** el usuario puede asociar una tarea a un objetivo anual propio.
- **Comportamiento esperado:** el vínculo es opcional y solo puede establecerse entre entidades del mismo usuario. La influencia en el progreso depende de P-05.
- **Criterios de aceptación:**
  - [ ] Una tarea puede quedar sin objetivo.
  - [ ] Solo se pueden vincular objetivos del mismo usuario.
  - [ ] El vínculo se refleja en ambos detalles cuando el modelo lo permita.
  - [ ] Eliminar el vínculo no elimina la tarea ni el objetivo.
- **Prioridad:** MVP condicionado.
- **Dependencias:** P-05.

### RF-036 — Definir modalidad de tarea

- **Descripción:** el usuario puede indicar si una tarea es diaria o semanal.
- **Comportamiento esperado:** la modalidad se guarda con la tarea y determina cómo se presenta en el planificador. Solo se admiten las modalidades diaria y semanal; otras modalidades o frecuencias no forman parte del MVP. La relación entre la modalidad y la recurrencia queda pendiente (P-12).
- **Criterios de aceptación:**
  - [ ] Toda tarea tiene una modalidad diaria o semanal.
  - [ ] Una modalidad distinta de diaria o semanal se rechaza.
  - [ ] La modalidad se conserva al editar otros atributos.
  - [ ] La modalidad se refleja en la lista, el detalle y el planificador.
- **Prioridad:** MVP.
- **Dependencias:** P-12.

### RF-037 — Comportamiento de la tarea diaria

- **Descripción:** una tarea diaria pertenece a una fecha específica.
- **Comportamiento esperado:** la tarea diaria solo aparece en el panel del día al que pertenece, no puede moverse a otro día y no se repite automáticamente en otras fechas. Cada tarea diaria es independiente de las tareas de otros días.
- **Criterios de aceptación:**
  - [ ] La tarea diaria se muestra únicamente en el panel de su fecha.
  - [ ] Un intento de moverla a otro día se rechaza.
  - [ ] La tarea no genera apariciones automáticas en otras fechas.
  - [ ] Completar o modificar una tarea diaria no altera las de otros días.
- **Prioridad:** MVP.
- **Dependencias:** P-06.

### RF-038 — Comportamiento de la tarea semanal

- **Descripción:** una tarea semanal puede organizarse en cualquiera de los siete días de la semana.
- **Comportamiento esperado:** la tarea semanal puede arrastrarse al horario y tener varias programaciones sin duplicar la tarea. Sus programaciones pueden moverse entre días y horarios. La tarea permanece en la bandeja de tareas incompletas aunque ya tenga programaciones. El comportamiento de una tarea semanal fuera de la semana visible y su relación con la recurrencia quedan pendientes (P-12).
- **Criterios de aceptación:**
  - [ ] La tarea semanal puede programarse en cualquiera de los siete días.
  - [ ] Una misma tarea semanal admite varias programaciones sin duplicar la tarea.
  - [ ] Sus programaciones pueden moverse entre días y horarios.
  - [ ] La tarea incompleta permanece en la bandeja aunque tenga programaciones.
  - [ ] Su relación con recurrencias y ocurrencias respeta P-12.
- **Prioridad:** MVP.
- **Dependencias:** P-03, P-06, P-12.

---

## 5. Objetivos anuales

### RF-050 — Crear objetivo anual

- **Descripción:** el usuario puede registrar un objetivo asociado a un año.
- **Comportamiento esperado:** el objetivo se guarda con título, año y los atributos aprobados. La cardinalidad y el modelo de progreso dependen de P-05.
- **Criterios de aceptación:**
  - [ ] Un objetivo con datos válidos se crea y aparece en el año correspondiente.
  - [ ] Un año inválido se rechaza.
  - [ ] El objetivo pertenece exclusivamente al usuario autenticado.
  - [ ] El objetivo puede consultarse después de crearlo.
- **Prioridad:** MVP.
- **Dependencias:** P-05.

### RF-051 — Editar objetivo anual

- **Descripción:** el propietario puede modificar los atributos editables de un objetivo.
- **Comportamiento esperado:** los cambios se validan y persisten sin afectar objetivos ajenos.
- **Criterios de aceptación:**
  - [ ] Los cambios válidos se guardan.
  - [ ] Los datos inválidos se rechazan sin alterar el objetivo.
  - [ ] Un usuario no puede editar objetivos ajenos.
  - [ ] Cambiar el año se refleja en las vistas correspondientes.
- **Prioridad:** MVP.
- **Dependencias:** P-05.

### RF-052 — Eliminar o archivar objetivo

- **Descripción:** el propietario puede retirar un objetivo mediante la política aprobada.
- **Comportamiento esperado:** el objetivo deja de mostrarse como activo. La política de borrado está pendiente (P-10).
- **Criterios de aceptación:**
  - [ ] El objetivo retirado no aparece como activo.
  - [ ] Las tareas vinculadas no se eliminan automáticamente.
  - [ ] La operación solo afecta al propietario.
  - [ ] La acción es confirmada.
- **Prioridad:** MVP condicionado.
- **Dependencias:** P-10.

### RF-053 — Listar objetivos por año

- **Descripción:** el usuario puede consultar sus objetivos agrupados o filtrados por año.
- **Comportamiento esperado:** la vista muestra solo objetivos propios y permite identificar su estado y progreso.
- **Criterios de aceptación:**
  - [ ] La lista contiene únicamente objetivos del usuario.
  - [ ] El filtro por año funciona correctamente.
  - [ ] Un año sin objetivos muestra un estado vacío.
  - [ ] El progreso mostrado respeta el modelo aprobado.
- **Prioridad:** MVP.
- **Dependencias:** P-05.

### RF-054 — Ver detalle de objetivo

- **Descripción:** el usuario puede consultar el detalle de un objetivo propio.
- **Comportamiento esperado:** se muestran sus atributos, progreso, estado y tareas vinculadas cuando corresponda.
- **Criterios de aceptación:**
  - [ ] El detalle corresponde a un objetivo del usuario.
  - [ ] Un objetivo ajeno o inexistente produce un resultado no encontrado.
  - [ ] Las tareas vinculadas mostradas pertenecen al mismo usuario.
- **Prioridad:** MVP.
- **Dependencias:** P-05.

### RF-055 — Actualizar progreso de objetivo

- **Descripción:** el usuario puede registrar o consultar el avance de un objetivo.
- **Comportamiento esperado:** el progreso puede ser manual o calculado a partir de tareas, según la decisión P-05. El sistema no mezcla ambos modelos sin aprobación.
- **Criterios de aceptación:**
  - [ ] El progreso se muestra de forma consistente con el modelo aprobado.
  - [ ] Un valor fuera de rango se rechaza.
  - [ ] El progreso no puede modificarse para objetivos ajenos.
  - [ ] El dashboard y las estadísticas reflejan el mismo valor.
- **Prioridad:** MVP condicionado.
- **Dependencias:** P-05.

### RF-056 — Gestionar estado del objetivo

- **Descripción:** el usuario puede consultar y cambiar el estado de un objetivo según el catálogo aprobado.
- **Comportamiento esperado:** el estado refleja la situación del objetivo; el catálogo exacto está pendiente (P-07).
- **Criterios de aceptación:**
  - [ ] Solo se aceptan estados del catálogo aprobado.
  - [ ] El estado se refleja en lista, detalle y dashboard.
  - [ ] Un estado final no admite cambios incompatibles según la regla aprobada.
- **Prioridad:** MVP condicionado.
- **Dependencias:** P-05, P-07.

### RF-057 — Asociar tareas a un objetivo

- **Descripción:** el usuario puede asociar tareas propias a un objetivo propio.
- **Comportamiento esperado:** la asociación es opcional y no altera la propiedad de las entidades. Su efecto en el progreso depende de P-05.
- **Criterios de aceptación:**
  - [ ] Solo se asocian tareas y objetivos del mismo usuario.
  - [ ] Una tarea puede desasociarse sin eliminar el objetivo.
  - [ ] La asociación se refleja en el detalle del objetivo.
  - [ ] El progreso se recalcula o permanece manual según P-05.
- **Prioridad:** MVP condicionado.
- **Dependencias:** P-05.

---

## 6. Planificador semanal

### RF-070 — Crear bloque horario independiente

- **Descripción:** el usuario puede crear un bloque horario directamente en su horario, sin necesidad de que exista una tarea.
- **Comportamiento esperado:** el bloque se registra con título, fecha, hora de inicio y hora de fin. La duración debe ser mayor que cero. La duración mínima, la duración por defecto y los límites del día están pendientes (P-03).
- **Criterios de aceptación:**
  - [ ] Un bloque con datos válidos se crea y aparece en el horario.
  - [ ] Un bloque sin título o con rango horario inválido se rechaza.
  - [ ] El bloque pertenece al usuario autenticado.
  - [ ] El bloque existe aunque no tenga tarea vinculada.
- **Prioridad:** MVP.
- **Dependencias:** P-03, P-06.

### RF-071 — Editar bloque horario

- **Descripción:** el propietario puede modificar los datos de un bloque horario propio.
- **Comportamiento esperado:** los cambios se validan y se reflejan en la vista diaria y en el panel semanal. Editar un bloque vinculado no modifica la tarea, y editar un bloque independiente no crea una tarea.
- **Criterios de aceptación:**
  - [ ] Los campos editables se actualizan y persisten.
  - [ ] Un rango inválido se rechaza.
  - [ ] Un usuario no puede editar bloques ajenos.
  - [ ] La edición de un bloque vinculado no altera la tarea.
- **Prioridad:** MVP.
- **Dependencias:** P-03, P-06.

### RF-072 — Eliminar bloque horario

- **Descripción:** el propietario puede eliminar un bloque horario propio.
- **Comportamiento esperado:** el bloque desaparece de las vistas. Si estaba vinculado a una tarea, la tarea permanece intacta y conserva sus demás programaciones.
- **Criterios de aceptación:**
  - [ ] El bloque eliminado deja de mostrarse.
  - [ ] La tarea vinculada no se elimina.
  - [ ] Las demás programaciones de la tarea permanecen.
  - [ ] La operación solo afecta al propietario.
  - [ ] La acción es confirmada.
- **Prioridad:** MVP.
- **Dependencias:** P-10.

### RF-073 — Crear programación al arrastrar una tarea

- **Descripción:** el usuario puede arrastrar una tarea semanal desde la bandeja hacia un día y horario del panel semanal, creando una programación.
- **Comportamiento esperado:** la programación se representa como un bloque horario vinculado a la tarea, sin duplicar la tarea. Una misma tarea puede tener varias programaciones en días y horarios distintos. La programación es independiente de la fecha de vencimiento y del período de planificación.
- **Criterios de aceptación:**
  - [ ] Arrastrar una tarea semanal al horario crea un bloque vinculado a esa tarea.
  - [ ] La tarea no se duplica.
  - [ ] Se pueden crear varias programaciones para una misma tarea.
  - [ ] La tarea permanece en la bandeja aunque tenga programaciones.
  - [ ] La programación no modifica el vencimiento ni el período de planificación.
- **Prioridad:** MVP.
- **Dependencias:** P-03, P-06, P-12.

### RF-074 — Eliminar programación

- **Descripción:** el usuario puede eliminar una programación de una tarea.
- **Comportamiento esperado:** el bloque vinculado desaparece y la tarea sigue existiendo con sus demás programaciones.
- **Criterios de aceptación:**
  - [ ] La programación eliminada deja de mostrarse.
  - [ ] La tarea no se elimina.
  - [ ] Las demás programaciones de la tarea permanecen.
  - [ ] El cambio persiste.
  - [ ] La operación solo afecta a entidades del propietario.
- **Prioridad:** MVP.
- **Dependencias:** P-10.

### RF-075 — Vista diaria complementaria

- **Descripción:** el usuario puede visualizar los bloques y las tareas diarias de una fecha concreta.
- **Comportamiento esperado:** la vista muestra los bloques ordenados por hora de inicio y las tareas diarias de esa fecha. Las tareas semanales aparecen únicamente a través de sus programaciones.
- **Criterios de aceptación:**
  - [ ] Se muestran solo datos del usuario.
  - [ ] Los bloques se ordenan por hora de inicio.
  - [ ] Las tareas diarias se muestran solo en su fecha.
  - [ ] La tarea vinculada se identifica visualmente.
  - [ ] Un día sin elementos muestra un estado vacío.
- **Prioridad:** MVP.
- **Dependencias:** P-03, P-06.

### RF-076 — Panel semanal fijo de lunes a domingo

- **Descripción:** el panel principal del planificador muestra siempre los siete días de la semana, de lunes a domingo.
- **Comportamiento esperado:** la semana es fija y no se ofrece ninguna opción para cambiar su día de inicio. Los bloques se ubican según su fecha y rango horario. Las tareas diarias aparecen solo en el día al que pertenecen.
- **Criterios de aceptación:**
  - [ ] El panel muestra los siete días, de lunes a domingo.
  - [ ] No existe una opción para configurar otro inicio de semana.
  - [ ] Los bloques respetan su fecha y rango horario.
  - [ ] Las tareas diarias solo aparecen en su día.
  - [ ] Se muestran solo datos del usuario.
- **Prioridad:** MVP.
- **Dependencias:** P-03, P-06.

### RF-077 — Navegar entre semanas y días

- **Descripción:** el usuario puede moverse a semanas y días anteriores o posteriores.
- **Comportamiento esperado:** la navegación actualiza el rango visible y carga los bloques y tareas correspondientes, manteniendo la semana fija de lunes a domingo.
- **Criterios de aceptación:**
  - [ ] Es posible avanzar y retroceder semana y día.
  - [ ] Es posible volver a la fecha actual.
  - [ ] Los elementos mostrados corresponden al rango visible.
  - [ ] La navegación no mezcla datos de otros usuarios.
- **Prioridad:** MVP.
- **Dependencias:** P-03, P-06.

### RF-078 — Mover bloque horario

- **Descripción:** el usuario puede mover un bloque horario a otro día u hora dentro del horario.
- **Comportamiento esperado:** el sistema actualiza el rango del bloque y persiste el cambio. El movimiento respeta que las tareas diarias no pueden moverse a otro día. Las reglas de solapamiento y precisión dependen de P-03.
- **Criterios de aceptación:**
  - [ ] El bloque se mueve y conserva su duración.
  - [ ] El cambio persiste tras recargar.
  - [ ] Un movimiento que produzca un rango inválido se rechaza o corrige según P-03.
  - [ ] Una tarea diaria no puede moverse a otro día.
  - [ ] No se puede mover un bloque ajeno.
- **Prioridad:** MVP.
- **Dependencias:** P-03, P-06.

### RF-079 — Redimensionar bloque horario

- **Descripción:** el usuario puede cambiar la duración de un bloque horario arrastrando sus extremos.
- **Comportamiento esperado:** el sistema actualiza el inicio o el fin y persiste el cambio. La duración mínima y la precisión están pendientes (P-03).
- **Criterios de aceptación:**
  - [ ] El redimensionamiento mantiene un rango válido.
  - [ ] La nueva duración persiste tras recargar.
  - [ ] Una duración inválida se rechaza o ajusta según P-03.
  - [ ] No se puede redimensionar un bloque ajeno.
- **Prioridad:** MVP.
- **Dependencias:** P-03.

### RF-080 — Persistir cambios del horario

- **Descripción:** las operaciones de creación, edición, movimiento, redimensionamiento y eliminación de bloques y programaciones se guardan de forma persistente.
- **Comportamiento esperado:** al recargar o volver a acceder, el horario refleja el último estado guardado correctamente.
- **Criterios de aceptación:**
  - [ ] Los cambios confirmados sobreviven a una recarga.
  - [ ] Un error de guardado no deja la interfaz como si el cambio hubiera persistido.
  - [ ] El usuario recibe feedback claro ante un fallo.
  - [ ] Los cambios de un usuario no afectan a otro.
- **Prioridad:** MVP.

### RF-081 — Validar solapamientos

- **Descripción:** el sistema detecta bloques horarios que se superponen en el tiempo.
- **Comportamiento esperado:** la política puede ser permitir, advertir o bloquear; la decisión está pendiente (P-03). Hasta aprobarla, no se impone un comportamiento definitivo.
- **Criterios de aceptación:**
  - [ ] La detección considera únicamente bloques del mismo usuario.
  - [ ] La interfaz comunica el solapamiento según la política aprobada.
  - [ ] La validación se ejecuta también en el servidor.
  - [ ] Los límites del día se respetan según P-03.
- **Prioridad:** MVP condicionado.
- **Dependencias:** P-03, P-06.

### RF-082 — Mostrar bandeja de tareas semanales incompletas

- **Descripción:** el planificador muestra una bandeja con todas las tareas semanales incompletas del usuario.
- **Comportamiento esperado:** la bandeja incluye tareas semanales con o sin programaciones. Arrastrar una tarea al horario no la elimina de la bandeja. Las tareas completadas no se eliminan y siguen siendo consultables en el módulo de tareas.
- **Criterios de aceptación:**
  - [ ] La bandeja muestra todas las tareas semanales incompletas del usuario.
  - [ ] Incluye tareas que ya tienen programaciones.
  - [ ] Arrastrar una tarea al horario no la quita de la bandeja.
  - [ ] No se muestran tareas de otros usuarios.
  - [ ] Las tareas diarias no aparecen en la bandeja.
- **Prioridad:** MVP.
- **Dependencias:** P-12.

### RF-083 — Gestionar el estado de cada programación

- **Descripción:** cada programación tiene su propio estado, independiente del estado de la tarea y del de las demás programaciones.
- **Comportamiento esperado:** completar una programación no completa las demás ni la tarea. Completar todas las programaciones no completa automáticamente la tarea. La tarea solo se completa mediante una acción manual del usuario.
- **Criterios de aceptación:**
  - [ ] Cada programación refleja su propio estado.
  - [ ] Completar una programación no completa las demás.
  - [ ] Completar todas las programaciones no completa automáticamente la tarea.
  - [ ] Completar la tarea requiere una acción manual.
  - [ ] Las programaciones completadas conservan su información y siguen siendo consultables.
- **Prioridad:** MVP.
- **Dependencias:** P-07, P-10.

### RF-084 — Respetar las restricciones de las tareas diarias

- **Descripción:** el planificador trata las tareas diarias de forma distinta a las semanales.
- **Comportamiento esperado:** una tarea diaria aparece únicamente en el panel de su fecha, no puede arrastrarse a otro día y no se repite automáticamente. Cada tarea diaria es independiente de las de otros días.
- **Criterios de aceptación:**
  - [ ] La tarea diaria se muestra solo en el panel de su fecha.
  - [ ] Arrastrarla a otro día se rechaza.
  - [ ] No genera apariciones automáticas en otras fechas.
  - [ ] Completarla o modificarla no altera las tareas de otros días.
- **Prioridad:** MVP.
- **Dependencias:** P-03, P-06.

---

## 7. Cierre diario

### RF-100 — Abrir el cierre diario

- **Descripción:** al finalizar el día, el sistema presenta automáticamente el modal de cierre diario.
- **Comportamiento esperado:** el modal muestra individualmente las tareas diarias y las programaciones correspondientes a esa fecha. El usuario revisa cada elemento y decide manualmente si está completado o pendiente. La apertura automática del modal no modifica ningún estado, y llegar al final del día no completa tareas ni programaciones. Las notificaciones siguen fuera del alcance.
- **Criterios de aceptación:**
  - [ ] El modal se presenta automáticamente al finalizar el día.
  - [ ] El modal se abre para la fecha correspondiente.
  - [ ] Se muestran individualmente las tareas diarias de esa fecha.
  - [ ] Se muestran individualmente las programaciones de esa fecha.
  - [ ] El usuario decide manualmente si cada elemento está completado o pendiente.
  - [ ] La apertura automática del modal no modifica ningún estado.
  - [ ] Solo se muestran datos del usuario.
  - [ ] Un día sin elementos muestra un estado vacío.
- **Prioridad:** MVP.
- **Dependencias:** P-06, P-07.

### RF-101 — Registrar resultados del día

- **Descripción:** el usuario registra individualmente el resultado de cada tarea y programación del día.
- **Comportamiento esperado:** cada resultado se guarda de manera persistente. Marcar una programación como completada no completa otras programaciones ni la tarea asociada. Marcar todas las programaciones como completadas tampoco completa automáticamente la tarea asociada. La tarea original únicamente puede pasar a completada mediante una acción manual y explícita del usuario. El cierre diario no modifica automáticamente el estado de una tarea como consecuencia de completar sus programaciones.
- **Criterios de aceptación:**
  - [ ] Cada tarea y programación puede registrarse individualmente como completada o pendiente.
  - [ ] Cada resultado registrado persiste.
  - [ ] Marcar una programación como completada no completa otras programaciones.
  - [ ] Marcar una programación como completada no completa la tarea asociada.
  - [ ] Marcar todas las programaciones como completadas no completa automáticamente la tarea asociada.
  - [ ] La tarea solo pasa a completada mediante una acción manual y explícita del usuario.
  - [ ] El cierre diario no modifica automáticamente el estado de la tarea al completar sus programaciones.
  - [ ] La operación solo afecta a datos del propietario.
- **Prioridad:** MVP.
- **Dependencias:** P-07, P-10.

### RF-102 — Calcular el cumplimiento diario

- **Descripción:** el sistema calcula el cumplimiento del día a partir de los resultados registrados en el cierre diario.
- **Comportamiento esperado:** el cálculo usa las tareas y programaciones registradas para esa fecha. La fórmula exacta está pendiente (P-14).
- **Criterios de aceptación:**
  - [ ] El cumplimiento se calcula a partir de los resultados registrados.
  - [ ] El resultado coincide con los datos del día.
  - [ ] El resultado se presenta con una explicación comprensible.
  - [ ] No se generan divisiones por cero.
- **Prioridad:** MVP.
- **Dependencias:** P-14.

### RF-103 — Base del progreso semanal y anual

- **Descripción:** los resultados del cierre diario se utilizan para calcular el progreso semanal y anual.
- **Comportamiento esperado:** el progreso semanal y anual se construye a partir de los resultados diarios registrados. Las fórmulas exactas están pendientes (P-14).
- **Criterios de aceptación:**
  - [ ] El progreso semanal se calcula a partir de los resultados diarios.
  - [ ] El progreso anual se calcula a partir de los resultados diarios.
  - [ ] Los cálculos usan solo datos del usuario.
  - [ ] Las fórmulas respetan P-14.
- **Prioridad:** MVP.
- **Dependencias:** P-14.

### RF-104 — Sin completado automático por el transcurso del tiempo

- **Descripción:** el sistema nunca completa tareas ni programaciones por el simple transcurso del tiempo.
- **Comportamiento esperado:** las programaciones solo cambian de estado mediante una acción manual del usuario. Las tareas solo cambian a completadas mediante una acción manual y explícita del usuario. Registrar el resultado de una programación en el cierre diario no modifica el estado de la tarea asociada. El sistema puede presentar automáticamente el modal de cierre diario, pero esto no implica modificar estados.
- **Criterios de aceptación:**
  - [ ] Una tarea nunca se completa automáticamente al pasar su fecha.
  - [ ] Una programación nunca se completa automáticamente al terminar su horario.
  - [ ] Las programaciones solo cambian de estado mediante una acción manual del usuario.
  - [ ] Las tareas solo cambian a completadas mediante una acción manual y explícita del usuario.
  - [ ] Registrar el resultado de una programación en el cierre diario no modifica el estado de la tarea asociada.
  - [ ] La presentación automática del modal de cierre diario no modifica estados.
- **Prioridad:** MVP.
- **Dependencias:** P-07.

---

## 8. Dashboard

### RF-090 — Mostrar tareas del día

- **Descripción:** el dashboard muestra las tareas diarias, las programaciones y los vencimientos relevantes para la fecha actual del usuario.
- **Comportamiento esperado:** se incluyen las tareas diarias de la fecha, las programaciones del día y las tareas que vencen hoy, según el modelo temporal aprobado.
- **Criterios de aceptación:**
  - [ ] Solo se muestran datos del usuario.
  - [ ] Se muestran las tareas diarias de la fecha.
  - [ ] Se muestran las programaciones del día.
  - [ ] Se distinguen tareas planificadas y tareas que vencen.
  - [ ] Las tareas completadas se diferencian de las pendientes.
  - [ ] Un día sin tareas muestra un estado vacío.
- **Prioridad:** MVP.
- **Dependencias:** P-06.

### RF-091 — Mostrar próximos vencimientos

- **Descripción:** el dashboard muestra las tareas propias con vencimiento próximo.
- **Comportamiento esperado:** se ordenan por fecha y se excluyen las completadas según la regla aprobada.
- **Criterios de aceptación:**
  - [ ] Los vencimientos se ordenan cronológicamente.
  - [ ] No se muestran tareas ajenas.
  - [ ] La ventana de próximos días se define según P-14.
- **Prioridad:** MVP.
- **Dependencias:** P-06, P-14.

### RF-092 — Mostrar tareas vencidas

- **Descripción:** el dashboard muestra tareas propias vencidas y no completadas.
- **Comportamiento esperado:** el cálculo de vencimiento respeta P-06 y el estado de finalización aprobado.
- **Criterios de aceptación:**
  - [ ] Solo aparecen tareas vencidas no completadas.
  - [ ] El conteo coincide con la lista mostrada.
  - [ ] Las tareas ajenas no aparecen.
- **Prioridad:** MVP.
- **Dependencias:** P-06, P-07.

### RF-093 — Mostrar objetivos activos y su progreso

- **Descripción:** el dashboard muestra un resumen de los objetivos anuales activos.
- **Comportamiento esperado:** se presenta el progreso según el modelo aprobado (P-05) y el año correspondiente.
- **Criterios de aceptación:**
  - [ ] Solo se muestran objetivos del usuario.
  - [ ] El progreso coincide con el del módulo de objetivos.
  - [ ] Los objetivos finalizados se distinguen de los activos.
- **Prioridad:** MVP.
- **Dependencias:** P-05.

### RF-094 — Mostrar bloques horarios del día

- **Descripción:** el dashboard muestra los bloques horarios del día actual, tanto vinculados a tareas como independientes.
- **Comportamiento esperado:** se ordenan por hora y muestran su vínculo con tareas cuando exista.
- **Criterios de aceptación:**
  - [ ] Se muestran solo bloques del usuario.
  - [ ] Se incluyen bloques vinculados e independientes.
  - [ ] El orden es cronológico.
  - [ ] Los bloques vinculados identifican la tarea.
  - [ ] Un día sin bloques muestra un estado vacío.
- **Prioridad:** MVP.
- **Dependencias:** P-03, P-06.

### RF-095 — Accesos rápidos

- **Descripción:** el dashboard ofrece accesos para crear una tarea o un bloque horario.
- **Comportamiento esperado:** cada acceso abre el flujo de creación correspondiente sin perder el contexto del dashboard.
- **Criterios de aceptación:**
  - [ ] El acceso a crear tarea abre el formulario de tarea.
  - [ ] El acceso a crear bloque horario abre el flujo correspondiente.
  - [ ] Los flujos respetan autenticación y propiedad.
  - [ ] Cancelar el flujo devuelve al dashboard sin crear registros.
- **Prioridad:** MVP.

---

## 9. Estadísticas

### RF-110 — Tareas completadas por período

- **Descripción:** el usuario puede consultar cuántas tareas u ocurrencias completó en un período.
- **Comportamiento esperado:** el cálculo usa la fecha de finalización y los datos del usuario autenticado.
- **Criterios de aceptación:**
  - [ ] El período puede seleccionarse dentro de los límites aprobados.
  - [ ] El conteo incluye solo tareas del usuario.
  - [ ] El resultado coincide con los datos de tareas.
  - [ ] Un período sin datos muestra cero o estado vacío.
- **Prioridad:** MVP.
- **Dependencias:** P-06, P-14.

### RF-111 — Tasa de finalización

- **Descripción:** el usuario puede consultar la proporción de tareas completadas frente al total del período.
- **Comportamiento esperado:** la fórmula exacta y el tratamiento de ocurrencias se definen en P-14.
- **Criterios de aceptación:**
  - [ ] El valor se calcula sobre datos del usuario.
  - [ ] La fórmula es consistente y documentada.
  - [ ] El resultado se presenta con una explicación comprensible.
  - [ ] No se generan divisiones por cero.
- **Prioridad:** MVP.
- **Dependencias:** P-14.

### RF-112 — Distribución por estado

- **Descripción:** el usuario puede consultar la distribución de sus tareas por estado de finalización.
- **Comportamiento esperado:** se muestran los estados aprobados (P-07) con sus conteos.
- **Criterios de aceptación:**
  - [ ] Los estados mostrados coinciden con el catálogo aprobado.
  - [ ] La suma de conteos coincide con el total considerado.
  - [ ] No se incluyen tareas ajenas.
- **Prioridad:** MVP.
- **Dependencias:** P-07, P-14.

### RF-113 — Distribución por prioridad

- **Descripción:** el usuario puede consultar la distribución de sus tareas por prioridad.
- **Comportamiento esperado:** se muestran las prioridades aprobadas (P-07) con sus conteos.
- **Criterios de aceptación:**
  - [ ] Las prioridades mostradas coinciden con el catálogo aprobado.
  - [ ] La suma de conteos coincide con el total considerado.
  - [ ] No se incluyen tareas ajenas.
- **Prioridad:** MVP condicionado.
- **Dependencias:** P-07, P-14.

### RF-114 — Avance de objetivos

- **Descripción:** el usuario puede consultar el avance de sus objetivos anuales.
- **Comportamiento esperado:** la métrica respeta el modelo de progreso aprobado (P-05).
- **Criterios de aceptación:**
  - [ ] Se muestran solo objetivos del usuario.
  - [ ] El avance coincide con el módulo de objetivos.
  - [ ] El año puede filtrarse.
- **Prioridad:** MVP.
- **Dependencias:** P-05, P-14.

### RF-115 — Filtrar estadísticas por rango

- **Descripción:** el usuario puede aplicar un rango de fechas a las estadísticas.
- **Comportamiento esperado:** todas las métricas visibles respetan el rango seleccionado y el modelo temporal aprobado.
- **Criterios de aceptación:**
  - [ ] Un rango válido actualiza las métricas.
  - [ ] Un rango inválido se rechaza.
  - [ ] El rango no permite acceder a datos ajenos.
  - [ ] El rango aplicado se muestra claramente.
- **Prioridad:** MVP.
- **Dependencias:** P-06, P-14.

---

## 10. Configuración

### RF-130 — Consultar y editar preferencias de perfil

- **Descripción:** el usuario puede consultar y actualizar sus preferencias personales.
- **Comportamiento esperado:** las preferencias se guardan por usuario y se aplican en las vistas correspondientes.
- **Criterios de aceptación:**
  - [ ] Los cambios válidos persisten.
  - [ ] Las preferencias de un usuario no afectan a otro.
  - [ ] Los valores inválidos se rechazan.
- **Prioridad:** MVP.

### RF-131 — Configurar zona horaria

- **Descripción:** el usuario puede seleccionar su zona horaria cuando el modelo esté aprobado.
- **Comportamiento esperado:** la zona seleccionada se usa para interpretar fechas y horarios según P-06.
- **Criterios de aceptación:**
  - [ ] Solo se aceptan zonas válidas del catálogo aprobado.
  - [ ] El cambio se refleja en dashboard, tareas y horario.
  - [ ] La preferencia persiste.
- **Prioridad:** MVP condicionado.
- **Dependencias:** P-06.

### RF-132 — Semana fija de lunes a domingo

- **Descripción:** las vistas de horario y estadísticas usan siempre una semana fija de lunes a domingo.
- **Comportamiento esperado:** el sistema no ofrece ninguna opción para cambiar el día de inicio de semana. La semana comienza en lunes y termina en domingo. Los límites semanales frente a zonas horarias quedan pendientes (P-06).
- **Criterios de aceptación:**
  - [ ] La vista semanal comienza siempre en lunes y termina en domingo.
  - [ ] No existe una preferencia para cambiar el inicio de semana.
  - [ ] No se almacena un día de inicio de semana configurable.
  - [ ] La semana fija no altera los datos almacenados.
- **Prioridad:** MVP.
- **Dependencias:** P-06.

### RF-133 — Configurar formato de fecha

- **Descripción:** el usuario puede elegir el formato de presentación de fechas.
- **Comportamiento esperado:** el formato afecta solo a la visualización, no al valor almacenado.
- **Criterios de aceptación:**
  - [ ] El formato seleccionado persiste.
  - [ ] Las fechas se muestran de forma coherente.
  - [ ] Cambiar el formato no modifica los datos.
- **Prioridad:** MVP condicionado.
- **Dependencias:** P-06.

### RF-134 — Idioma de la interfaz

- **Descripción:** la interfaz se presenta en español.
- **Comportamiento esperado:** los textos visibles están en español y no hay cadenas de interfaz sin traducir en el MVP. La arquitectura para futuros idiomas no está aprobada.
- **Criterios de aceptación:**
  - [ ] Las vistas principales están en español.
  - [ ] Los mensajes de error y validación están en español.
  - [ ] No se promete soporte multilingüe en el MVP.
- **Prioridad:** MVP.
- **Dependencias:** Decisión aprobada A-06.

### RF-135 — Preferencias de visualización del horario

- **Descripción:** el usuario puede ajustar preferencias de visualización del horario según las opciones que se aprueben.
- **Comportamiento esperado:** las preferencias se guardan y se aplican a la vista diaria y al panel semanal. Ninguna preferencia permite cambiar el inicio de semana, que permanece fijo en lunes.
- **Criterios de aceptación:**
  - [ ] Las opciones disponibles corresponden a las aprobadas.
  - [ ] Los cambios persisten.
  - [ ] Las preferencias no alteran los bloques almacenados.
  - [ ] Las preferencias no permiten cambiar el inicio de semana.
- **Prioridad:** MVP condicionado.
- **Dependencias:** P-03.

---

## 11. Trazabilidad

| Decisión pendiente | Requisitos afectados |
|---|---|
| P-01 | RF-001, RF-002, RF-003, RF-004, RF-005, RF-006, RF-007 |
| P-02 | RF-005 |
| P-03 | RF-070, RF-071, RF-073, RF-075, RF-076, RF-077, RF-078, RF-079, RF-081, RF-084, RF-094, RF-135 |
| P-04 | RF-020, RF-021, RF-024, RF-032 |
| P-05 | RF-035, RF-050, RF-051, RF-052, RF-053, RF-054, RF-055, RF-056, RF-057, RF-093, RF-114 |
| P-06 | RF-020, RF-021, RF-028, RF-029, RF-030, RF-031, RF-037, RF-038, RF-070, RF-071, RF-073, RF-075, RF-076, RF-077, RF-078, RF-084, RF-090, RF-091, RF-092, RF-100, RF-110, RF-115, RF-131, RF-132, RF-133 |
| P-07 | RF-020, RF-021, RF-024, RF-026, RF-027, RF-056, RF-083, RF-092, RF-100, RF-101, RF-104, RF-112, RF-113 |
| P-08 | RF-034 y validaciones transversales |
| P-09 | Criterios de accesibilidad de toda la interfaz |
| P-10 | RF-022, RF-052, RF-072, RF-074, RF-083, RF-101 |
| P-11 | Roles y administración, sin requisitos MVP |
| P-12 | RF-020, RF-021, RF-026, RF-030, RF-031, RF-036, RF-037, RF-038, RF-073, RF-082 |
| P-13 | Rendimiento y capacidad de todos los módulos |
| P-14 | RF-091, RF-102, RF-103, RF-110, RF-111, RF-112, RF-113, RF-114, RF-115 |
