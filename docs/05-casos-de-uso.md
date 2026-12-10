# Casos de uso

## 1. Actores

| Actor | Tipo | Descripción |
|---|---|---|
| Visitante | Principal | Persona sin sesión iniciada que puede registrarse o autenticarse. |
| Usuario registrado | Principal | Persona autenticada que administra exclusivamente sus propios datos. |
| Sistema | Secundario | Realiza validaciones, cálculos temporales y persistencia. |

No se ha aprobado un actor administrador (P-11).

## 2. Convenciones

- **Precondición:** estado necesario antes de iniciar el caso de uso.
- **Flujo principal:** secuencia esperada sin errores.
- **Flujo alternativo:** desviación válida o situación de error.
- **Resultado esperado:** estado observable al finalizar.
- Los casos condicionados no se implementan hasta resolver la decisión indicada.

## 3. Índice de casos de uso

| ID | Nombre | Actor | Módulo | Estado |
|---|---|---|---|---|
| UC-001 | Registrarse | Visitante | Autenticación | Condicionado a P-01 |
| UC-002 | Iniciar sesión | Visitante | Autenticación | Condicionado a P-01 |
| UC-003 | Cerrar sesión | Usuario | Autenticación | Condicionado a P-01 |
| UC-004 | Recuperar contraseña | Visitante | Autenticación | Incluido en MVP; detalles P-02 |
| UC-005 | Editar perfil | Usuario | Autenticación | Condicionado a P-01 |
| UC-006 | Crear tarea | Usuario | Tareas | Aprobado |
| UC-007 | Editar tarea | Usuario | Tareas | Condicionado a P-12 |
| UC-008 | Completar o reabrir tarea | Usuario | Tareas | Aprobado |
| UC-009 | Configurar recurrencia | Usuario | Tareas | Condicionado a P-12 |
| UC-010 | Asignar período de planificación | Usuario | Tareas | Aprobado |
| UC-011 | Consultar y filtrar tareas | Usuario | Tareas | Aprobado |
| UC-012 | Crear objetivo anual | Usuario | Objetivos | Condicionado a P-05 |
| UC-013 | Actualizar progreso de objetivo | Usuario | Objetivos | Condicionado a P-05 |
| UC-014 | Crear o editar bloque horario independiente | Usuario | Planificador semanal | Aprobado; detalles P-03 |
| UC-015 | Programar tarea semanal desde la bandeja | Usuario | Planificador semanal | Aprobado; detalles P-03, P-12 |
| UC-016 | Mover o redimensionar bloque horario | Usuario | Planificador semanal | Condicionado a P-03 |
| UC-017 | Consultar dashboard | Usuario | Dashboard | Aprobado |
| UC-018 | Consultar estadísticas | Usuario | Estadísticas | Condicionado a P-14 |
| UC-019 | Configurar preferencias | Usuario | Configuración | Condicionado a P-06 |
| UC-020 | Archivar tarea u objetivo | Usuario | Tareas / Objetivos | Condicionado a P-10 |
| UC-021 | Eliminar bloque horario o programación | Usuario | Planificador semanal | Aprobado; detalles P-10 |
| UC-022 | Asociar tarea a objetivo anual | Usuario | Tareas / Objetivos | Condicionado a P-05 |
| UC-023 | Cambiar contraseña | Usuario | Autenticación | Condicionado a P-01 |
| UC-024 | Consultar panel semanal y bandeja | Usuario | Planificador semanal | Aprobado; detalles P-03, P-06, P-12 |
| UC-025 | Gestionar estado de programación | Usuario | Planificador semanal | Aprobado; detalles P-07, P-10 |
| UC-026 | Realizar cierre diario | Usuario / Sistema | Cierre diario | Incluido en MVP; detalles P-06, P-07, P-14 |

---

## 4. Detalle de casos de uso

### UC-001 — Registrarse

- **Actor principal:** Visitante.
- **Precondiciones:** el visitante no tiene sesión iniciada y conoce los datos requeridos por el registro.
- **Flujo principal:**
  1. El visitante abre el formulario de registro.
  2. Introduce los datos exigidos.
  3. El sistema valida formato, obligatoriedad y unicidad del identificador.
  4. El sistema crea la cuenta con la contraseña protegida.
  5. El sistema confirma la creación y aplica la política de acceso posterior definida en P-01.
- **Flujos alternativos:**
  - Datos inválidos: el sistema muestra los errores y no crea la cuenta.
  - Identificador duplicado: el sistema rechaza el registro sin revelar datos de la cuenta existente.
  - Fallo de persistencia: no se crea una cuenta parcial.
- **Resultado esperado:** existe una única cuenta válida o ninguna, y el visitante recibe una confirmación o un error comprensible.
- **Requisitos:** RF-001.
- **Decisiones:** P-01.

### UC-002 — Iniciar sesión

- **Actor principal:** Visitante.
- **Precondiciones:** existe una cuenta válida.
- **Flujo principal:**
  1. El visitante introduce sus credenciales.
  2. El sistema las verifica.
  3. El sistema crea una sesión válida.
  4. El sistema redirige a una vista privada.
- **Flujos alternativos:**
  - Credenciales incorrectas: se rechaza el acceso con un mensaje genérico.
  - Demasiados intentos: se aplica la política de limitación aprobada.
  - Sesión no disponible: se informa un error sin crear acceso.
- **Resultado esperado:** el usuario accede a sus propios datos o permanece sin sesión.
- **Requisitos:** RF-002, RF-004.
- **Decisiones:** P-01.

### UC-003 — Cerrar sesión

- **Actor principal:** Usuario registrado.
- **Precondiciones:** existe una sesión válida.
- **Flujo principal:**
  1. El usuario solicita cerrar sesión.
  2. El sistema invalida la sesión.
  3. El sistema redirige a una vista pública.
- **Flujos alternativos:**
  - La sesión ya no existe: el sistema trata la operación como completada.
  - Falla la invalidación: se informa el problema y no se simula un cierre exitoso.
- **Resultado esperado:** la sesión deja de permitir operaciones privadas.
- **Requisitos:** RF-003, RF-004.
- **Decisiones:** P-01.

### UC-004 — Recuperar contraseña

- **Actor principal:** Visitante.
- **Precondiciones:** el canal de recuperación está definido según P-02.
- **Flujo principal:**
  1. El visitante solicita recuperar su contraseña.
  2. El sistema responde de forma uniforme.
  3. El sistema emite un mecanismo temporal de un solo uso.
  4. El visitante accede al mecanismo por el canal aprobado.
  5. El visitante establece una nueva contraseña válida.
  6. El sistema invalida el mecanismo y confirma el cambio.
- **Flujos alternativos:**
  - Identificador inexistente: la respuesta es uniforme y no se emite mecanismo.
  - Mecanismo expirado o usado: se rechaza y se indica que debe solicitarse otro.
  - Contraseña inválida: se rechaza sin consumir el mecanismo, según la política aprobada.
- **Resultado esperado:** la contraseña se actualiza de forma segura o no se produce ningún cambio.
- **Requisitos:** RF-005.
- **Decisiones:** P-01, P-02.
- **Nota:** la funcionalidad integra el MVP. El canal y los detalles técnicos deben resolverse en P-02 antes de implementarla.

### UC-005 — Editar perfil

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida.
- **Flujo principal:**
  1. El usuario abre su perfil.
  2. El sistema muestra únicamente sus datos.
  3. El usuario modifica los campos permitidos.
  4. El sistema valida y guarda.
  5. El sistema confirma los cambios.
- **Flujos alternativos:**
  - Datos inválidos: se rechazan sin guardar.
  - Intento de modificar un campo no editable: se ignora o rechaza.
  - Sesión expirada: se redirige al acceso.
- **Resultado esperado:** el perfil propio refleja los cambios válidos.
- **Requisitos:** RF-007.
- **Decisiones:** P-01.

### UC-006 — Crear tarea

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida.
- **Flujo principal:**
  1. El usuario inicia la creación de una tarea.
  2. Introduce título y elige la modalidad de la tarea: diaria o semanal.
  3. Si la tarea es diaria, indica la fecha a la que pertenece.
  4. Opcionalmente, introduce descripción, clasificación, prioridad, vencimiento, período de planificación y recurrencia.
  5. El sistema valida los datos y la modalidad.
  6. El sistema guarda la tarea asociada al usuario, sin bloques horarios ni programaciones automáticas.
  7. La tarea aparece en las vistas correspondientes según su modalidad.
- **Flujos alternativos:**
  - Título vacío: se rechaza.
  - Modalidad ausente o distinta de diaria o semanal: se rechaza.
  - Tarea diaria sin fecha: se rechaza.
  - Fecha o período inválido: se rechaza.
  - Clasificación ajena: se rechaza.
  - Fallo de persistencia: no se crea la tarea.
- **Resultado esperado:** existe una tarea propia con modalidad diaria o semanal y los datos válidos; la creación no exige hora ni bloque horario.
- **Requisitos:** RF-020, RF-036, RF-037.
- **Decisiones:** P-04, P-06, P-07, P-12.

### UC-007 — Editar tarea

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida y tarea propia existente.
- **Flujo principal:**
  1. El usuario abre el detalle o la edición de una tarea propia.
  2. Modifica los campos permitidos.
  3. El sistema valida los cambios.
  4. El sistema los guarda.
  5. El sistema muestra la tarea actualizada.
- **Flujos alternativos:**
  - Tarea ajena o inexistente: se responde como no encontrada.
  - Datos inválidos: se rechazan sin modificar la tarea.
  - Tarea recurrente: se aplica la política de edición de series (P-12).
- **Resultado esperado:** la tarea propia refleja los cambios válidos.
- **Requisitos:** RF-021.
- **Decisiones:** P-04, P-06, P-07, P-12.

### UC-008 — Completar o reabrir tarea

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida y tarea u ocurrencia propia existente.
- **Flujo principal:**
  1. El usuario marca manualmente la tarea u ocurrencia como completada.
  2. El sistema registra el estado y la fecha de finalización cuando corresponda.
  3. El sistema no modifica el estado de sus programaciones como consecuencia de completar la tarea.
  4. Dashboard y estadísticas reflejan el cambio.
  5. El usuario puede reabrirla.
  6. El sistema devuelve la tarea a un estado no completado.
- **Flujos alternativos:**
  - La tarea ya estaba completada: la operación es idempotente.
  - La ocurrencia pertenece a otro usuario: se rechaza.
  - El estado no permite la transición: se informa.
  - Todas las programaciones están completadas: la tarea permanece sin completar hasta que el usuario la complete manualmente.
- **Resultado esperado:** el estado de finalización es consistente y visible; la tarea solo se completa mediante una acción manual explícita y las completadas siguen siendo consultables.
- **Requisitos:** RF-026.
- **Decisiones:** P-07, P-12.

### UC-009 — Configurar recurrencia

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida y tarea propia existente.
- **Flujo principal:**
  1. El usuario abre la configuración de repetición.
  2. Indica si la tarea es puntual o recurrente.
  3. Define el patrón de repetición.
  4. El sistema valida el patrón.
  5. El sistema guarda la frecuencia y genera o actualiza las ocurrencias según la política aprobada.
- **Flujos alternativos:**
  - Patrón inválido: se rechaza.
  - Cambio sobre una serie existente: se aplica P-12.
  - La tarea tiene período de planificación: este no se modifica.
- **Resultado esperado:** la tarea tiene una frecuencia válida y ocurrencias coherentes.
- **Requisitos:** RF-030, RF-031.
- **Decisiones:** P-06, P-12.

### UC-010 — Asignar período de planificación

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida y tarea propia existente.
- **Flujo principal:**
  1. El usuario indica el inicio y el fin del período en el que planea trabajar en la tarea.
  2. El sistema valida que el rango sea coherente.
  3. El sistema guarda el período.
  4. La tarea aparece en las vistas del período.
- **Flujos alternativos:**
  - Fin anterior al inicio: se rechaza.
  - Fechas inválidas: se rechazan.
  - La tarea es recurrente: el período no se interpreta como frecuencia.
- **Resultado esperado:** la tarea tiene un período de planificación independiente de su vencimiento y recurrencia.
- **Requisitos:** RF-029.
- **Decisiones:** P-06.

### UC-011 — Consultar y filtrar tareas

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida.
- **Flujo principal:**
  1. El usuario abre la lista de tareas.
  2. El sistema muestra solo sus tareas e indica la modalidad de cada una.
  3. El usuario aplica filtros u orden.
  4. El sistema actualiza la lista.
  5. El usuario puede abrir el detalle de una tarea.
  6. El detalle muestra la modalidad, el estado de la tarea y el estado propio de cada programación.
- **Flujos alternativos:**
  - Sin resultados: se muestra un estado vacío.
  - Filtros incompatibles: se muestra una lista vacía sin error.
  - Búsqueda con caracteres especiales: se trata como texto seguro.
  - Tarea ajena o inexistente en el detalle: se responde como no encontrada.
- **Resultado esperado:** el usuario visualiza únicamente sus tareas, distingue su modalidad y comprende el resultado.
- **Requisitos:** RF-023, RF-024, RF-025, RF-033.
- **Decisiones:** P-04, P-06, P-07.

### UC-012 — Crear objetivo anual

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida.
- **Flujo principal:**
  1. El usuario inicia la creación de un objetivo.
  2. Introduce título, año y los atributos aprobados.
  3. El sistema valida los datos.
  4. El sistema guarda el objetivo asociado al usuario.
  5. El objetivo aparece en la vista del año.
- **Flujos alternativos:**
  - Año inválido: se rechaza.
  - Datos incompletos: se rechazan.
  - Fallo de persistencia: no se crea el objetivo.
- **Resultado esperado:** existe un objetivo propio asociado al año.
- **Requisitos:** RF-050.
- **Decisiones:** P-05.

### UC-013 — Actualizar progreso de objetivo

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida y objetivo propio existente.
- **Flujo principal:**
  1. El usuario abre el objetivo.
  2. Registra el avance o consulta el avance calculado según el modelo aprobado.
  3. El sistema valida el valor.
  4. El sistema guarda o recalcula el progreso.
  5. Dashboard y estadísticas reflejan el mismo valor.
- **Flujos alternativos:**
  - Valor fuera de rango: se rechaza.
  - Objetivo ajeno: se rechaza.
  - Modelo calculado: la edición manual se bloquea según P-05.
- **Resultado esperado:** el progreso es consistente en todos los módulos.
- **Requisitos:** RF-055.
- **Decisiones:** P-05.

### UC-014 — Crear o editar bloque horario independiente

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida y panel semanal disponible.
- **Flujo principal:**
  1. El usuario selecciona un día y un rango de tiempo en el panel semanal.
  2. Introduce el título del bloque independiente.
  3. El sistema valida título, fecha, rango y duración.
  4. El sistema guarda el bloque sin tarea vinculada.
  5. El bloque aparece en la vista diaria y en el panel semanal.
  6. El usuario puede editar posteriormente los datos del bloque independiente.
  7. El sistema valida y persiste los cambios.
- **Flujos alternativos:**
  - Título vacío o rango inválido: se rechaza.
  - Duración cero o inferior a la política aplicable: se rechaza o ajusta según P-03.
  - Solapamiento: se aplica la política P-03.
  - Bloque ajeno: se rechaza.
  - Fallo de persistencia: no se crea ni se modifica el bloque.
- **Resultado esperado:** existe un bloque horario propio e independiente, persistido y visible; no se crea ninguna tarea.
- **Requisitos:** RF-070, RF-071, RF-080, RF-081.
- **Decisiones:** P-03, P-06.

### UC-015 — Programar tarea semanal desde la bandeja

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida, panel semanal disponible y tarea semanal propia incompleta en la bandeja.
- **Flujo principal:**
  1. El usuario arrastra una tarea semanal desde la bandeja hacia un día y horario del panel semanal.
  2. El sistema crea una programación representada como bloque horario vinculado a esa tarea, sin duplicar la tarea.
  3. El sistema valida propiedad, fecha, rango y solapamiento.
  4. El sistema persiste la programación.
  5. La tarea original permanece en la bandeja aunque ya tenga programaciones.
  6. El usuario puede repetir el arrastre para crear varias programaciones de la misma tarea en días y horarios distintos.
- **Flujos alternativos:**
  - Tarea diaria: no puede arrastrarse desde la bandeja.
  - Tarea ajena: se rechaza.
  - Rango inválido: se rechaza o ajusta según P-03.
  - Solapamiento: se aplica la política P-03.
  - Fallo de persistencia: no se crea la programación ni se modifica la tarea.
- **Resultado esperado:** existe una programación propia vinculada a la tarea, con su propio estado, sin duplicar la tarea y sin retirarla de la bandeja.
- **Requisitos:** RF-038, RF-073, RF-080, RF-081, RF-082.
- **Decisiones:** P-03, P-06, P-12.

### UC-016 — Mover o redimensionar bloque horario

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida y bloque horario propio existente, vinculado a una tarea o independiente.
- **Flujo principal:**
  1. El usuario arrastra el bloque a otra fecha u hora, o arrastra uno de sus extremos.
  2. El sistema calcula el nuevo rango.
  3. El sistema valida duración, límites, restricciones de tareas diarias y solapamiento según P-03.
  4. El sistema persiste el cambio.
  5. La vista refleja el nuevo rango.
  6. Si el bloque es una programación, moverlo o redimensionarlo no altera las demás programaciones ni el estado de la tarea.
- **Flujos alternativos:**
  - Rango inválido: se rechaza o ajusta según P-03.
  - Intento de mover una tarea diaria a otro día: se rechaza.
  - Solapamiento no permitido: se rechaza con aviso.
  - Bloque ajeno: se rechaza.
  - Fallo de persistencia: la interfaz revierte o informa el fallo.
- **Resultado esperado:** el bloque conserva un rango válido y persistente; las demás programaciones y la tarea asociada permanecen sin cambios.
- **Requisitos:** RF-078, RF-079, RF-080, RF-081, RF-084.
- **Decisiones:** P-03, P-06.

### UC-017 — Consultar dashboard

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida.
- **Flujo principal:**
  1. El usuario abre el dashboard.
  2. El sistema calcula la fecha actual según la zona horaria aplicable.
  3. El sistema reúne tareas diarias, programaciones, vencimientos, objetivos y bloques horarios independientes del usuario.
  4. El sistema muestra el resumen, incluido el resultado del cierre diario registrado cuando exista.
  5. El usuario puede abrir un elemento o iniciar una creación rápida.
- **Flujos alternativos:**
  - Sin datos: se muestran estados vacíos.
  - Sin cierre diario registrado: se indica la ausencia de resultados sin inventar valores.
  - Error parcial: se informa sin mostrar datos de otro usuario.
  - Sesión expirada: se redirige al acceso.
- **Resultado esperado:** el usuario obtiene un resumen coherente de sus datos, con tareas, programaciones, bloques y cierre diario correctamente diferenciados.
- **Requisitos:** RF-090, RF-091, RF-092, RF-093, RF-094, RF-095.
- **Decisiones:** P-03, P-05, P-06, P-07, P-14.

### UC-018 — Consultar estadísticas

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida.
- **Flujo principal:**
  1. El usuario abre estadísticas.
  2. Selecciona un rango de fechas.
  3. El sistema calcula las métricas sobre sus datos, pudiendo usar como base los resultados registrados en el cierre diario.
  4. El sistema muestra resultados y explicaciones.
  5. El usuario puede cambiar el rango.
- **Flujos alternativos:**
  - Rango inválido: se rechaza.
  - Sin datos: se muestra cero o estado vacío.
  - Métrica no aprobada: no se muestra.
  - Fórmula no definida: la métrica no se presenta como definitiva hasta resolver P-14.
- **Resultado esperado:** el usuario visualiza métricas consistentes con sus datos, sin que el documento fije fórmulas pendientes de P-14.
- **Requisitos:** RF-110, RF-111, RF-112, RF-113, RF-114, RF-115.
- **Decisiones:** P-05, P-06, P-07, P-14.

### UC-019 — Configurar preferencias

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida.
- **Flujo principal:**
  1. El usuario abre configuración.
  2. Modifica preferencias aprobadas, incluida la zona horaria, el formato de fecha y las preferencias de visualización del horario.
  3. El sistema valida los valores.
  4. El sistema guarda las preferencias.
  5. Las vistas afectadas reflejan los cambios.
  6. La interfaz se presenta en español conforme a RF-134.
- **Flujos alternativos:**
  - Valor inválido: se rechaza.
  - Preferencia no aprobada: no se muestra.
  - Intento de cambiar el inicio de semana: no existe tal opción; la semana permanece fija de lunes a domingo.
  - Fallo de persistencia: se informa y no se simula el cambio.
- **Resultado esperado:** las preferencias propias quedan guardadas y aplicadas; la semana sigue siendo fija de lunes a domingo y no se ofrece configuración de su inicio.
- **Requisitos:** RF-130, RF-131, RF-132, RF-133, RF-134, RF-135.
- **Decisiones:** P-03, P-06, P-09.

### UC-020 — Archivar tarea u objetivo

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida y entidad propia existente; política de borrado aprobada.
- **Flujo principal:**
  1. El usuario solicita archivar o eliminar una tarea u objetivo.
  2. El sistema muestra el alcance de la acción, incluido el efecto sobre las programaciones asociadas cuando se trate de una tarea.
  3. El usuario confirma.
  4. El sistema aplica la política aprobada.
  5. La entidad deja de aparecer como activa.
- **Flujos alternativos:**
  - La entidad tiene vínculos o programaciones: se aplica la regla aprobada y no se eliminan datos sin política definida.
  - Política de ciclo de vida no aprobada: la operación queda condicionada a P-10.
  - El usuario cancela: no se modifica nada.
  - Entidad ajena: se rechaza.
- **Resultado esperado:** la entidad se retira del flujo activo sin afectar datos ajenos; el destino de sus programaciones queda sujeto a P-10.
- **Requisitos:** RF-022, RF-052.
- **Decisiones:** P-10.

### UC-021 — Eliminar bloque horario o programación

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida y bloque horario propio existente, vinculado a una tarea o independiente.
- **Flujo principal:**
  1. El usuario solicita eliminar un bloque horario o una programación.
  2. El sistema indica si el bloque está vinculado a una tarea.
  3. El sistema pide confirmación.
  4. El usuario confirma.
  5. El sistema elimina el bloque o la programación.
  6. El bloque desaparece de las vistas.
- **Flujos alternativos:**
  - Bloque o programación ajena: se rechaza.
  - La programación está vinculada a una tarea: la tarea permanece y conserva sus demás programaciones.
  - Era el último bloque de una tarea: la tarea permanece en la bandeja si sigue incompleta.
  - El usuario cancela: no se modifica nada.
  - Fallo de persistencia: no se simula la eliminación.
- **Resultado esperado:** el bloque o la programación deja de existir; la tarea asociada y sus demás programaciones permanecen.
- **Requisitos:** RF-072, RF-074, RF-080.
- **Decisiones:** P-10.

### UC-022 — Asociar tarea a objetivo anual

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida, tarea propia y objetivo propio existentes; modelo de asociación aprobado (P-05).
- **Flujo principal:**
  1. El usuario abre una tarea o un objetivo propio.
  2. Selecciona la entidad propia que desea asociar.
  3. El sistema valida la propiedad de ambas entidades y el modelo aprobado.
  4. El sistema guarda el vínculo opcional.
  5. El vínculo se refleja en el detalle de ambas entidades cuando el modelo lo permita.
- **Flujos alternativos:**
  - Tarea u objetivo ajeno: se rechaza.
  - Vínculo duplicado: se trata como ya existente sin duplicar datos.
  - El usuario desea desvincular: ambas entidades permanecen y solo se elimina el vínculo.
  - El modelo no admite asociación: la opción no se muestra.
- **Resultado esperado:** existe un vínculo opcional entre entidades del mismo usuario, o ninguna modificación.
- **Requisitos:** RF-035, RF-057.
- **Decisiones:** P-05.

### UC-023 — Cambiar contraseña

- **Actor principal:** Usuario registrado.
- **Precondiciones:** sesión válida y conocimiento de la contraseña actual.
- **Flujo principal:**
  1. El usuario abre el cambio de contraseña.
  2. Introduce la contraseña actual y la nueva.
  3. El sistema verifica la contraseña actual.
  4. El sistema valida la nueva según la política aprobada.
  5. El sistema guarda la nueva contraseña de forma segura.
  6. El sistema aplica la política de sesiones aprobada (P-01).
- **Flujos alternativos:**
  - Contraseña actual incorrecta: se rechaza el cambio.
  - Contraseña nueva inválida: se rechaza sin modificar la actual.
  - Sesión expirada: se redirige al acceso.
- **Resultado esperado:** la contraseña anterior deja de funcionar y la nueva queda activa.
- **Requisitos:** RF-006.
- **Decisiones:** P-01.

### UC-024 — Consultar panel semanal y bandeja

- **Actores:** Usuario registrado (principal); Sistema (secundario).
- **Precondiciones:** sesión válida y panel semanal disponible.
- **Flujo principal:**
  1. El usuario abre el planificador semanal.
  2. El sistema muestra el panel fijo de lunes a domingo correspondiente a la semana visible.
  3. El sistema ubica los bloques según su fecha y rango horario.
  4. El sistema muestra las tareas diarias únicamente en el día al que pertenecen.
  5. El sistema muestra las tareas semanales únicamente a través de sus programaciones.
  6. El sistema muestra la bandeja con todas las tareas semanales incompletas del usuario, tengan o no programaciones.
  7. El usuario puede navegar a semanas y días anteriores o posteriores y volver a la fecha actual.
  8. El usuario puede abrir la vista diaria complementaria de una fecha concreta.
- **Flujos alternativos:**
  - Semana sin bloques: se muestra un estado vacío comprensible.
  - Bandeja sin tareas semanales incompletas: se muestra un estado vacío comprensible.
  - Tarea semanal con programaciones: permanece en la bandeja.
  - Tareas diarias: no aparecen en la bandeja.
  - Datos de otro usuario: no se muestran.
  - Límites de navegación temporal: se aplican según P-06.
- **Resultado esperado:** el usuario consulta una semana fija de lunes a domingo, distingue tareas diarias, programaciones y bloques independientes, y dispone de una bandeja con sus tareas semanales incompletas.
- **Requisitos:** RF-038, RF-075, RF-076, RF-077, RF-082.
- **Decisiones:** P-03, P-06, P-12.

### UC-025 — Gestionar estado de programación

- **Actores:** Usuario registrado (principal); Sistema (secundario).
- **Precondiciones:** sesión válida y tarea semanal propia con al menos una programación existente.
- **Flujo principal:**
  1. El usuario abre una programación propia.
  2. El usuario marca la programación como completada o pendiente.
  3. El sistema registra el estado propio de esa programación.
  4. El sistema persiste el cambio.
  5. La programación conserva su información y sigue siendo consultable.
  6. El sistema no modifica el estado de las demás programaciones ni el de la tarea asociada.
- **Flujos alternativos:**
  - Programación ajena: se rechaza.
  - La tarea asociada ya estaba completada: el estado de la programación se gestiona de forma independiente.
  - Todas las programaciones están completadas: la tarea no se completa automáticamente.
  - Transición no permitida por el catálogo de estados: se informa según P-07.
  - Fallo de persistencia: no se simula el cambio de estado.
- **Resultado esperado:** la programación refleja su propio estado persistido, sin afectar a las demás programaciones ni completar automáticamente la tarea.
- **Requisitos:** RF-083.
- **Decisiones:** P-07, P-10.

### UC-026 — Realizar cierre diario

- **Actores:** Usuario registrado (principal); Sistema (secundario).
- **Precondiciones:** sesión válida y finalización del día alcanzada según el modelo temporal que se apruebe en P-06.
- **Flujo principal:**
  1. Al finalizar el día, el Sistema presenta automáticamente el modal de cierre diario para la fecha correspondiente.
  2. El modal muestra individualmente las tareas diarias de esa fecha.
  3. El modal muestra individualmente las programaciones de esa fecha.
  4. El usuario revisa cada elemento.
  5. El usuario registra manualmente si cada elemento está completado o pendiente.
  6. El sistema guarda cada resultado de forma persistente.
  7. El sistema calcula el cumplimiento diario a partir de los resultados registrados, sin fijar la fórmula, pendiente de P-14.
  8. Los resultados diarios quedan disponibles como base del progreso semanal y anual, cuyas fórmulas dependen de P-14.
  9. La apertura automática del modal no modifica ningún estado por sí sola.
- **Flujos alternativos:**
  - Día sin tareas ni programaciones: se muestra un estado vacío.
  - El usuario cierra el modal sin registrar resultados: no se modifica ningún estado.
  - Marcar una programación como completada: no completa las demás programaciones ni la tarea asociada.
  - Todas las programaciones completadas: la tarea solo se completa mediante una acción manual y explícita.
  - Fallo de persistencia: se informa y no se simula el registro.
  - Elemento ajeno: no se muestra ni se permite registrar.
- **Resultado esperado:** los resultados del día quedan registrados manualmente y persistidos; el cumplimiento diario se calcula según P-14; la apertura automática y el transcurso del tiempo no completan tareas ni programaciones.
- **Requisitos:** RF-100, RF-101, RF-102, RF-103, RF-104.
- **Decisiones:** P-06, P-07, P-14.

---

## 5. Matriz de trazabilidad

| Caso de uso | Requisitos | Decisiones |
|---|---|---|
| UC-001 | RF-001 | P-01 |
| UC-002 | RF-002, RF-004 | P-01 |
| UC-003 | RF-003, RF-004 | P-01 |
| UC-004 | RF-005 | P-01, P-02 |
| UC-005 | RF-007 | P-01 |
| UC-006 | RF-020, RF-036, RF-037 | P-04, P-06, P-07, P-12 |
| UC-007 | RF-021 | P-04, P-06, P-07, P-12 |
| UC-008 | RF-026 | P-07, P-12 |
| UC-009 | RF-030, RF-031 | P-06, P-12 |
| UC-010 | RF-029 | P-06 |
| UC-011 | RF-023, RF-024, RF-025, RF-033 | P-04, P-06, P-07 |
| UC-012 | RF-050 | P-05 |
| UC-013 | RF-055 | P-05 |
| UC-014 | RF-070, RF-071, RF-080, RF-081 | P-03, P-06 |
| UC-015 | RF-038, RF-073, RF-080, RF-081, RF-082 | P-03, P-06, P-12 |
| UC-016 | RF-078, RF-079, RF-080, RF-081, RF-084 | P-03, P-06 |
| UC-017 | RF-090, RF-091, RF-092, RF-093, RF-094, RF-095 | P-03, P-05, P-06, P-07, P-14 |
| UC-018 | RF-110, RF-111, RF-112, RF-113, RF-114, RF-115 | P-05, P-06, P-07, P-14 |
| UC-019 | RF-130, RF-131, RF-132, RF-133, RF-134, RF-135 | P-03, P-06, P-09 |
| UC-020 | RF-022, RF-052 | P-10 |
| UC-021 | RF-072, RF-074, RF-080 | P-10 |
| UC-022 | RF-035, RF-057 | P-05 |
| UC-023 | RF-006 | P-01 |
| UC-024 | RF-038, RF-075, RF-076, RF-077, RF-082 | P-03, P-06, P-12 |
| UC-025 | RF-083 | P-07, P-10 |
| UC-026 | RF-100, RF-101, RF-102, RF-103, RF-104 | P-06, P-07, P-14 |
