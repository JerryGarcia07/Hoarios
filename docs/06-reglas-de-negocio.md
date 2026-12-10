# Reglas de negocio

## 1. Propósito

Las reglas de negocio definen cómo se comporta el sistema con independencia de la interfaz, la API o la base de datos. Toda implementación deberá respetarlas.

Cada regla incluye un identificador `RN-xxx`. Cuando una regla depende de una decisión no aprobada, se indica con `P-xx` y no debe implementarse hasta su resolución.

## 2. Conceptos fundamentales

### 2.1 Definiciones

| Concepto | Definición | Qué no es |
|---|---|---|
| **Tarea** | Unidad de trabajo registrada por el usuario. Tiene una modalidad diaria o semanal y puede ser puntual o recurrente. | No es una ocurrencia concreta, una programación ni un bloque horario independiente. |
| **Modalidad** | Carácter diario o semanal de una tarea. Determina cómo se presenta y organiza en el planificador. | No es la frecuencia de repetición. |
| **Ocurrencia** | Instancia concreta de una tarea recurrente para una fecha o momento determinado. Tiene identidad y estado propios. | No es la serie completa ni el patrón de repetición. |
| **Período de planificación** | Rango con inicio y fin en el que el usuario decide trabajar en una tarea. | No implica que la tarea se repita ni cuándo vence. |
| **Frecuencia de repetición** | Patrón que determina cómo se generan ocurrencias de una tarea. | No define el período de planificación ni el vencimiento. |
| **Fecha de vencimiento** | Fecha o momento límite asociado a una tarea u ocurrencia. | No indica cuándo se planea trabajar ni cómo se repite. |
| **Estado de finalización** | Situación de una tarea, ocurrencia o programación respecto de su conclusión. | No se deduce automáticamente del vencimiento, del período planificado ni del paso del tiempo. |
| **Tarea diaria** | Tarea asociada a una fecha específica y obligatoria. | No puede moverse a otro día ni aparece en la bandeja semanal. |
| **Tarea semanal** | Tarea que puede organizarse en cualquiera de los siete días de la semana mediante programaciones. | No se duplica al programarse ni desaparece de la bandeja por tener programaciones. |
| **Programación** | Bloque horario vinculado a una tarea, que representa tiempo reservado para trabajarla. | No es una tarea ni un bloque independiente. |
| **Bloque horario independiente** | Bloque creado directamente en el horario, sin tarea asociada. | No requiere vínculo con una tarea ni crea una tarea. |
| **Bandeja semanal** | Relación de todas las tareas semanales incompletas del usuario. | No contiene tareas diarias ni tareas completadas. |
| **Cierre diario** | Revisión manual de las tareas diarias y programaciones de una fecha, con registro de resultados. | No completa estados por sí mismo ni aplica fórmulas pendientes de aprobación. |

### 2.2 Separación obligatoria

Estos cinco conceptos son independientes y no deben confundirse:

1. **Período de planificación:** cuándo se quiere trabajar.
2. **Frecuencia de repetición:** cómo se repite.
3. **Fecha de vencimiento:** cuándo debe estar terminado.
4. **Ocurrencia:** instancia concreta de una tarea recurrente.
5. **Estado de finalización:** si está terminado o no.

| Pregunta | Concepto que responde |
|---|---|
| ¿Cuándo pienso trabajar en esto? | Período de planificación. |
| ¿Cada cuánto se repite? | Frecuencia de repetición. |
| ¿Cuándo debe estar listo? | Fecha de vencimiento. |
| ¿Qué instancia concreta estoy viendo? | Ocurrencia. |
| ¿Ya lo terminé? | Estado de finalización. |

La modalidad diaria o semanal tampoco equivale a la frecuencia de repetición. Una tarea semanal no se repite automáticamente por ser semanal.

### 2.3 Ejemplo integrador

Una tarea llamada «Enviar informe semanal» puede tener:

- **Período de planificación:** del miércoles 9 al martes 15 de diciembre de 2026.
- **Frecuencia de repetición:** semanal, todos los miércoles.
- **Fecha de vencimiento:** viernes 11 de diciembre de 2026.
- **Ocurrencia:** miércoles 9 de diciembre de 2026.
- **Estado de finalización:** pendiente o completada para esa ocurrencia.

Comprobación del calendario: en 2026, el 9 de diciembre es miércoles, el 11 es viernes y el 15 es martes. El ejemplo mantiene el período del 9 al 15 y corrige los días de la semana.

Ningún cambio en uno de estos elementos debe modificar automáticamente los otros, salvo una regla aprobada que lo indique.

## 3. Clasificación de tareas

### RN-001 — Propiedad de la tarea

Toda tarea pertenece a un único usuario. Ninguna tarea puede existir sin propietario.

### RN-002 — Esquema de clasificación

El esquema de clasificación de tareas está pendiente (P-04). No se implementará una taxonomía definitiva hasta su aprobación.

### RN-003 — Alcance de la clasificación

Cualquier clasificación aprobada solo podrá asignarse a tareas del mismo usuario. No se permiten clasificaciones compartidas ni ajenas.

### RN-004 — Independencia de la clasificación

Asignar o cambiar la clasificación de una tarea no modifica su modalidad, período de planificación, frecuencia, vencimiento, ocurrencia ni estado de finalización.

### RN-005 — Clasificación y filtros

La clasificación aprobada podrá utilizarse para filtrar y ordenar tareas, siempre dentro de los datos del usuario.

## 4. Modalidades de tarea

### RN-006 — Modalidad obligatoria

Toda tarea debe tener una modalidad: diaria o semanal. No se admiten otras modalidades en el MVP. La modalidad se define al crear la tarea y se conserva al editar otros atributos. La relación entre modalidad, recurrencia y ocurrencias está pendiente (P-12).

### RN-007 — Tarea diaria

Una tarea diaria pertenece a una fecha concreta y obligatoria. Solo aparece en el panel de esa fecha, no puede trasladarse a otro día y no genera apariciones automáticas en otras fechas. Cada tarea diaria es independiente de las tareas de otros días. Los límites del día dependen de P-06.

### RN-008 — Tarea semanal

Una tarea semanal puede organizarse en cualquiera de los siete días de la semana mediante una o varias programaciones. Puede tener varias programaciones sin duplicarse y permanece en la bandeja mientras esté incompleta. Su comportamiento fuera de la semana visible y su relación con las recurrencias dependen de P-12.

### RN-009 — Modalidad y frecuencia no son equivalentes

La modalidad diaria o semanal determina cómo se presenta y organiza la tarea. La frecuencia de repetición determina si genera ocurrencias adicionales. Una tarea semanal no implica repetición automática. La relación exacta entre modalidad, recurrencia y ocurrencias está pendiente (P-12).

## 5. Recurrencias

### RN-010 — Recurrencia opcional

Una tarea puede ser puntual o recurrente. La ausencia de frecuencia significa que no genera ocurrencias adicionales.

### RN-011 — Independencia entre frecuencia y planificación

La frecuencia de repetición no define ni modifica el período de planificación. Una tarea puede repetirse semanalmente y planificarse solo en una semana concreta.

### RN-012 — Independencia entre frecuencia y vencimiento

La frecuencia de repetición no define automáticamente la fecha de vencimiento. Si el sistema deriva un vencimiento por ocurrencia, deberá hacerlo mediante una regla explícita y aprobada.

### RN-013 — Identidad de la ocurrencia

Cada ocurrencia debe ser distinguible de las demás. Completar, editar o consultar una ocurrencia no debe afectar a otras sin una regla explícita.

### RN-014 — Independencia de estados

El estado de finalización se registra por tarea y, cuando exista recurrencia, por ocurrencia según P-12. Cada programación tiene su propio estado, independiente del estado de la tarea y del de las demás programaciones. Completar una programación no completa las demás ni la tarea asociada. Completar todas las programaciones tampoco completa automáticamente la tarea. La tarea solo se completa mediante una acción manual y explícita del usuario.

### RN-015 — Edición y eliminación de series

El alcance de una edición o eliminación sobre una tarea recurrente —solo esta ocurrencia, esta y las futuras, o toda la serie— está pendiente (P-12).

### RN-016 — Excepciones de recurrencia

La posibilidad de omitir, mover o modificar ocurrencias individuales sin alterar el patrón está pendiente (P-12).

### RN-017 — Festivos, zonas horarias y cambios de hora

El tratamiento de festivos, cambios de zona horaria y cambios de hora está pendiente (P-06, P-12). No se asumirá un comportamiento implícito.

### RN-018 — Patrón válido

Una frecuencia de repetición solo puede guardarse si su patrón es válido y comprensible para el sistema. Un patrón inválido no genera ocurrencias.

## 6. Fechas y vencimientos

### RN-020 — Vencimiento independiente

La fecha de vencimiento, cuando exista, es independiente del período de planificación y de la frecuencia de repetición. Su obligatoriedad exacta se definirá con P-06.

### RN-021 — Rango de planificación válido

Un período de planificación debe tener inicio y fin válidos, con el fin igual o posterior al inicio.

### RN-022 — Vencimiento fuera del período

Una tarea puede vencer antes, durante o después de su período de planificación. El sistema no impone una relación automática entre ambos conceptos salvo regla aprobada.

### RN-023 — Tarea vencida

Una tarea u ocurrencia se considera vencida cuando su fecha de vencimiento ya pasó y no está completada. El límite exacto —fecha, hora o zona horaria— se define en P-06.

### RN-024 — Zona horaria

La interpretación de fechas y horas depende del modelo que se apruebe en P-06. Hasta entonces, no se asumirá que todas las fechas son locales ni que todas son UTC.

### RN-025 — Formato de presentación

El formato de fecha elegido por el usuario afecta solo a la visualización. No altera el valor almacenado ni las comparaciones del sistema.

### RN-026 — Consistencia temporal

Las mismas fechas, zonas horarias y límites diarios y semanales deben interpretarse de forma consistente en tareas, programaciones, bloques independientes, cierre diario, dashboard y estadísticas.

## 7. Estados y prioridades

### RN-030 — Catálogo de estados

El catálogo exacto de estados de tareas, ocurrencias, programaciones y objetivos está pendiente (P-07). No se implementarán estados adicionales sin aprobación.

### RN-031 — Finalización independiente del vencimiento

Completar una tarea no modifica su fecha de vencimiento, su período de planificación ni el estado de sus programaciones. Completar una programación no modifica el estado de la tarea. Una tarea completada después de vencer conserva el hecho histórico de haber vencido.

### RN-032 — Cancelación y archivo

Cancelar o archivar no es equivalente a completar. La política exacta de borrado, cancelación y archivado está pendiente (P-10).

### RN-033 — Prioridad

Los niveles y etiquetas de prioridad están pendientes (P-07). Solo se aceptarán valores del catálogo aprobado.

### RN-034 — Reapertura

Una tarea, ocurrencia o programación completada puede reabrirse si el catálogo de estados lo permite. La reapertura no debe borrar el historial de finalización sin una regla aprobada.

### RN-035 — Coherencia de estados

Un estado no puede ser simultáneamente inicial y final. Las transiciones permitidas para tareas, ocurrencias, programaciones y objetivos se documentarán al aprobar P-07.

## 8. Objetivos anuales

### RN-040 — Año del objetivo

Todo objetivo anual debe estar asociado a un año válido. El año determina su agrupación principal, no necesariamente su fecha de finalización.

### RN-041 — Cardinalidad por año

La cantidad de objetivos permitidos por usuario y por año está pendiente (P-05).

### RN-042 — Modelo de progreso

El progreso de un objetivo puede ser manual o calculado a partir de tareas, según la decisión P-05. No se mezclarán ambos modelos sin aprobación.

### RN-043 — Estado del objetivo

El catálogo de estados de objetivos está pendiente (P-05, P-07). Un objetivo finalizado no debe seguir contabilizándose como activo.

### RN-044 — Vínculo con tareas

Solo se pueden asociar tareas y objetivos del mismo usuario. El vínculo es opcional y no transfiere propiedad.

### RN-045 — Eliminación de objetivos

Eliminar o archivar un objetivo no elimina automáticamente sus tareas vinculadas. La política exacta depende de P-10.

### RN-046 — Coherencia del progreso

El progreso mostrado en objetivos, dashboard y estadísticas debe provenir del mismo cálculo o del mismo valor aprobado. Los resultados del cierre diario son la base del progreso semanal y anual. Las fórmulas exactas dependen de P-14 y no se fijan en esta regla.

## 9. Bloques horarios y programaciones

### RN-050 — Tipos de bloque horario

Todo bloque horario es de uno de estos dos tipos:

- **Programación:** bloque vinculado a una tarea semanal.
- **Bloque independiente:** bloque sin tarea asociada.

No existe un tercer tipo ni un bloque genérico que pueda vincularse o no a una tarea.

### RN-051 — Creación de programaciones

Al arrastrar una tarea semanal desde la bandeja hacia un día y horario del panel semanal, el sistema crea una programación vinculada a esa tarea. La tarea no se duplica. Una misma tarea puede tener varias programaciones en días y horarios distintos. La creación de una programación no modifica el vencimiento ni el período de planificación de la tarea.

### RN-052 — Rango válido

Todo bloque horario debe tener fecha, inicio y fin válidos, con una duración mayor que cero. La duración mínima y la duración por defecto están pendientes (P-03).

### RN-053 — Solapamiento

La política de solapamiento entre bloques horarios del mismo usuario está pendiente (P-03). Podrá permitir, advertir o bloquear; no se implementará una política definitiva antes de su aprobación. La validación se aplicará tanto a programaciones como a bloques independientes.

### RN-054 — Movimiento y redimensionamiento

Mover o redimensionar una programación o un bloque independiente debe producir un rango válido y persistente. La duración mínima y la precisión temporal están pendientes (P-03). Mover o redimensionar una programación no altera las demás programaciones ni el estado de la tarea.

### RN-055 — Persistencia

Todo cambio confirmado sobre programaciones o bloques independientes debe persistir. La interfaz no debe mostrar como guardado un cambio que falló.

### RN-056 — Eliminación de bloques horarios

Eliminar una programación no elimina la tarea asociada ni sus demás programaciones. La tarea permanece en la bandeja si sigue incompleta. Eliminar un bloque independiente no afecta a ninguna tarea ni a otras programaciones o bloques independientes. La eliminación de cualquiera de estos bloques debe persistir.

### RN-057 — Propiedad del bloque horario

Toda programación y todo bloque independiente pertenecen a un único usuario. Una programación solo puede vincularse a una tarea del mismo usuario. Un bloque independiente no puede vincularse a ninguna tarea, ni propia ni de otro usuario, ni mostrarse en horarios ajenos.

### RN-058 — Bloque horario y tarea no son equivalentes

Una programación no es una duplicación de la tarea: representa tiempo reservado para trabajarla. Un bloque independiente no crea una tarea. Crear o editar un bloque no modifica los atributos de la tarea, salvo el vínculo propio de la programación. La creación automática de una programación al arrastrar una tarea semanal no crea ni duplica la tarea.

### RN-059 — Eliminación o archivo de una tarea con programaciones

Si se elimina o archiva una tarea con programaciones, el tratamiento exacto de esas programaciones depende de P-10. La regla no fija si se eliminan, desvinculan o conservan.

## 10. Propiedad de los datos

### RN-060 — Propiedad exclusiva

Toda tarea, objetivo, programación, bloque independiente, preferencia y dato de perfil pertenece a un único usuario.

### RN-061 — Aislamiento

Ningún usuario puede leer, crear, modificar ni eliminar datos de otro usuario.

### RN-062 — Identificadores no otorgan acceso

Conocer el identificador de un recurso ajeno no permite acceder a él. La autorización se verifica siempre contra el propietario autenticado.

### RN-063 — Agregados

Las estadísticas, conteos y resúmenes se calculan exclusivamente sobre datos del usuario autenticado.

### RN-064 — Vínculos entre entidades

Todo vínculo entre tarea y objetivo, o entre tarea y programación, debe pertenecer al mismo usuario. Un vínculo cruzado se rechaza. Los bloques independientes no pueden tener vínculo con ninguna tarea.

### RN-065 — Sin compartición

No existen cuentas compartidas, equipos ni visibilidad entre usuarios en el alcance aprobado.

## 11. Bandeja y planificador semanal

### RN-066 — Semana fija de lunes a domingo

El panel semanal muestra siempre los siete días de lunes a domingo. No existe una preferencia para cambiar el día de inicio de semana. Los límites semanales frente a zonas horarias dependen de P-06.

### RN-067 — Contenido de la bandeja semanal

La bandeja contiene todas las tareas semanales incompletas del usuario, tengan o no programaciones. No contiene tareas diarias ni tareas de otros usuarios.

### RN-068 — Permanencia en la bandeja

Arrastrar una tarea semanal al horario no la elimina de la bandeja. La tarea sigue en la bandeja mientras esté incompleta. Al completarse, deja de aparecer en la bandeja, pero permanece consultable en el módulo de tareas.

### RN-069 — Navegación y vista diaria

El usuario puede navegar a semanas y días anteriores o posteriores y volver a la fecha actual. La vista diaria complementaria muestra los bloques y las tareas diarias de la fecha seleccionada. Las tareas semanales aparecen únicamente mediante sus programaciones. Los límites de navegación temporal dependen de P-06.

## 12. Autenticación y recuperación de contraseñas

### RN-070 — Identificador único

Cada cuenta debe tener un identificador de acceso único. El tipo exacto de identificador está pendiente (P-01).

### RN-071 — Política de contraseñas

La longitud, complejidad y demás requisitos de contraseña están pendientes (P-01). Las contraseñas nunca se almacenan en texto plano.

### RN-072 — Sesión

La duración, expiración y mecanismo de sesión están pendientes (P-01). Una sesión inválida o expirada no permite operaciones privadas.

### RN-073 — Recuperación

El mecanismo de recuperación debe ser temporal, de un solo uso y no debe revelar si una cuenta existe. El canal y la caducidad están pendientes (P-02).

### RN-074 — Cierre de sesión

El cierre de sesión invalida la sesión utilizada. Repetir la operación no debe producir un estado inconsistente.

### RN-075 — Intentos fallidos

La política de bloqueo o limitación tras intentos fallidos está pendiente (P-01). No se implementará un bloqueo permanente sin mecanismo de recuperación aprobado.

### RN-076 — No enumeración de cuentas

Los mensajes de registro, acceso y recuperación no deben revelar si un identificador está registrado, salvo que una decisión aprobada indique lo contrario por motivos de usabilidad.

### RN-077 — Cambio de contraseña

Un usuario autenticado solo puede cambiar su contraseña conociendo la actual. La nueva contraseña debe cumplir la política aprobada.

## 13. Cierre diario

### RN-078 — Apertura automática del cierre diario

Al finalizar el día, el sistema presenta automáticamente el modal de cierre diario para la fecha correspondiente. La hora exacta que determina el fin del día depende de P-06. La apertura automática no modifica ningún estado por sí sola.

### RN-079 — Registro manual de resultados

El modal muestra individualmente las tareas diarias y las programaciones de esa fecha. El usuario registra manualmente si cada elemento está completado o pendiente. Los resultados se guardan de forma persistente. Marcar una programación como completada no completa las demás ni la tarea asociada. La tarea solo se completa mediante una acción manual y explícita.

### RN-080 — Cumplimiento diario y progreso

El cumplimiento diario se calcula a partir de los resultados registrados en el cierre diario. Los resultados diarios son la base del progreso semanal y anual. Las fórmulas exactas de cumplimiento y progreso dependen de P-14 y no se fijan en esta regla.

### RN-081 — Prohibición de completado automático por tiempo

El simple transcurso del tiempo nunca completa tareas ni programaciones. Las programaciones solo cambian de estado mediante una acción manual del usuario. Las tareas solo pasan a completadas mediante una acción manual y explícita. La presentación automática del modal de cierre diario no implica modificar estados.

## 14. Resumen de reglas por decisión pendiente

| Decisión | Reglas afectadas |
|---|---|
| P-01 | RN-070, RN-071, RN-072, RN-075, RN-076, RN-077 |
| P-02 | RN-073 |
| P-03 | RN-052, RN-053, RN-054 |
| P-04 | RN-002, RN-003, RN-005 |
| P-05 | RN-041, RN-042, RN-043, RN-046 |
| P-06 | RN-007, RN-008, RN-017, RN-020, RN-023, RN-024, RN-026, RN-069, RN-078 |
| P-07 | RN-014, RN-030, RN-033, RN-034, RN-035, RN-043, RN-079 |
| P-10 | RN-032, RN-045, RN-056, RN-059 |
| P-12 | RN-006, RN-008, RN-009, RN-014, RN-015, RN-016, RN-017 |
| P-14 | RN-046, RN-080 |

P-08, P-09, P-11, P-13, P-15 y P-16 no requieren reglas de negocio específicas en este documento.
