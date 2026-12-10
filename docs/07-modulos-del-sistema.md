# Módulos del sistema

## 1. Arquitectura general

El sistema es un **monolito modular organizado por capas**. Cada módulo agrupa una responsabilidad funcional y se comunica con los demás mediante interfaces de aplicación claras.

### 1.1 Capas conceptuales

| Capa | Responsabilidad | No debe contener |
|---|---|---|
| Presentación | Interfaz web responsive, navegación, formularios y feedback al usuario. | Reglas de negocio ni acceso directo a datos. |
| Interfaz/API | Exposición de operaciones, autenticación de peticiones y traducción HTTP. | Lógica de negocio ni SQL. |
| Aplicación/dominio | Reglas de negocio, validaciones de dominio, coordinación de operaciones y transacciones. | Detalles de HTTP ni decisiones de presentación. |
| Persistencia | Acceso a PostgreSQL, consultas y mapeo de datos. | Reglas de negocio ni respuestas HTTP. |

La nomenclatura exacta de carpetas y archivos se definirá en la fase de configuración, sin alterar esta separación.

### 1.2 Reglas de dependencia

1. La presentación depende de la API, no al revés.
2. La API depende de la capa de aplicación, no al revés.
3. La aplicación depende de interfaces de persistencia, no de detalles de la base de datos.
4. La persistencia no conoce HTTP ni componentes de interfaz.
5. Un módulo no accede directamente a las estructuras internas de otro; usa sus servicios o interfaces públicas.
6. Dashboard y Estadísticas son consumidores de solo lectura de otros módulos.
7. Ningún módulo puede omitir la verificación de propiedad del usuario.

## 2. Mapa de módulos

| ID | Módulo | Tipo | Persistencia propia |
|---|---|---|---|
| MOD-01 | Autenticación y usuarios | Funcional | Sí |
| MOD-02 | Gestión de tareas | Funcional | Sí |
| MOD-03 | Objetivos anuales | Funcional | Sí |
| MOD-04 | Planificador semanal | Funcional | Sí |
| MOD-05 | Dashboard | Consumidor | No |
| MOD-06 | Estadísticas | Consumidor | No |
| MOD-07 | Configuración | Funcional | Sí |
| MOD-08 | Cierre diario | Funcional | Sí |

## 3. MOD-01 — Autenticación y usuarios

### Responsabilidad

Gestionar la identidad, el acceso y la sesión de los usuarios, además de los datos básicos del perfil.

### Funcionalidades

- registro de cuentas;
- inicio y cierre de sesión;
- protección de rutas y operaciones;
- consulta y edición del perfil;
- cambio de contraseña;
- recuperación de contraseña, con canal y detalles técnicos según P-02;
- aplicación de la política de sesión aprobada.

### Requisitos

RF-001 a RF-007.

### Relaciones

- Todos los módulos dependen de la identidad del usuario autenticado.
- Configuración consume el perfil, pero no gestiona credenciales.
- Ningún módulo acepta un identificador de usuario proporcionado por el cliente como sustituto de la sesión.

### Límites

- No implementa roles administrativos (P-11).
- No envía notificaciones.
- No define por sí mismo el mecanismo de sesión (P-01).

## 4. MOD-02 — Gestión de tareas

### Responsabilidad

Administrar las tareas del usuario, su modalidad y sus conceptos temporales asociados, incluido el estado de finalización de cada tarea.

### Funcionalidades

- creación, edición, consulta, archivado o eliminación;
- modalidad diaria o semanal;
- fecha obligatoria de la tarea diaria;
- estado de finalización manual de la tarea;
- prioridad;
- fecha de vencimiento;
- período de planificación;
- frecuencia de repetición y ocurrencias;
- clasificación;
- notas, búsqueda, filtros y orden;
- vínculo opcional con objetivos.

### Requisitos

RF-020 a RF-038.

### Relaciones

- **MOD-01:** obtiene el usuario propietario.
- **MOD-03:** permite vincular tareas a objetivos del mismo usuario.
- **MOD-04:** provee las tareas semanales a partir de las cuales se crean programaciones.
- **MOD-05 y MOD-06:** proveen datos de lectura para dashboard y estadísticas.
- **MOD-08:** provee las tareas diarias y el estado de las tareas; el cierre diario registra resultados a través de las interfaces públicas de este módulo.

### Límites

- No crea bloques horarios ni programaciones.
- No calcula el estado de las programaciones; ese estado pertenece a MOD-04.
- No completa tareas automáticamente ni por el paso del tiempo; la finalización es manual y explícita.
- No calcula progreso de objetivos por sí mismo; expone los datos que el modelo aprobado requiera.
- No define la taxonomía de clasificación (P-04).
- No define el catálogo de estados ni prioridades (P-07).
- No fija la relación entre modalidad, recurrencia y ocurrencias (P-12).

## 5. MOD-03 — Objetivos anuales

### Responsabilidad

Gestionar los objetivos personales anuales y su avance.

### Funcionalidades

- creación, edición y consulta;
- asociación a un año;
- progreso;
- estado;
- asociación opcional de tareas.

### Requisitos

RF-050 a RF-057.

### Relaciones

- **MOD-01:** propietario del objetivo.
- **MOD-02:** tareas vinculadas.
- **MOD-05 y MOD-06:** resumen y avance de objetivos.
- **MOD-07:** preferencias de visualización, si afectan al año o a las fechas.

### Límites

- No redefine la propiedad de las tareas.
- No elimina tareas al eliminar un objetivo.
- No decide el modelo de progreso (P-05).

## 6. MOD-04 — Planificador semanal

### Responsabilidad

Gestionar las programaciones de tareas semanales, los bloques horarios independientes y la bandeja semanal dentro de un panel fijo de lunes a domingo.

### Funcionalidades

- panel semanal fijo de lunes a domingo, con navegación entre semanas y días y vuelta a la fecha actual;
- bandeja de todas las tareas semanales incompletas, con o sin programaciones;
- creación de programaciones al arrastrar una tarea semanal a un día y horario;
- creación de bloques horarios independientes;
- múltiples programaciones por tarea sin duplicarla;
- edición, movimiento, redimensionamiento y eliminación de programaciones y bloques independientes;
- vista diaria complementaria con los bloques y las tareas diarias de la fecha;
- estado propio de cada programación, independiente del estado de la tarea y del de las demás programaciones;
- persistencia de cambios;
- detección de solapamientos según la política aprobada.

### Requisitos

RF-070 a RF-084.

### Relaciones

- **MOD-01:** propietario de las programaciones y bloques.
- **MOD-02:** provee las tareas semanales que pueden programarse.
- **MOD-05:** provee programaciones y bloques del día.
- **MOD-06:** provee datos de programaciones para métricas, si se aprueban.
- **MOD-07:** preferencias de visualización y zona horaria.
- **MOD-08:** provee las programaciones y el estado de las programaciones de la fecha; el cierre diario registra resultados a través de las interfaces públicas de este módulo.

### Límites

- No crea tareas ni modifica sus atributos.
- No completa la tarea asociada ni por completar todas sus programaciones.
- No contiene tareas diarias como bloques de horario.
- No define la política de solapamiento, duración mínima ni precisión (P-03).
- No define el tratamiento de programaciones al eliminar o archivar tareas (P-10).
- No define los límites temporales de la semana frente a zonas horarias (P-06).
- No integra calendarios externos.

## 7. MOD-05 — Dashboard

### Responsabilidad

Ofrecer una vista resumida y accionable del estado actual del usuario.

### Funcionalidades

- tareas del día, incluidas las tareas diarias;
- próximos vencimientos;
- tareas vencidas;
- objetivos activos y progreso;
- programaciones y bloques horarios del día;
- resumen del cierre diario registrado;
- accesos rápidos.

### Requisitos

RF-090 a RF-095.

### Relaciones

- Consume datos de **MOD-02**, **MOD-03**, **MOD-04** y **MOD-08**.
- Usa **MOD-01** para identificar al usuario.
- Respeta preferencias de **MOD-07**.

### Límites

- No posee datos propios.
- No modifica datos de otros módulos directamente.
- No registra ni altera resultados del cierre diario; solo los muestra.
- No define métricas históricas; esas pertenecen a MOD-06.
- La frontera exacta con Estadísticas está pendiente (P-14).

## 8. MOD-06 — Estadísticas

### Responsabilidad

Presentar métricas históricas y agregadas sobre tareas, programaciones y objetivos del usuario.

### Funcionalidades

- tareas completadas por período;
- tasa de finalización;
- cumplimiento diario, semanal y anual a partir de los resultados del cierre diario;
- distribución por estado;
- distribución por prioridad;
- avance de objetivos;
- filtro por rango de fechas.

### Requisitos

RF-110 a RF-115.

### Relaciones

- Consume datos de **MOD-02**, **MOD-03**, **MOD-04** y **MOD-08**.
- Usa **MOD-01** para el aislamiento por usuario.
- Respeta el modelo temporal aprobado.

### Límites

- No posee datos propios.
- No recalcula reglas de negocio de otros módulos con criterios distintos.
- No registra ni altera resultados del cierre diario.
- No define las fórmulas de cumplimiento y progreso ni los períodos sin aprobación (P-14).

## 9. MOD-07 — Configuración

### Responsabilidad

Gestionar preferencias personales del usuario y su aplicación en la interfaz.

### Funcionalidades

- preferencias de perfil;
- zona horaria;
- formato de fecha;
- idioma de interfaz;
- preferencias de visualización del horario.

La semana permanece fija de lunes a domingo. No existe una preferencia para cambiar el día de inicio de semana.

### Requisitos

RF-130 a RF-135.

### Relaciones

- **MOD-01:** identidad y perfil.
- **MOD-02, MOD-04, MOD-05 y MOD-06:** aplicación de preferencias de fecha y visualización.
- No modifica datos de negocio, solo preferencias.

### Límites

- No cambia la propiedad de los datos.
- No permite configurar el inicio de semana; la semana es siempre de lunes a domingo.
- No almacena un día de inicio de semana configurable.
- No implementa temas avanzados ni multilingüe sin aprobación.
- El modelo de fecha y zona horaria está pendiente (P-06).

## 10. MOD-08 — Cierre diario

### Responsabilidad

Coordinar la revisión diaria de tareas diarias y programaciones, registrar manualmente los resultados y dejar constancia del cierre para el cumplimiento y el progreso, sin completar estados automáticamente.

### Funcionalidades

- apertura automática del modal de cierre al finalizar el día;
- presentación individual de las tareas diarias y las programaciones de la fecha;
- registro manual de cada elemento como completado o pendiente;
- persistencia de los resultados del cierre;
- cálculo del cumplimiento diario como base del progreso semanal y anual;
- ausencia de cambios de estado por la sola apertura del modal.

### Requisitos

RF-100 a RF-104.

### Relaciones

- Consume **MOD-02** para las tareas diarias y el estado de las tareas.
- Consume **MOD-04** para las programaciones y el estado de las programaciones de la fecha.
- Actualiza estados mediante las interfaces públicas de **MOD-02** y **MOD-04**.
- Provee el resumen del cierre a **MOD-05** y los resultados a **MOD-06**.
- Respeta preferencias de **MOD-07**.

### Límites

- No accede directamente a la persistencia de otros módulos.
- No completa tareas ni programaciones automáticamente, ni por el paso del tiempo ni por la apertura del modal.
- No completa la tarea asociada al completar sus programaciones.
- No define el catálogo de estados (P-07).
- No define las fórmulas de cumplimiento y progreso (P-14).
- No define la hora exacta de fin del día (P-06).
- No elimina ni archiva entidades.

## 11. Matriz de relaciones

| Origen | Destino | Tipo de relación |
|---|---|---|
| MOD-01 | Todos | Identidad y autorización. |
| MOD-02 | MOD-03 | Vínculo opcional tarea–objetivo. |
| MOD-02 | MOD-04 | Tareas semanales para programaciones. |
| MOD-02 | MOD-05 | Datos de lectura. |
| MOD-02 | MOD-06 | Datos de lectura y agregación. |
| MOD-02 | MOD-08 | Tareas diarias y estado de tareas. |
| MOD-03 | MOD-05 | Datos de lectura. |
| MOD-03 | MOD-06 | Datos de lectura y agregación. |
| MOD-04 | MOD-05 | Programaciones y bloques del día. |
| MOD-04 | MOD-06 | Datos de programaciones. |
| MOD-04 | MOD-08 | Programaciones y estado de programaciones. |
| MOD-08 | MOD-02 y MOD-04 | Registro de resultados mediante interfaces públicas. |
| MOD-08 | MOD-05 | Resumen del cierre diario. |
| MOD-08 | MOD-06 | Resultados para cumplimiento y progreso. |
| MOD-07 | Todos | Preferencias de presentación. |
| MOD-05 | — | Consumidor sin persistencia. |
| MOD-06 | — | Consumidor sin persistencia. |

## 12. Preocupaciones transversales

No constituyen módulos funcionales independientes, pero deben aplicarse en todos:

| Preocupación | Responsabilidad |
|---|---|
| Seguridad | Autenticación, autorización, hash de contraseñas, protección de sesiones y entradas. |
| Validación | Validación de datos en servidor y mensajes comprensibles. |
| Persistencia | Consultas parametrizadas, transacciones e integridad referencial. |
| Aislamiento | Filtrado por propietario en toda operación. |
| Manejo de errores | Respuestas consistentes sin filtrar información sensible. |
| Observabilidad | Logs útiles sin datos sensibles. |
| Accesibilidad | Estándar pendiente (P-09), aplicado a toda la interfaz. |
| Responsive | Adaptación a móvil, tableta y escritorio. |

## 13. Reglas de comunicación entre módulos

1. Un módulo solo expone lo necesario para su uso por otros.
2. Los consumidores no acceden a la persistencia de otro módulo.
3. Las operaciones que afectan a varios módulos se coordinan en la capa de aplicación.
4. Los vínculos entre entidades se validan contra el propietario en el momento de crearse y de consultarse.
5. Dashboard y Estadísticas no escriben en otros módulos.
6. El cierre diario coordina la actualización de estados mediante las interfaces públicas de tareas y planificador; no accede directamente a la persistencia de otros módulos.
7. El cierre diario registra resultados manualmente y no completa tareas ni programaciones por el paso del tiempo ni por la apertura del modal.
8. Un cambio de preferencia no altera datos históricos.
9. Ningún módulo puede asumir que el cliente envió un usuario válido; la identidad proviene de la sesión.
