# Alcance del proyecto

## 1. Convenciones

- **MVP:** conjunto mínimo de funcionalidades que debe existir para considerar el producto utilizable y aprobable.
- **Incluido:** forma parte del alcance aprobado y del MVP, salvo dependencia pendiente.
- **Excluido:** no se implementará sin una aprobación explícita posterior.
- **Futuro:** idea prevista para versiones posteriores, no aprobada ni comprometida.
- **Pendiente:** decisión necesaria antes de implementar; se identifica con `P-xx`.

## 2. Alcance incluido

### 2.1 Autenticación y usuarios

- Registro de usuarios.
- Inicio y cierre de sesión.
- Protección de rutas y operaciones privadas.
- Consulta y edición del perfil propio.
- Cambio de contraseña.
- Recuperación de contraseña; proveedor y detalles técnicos pendientes (P-02).

### 2.2 Gestión de tareas

- Creación, edición, consulta y eliminación o archivado de tareas propias.
- **Modalidades de tarea definidas:** diaria y semanal. No se definen otras modalidades ni frecuencias.
- **Tarea diaria:**
  - pertenece a una fecha específica;
  - solo aparece en el panel del día al que pertenece;
  - no se puede mover a otro día;
  - no se repite automáticamente en otras fechas;
  - cada tarea diaria es independiente de las tareas de otros días.
- **Tarea semanal:**
  - puede organizarse en cualquiera de los siete días de la semana;
  - aparece en la bandeja de tareas incompletas, incluso si ya tiene programaciones;
  - se puede arrastrar al horario semanal;
  - puede tener varias programaciones sin duplicar la tarea;
  - sus programaciones se pueden mover entre días y horarios.
- Estado de finalización de la tarea, independiente del estado de sus programaciones.
- Prioridad, con niveles pendientes de definición (P-07).
- Fecha de vencimiento, con modelo de fechas pendiente (P-06).
- Período de planificación independiente de la recurrencia.
- Frecuencia de repetición y ocurrencias. La relación entre la recurrencia y las modalidades diaria/semanal, así como el comportamiento de una tarea semanal fuera de la semana visible, quedan pendientes (P-12).
- Clasificación de tareas, con esquema pendiente (P-04).
- Filtros, orden y búsqueda.
- Notas o descripción.
- Vinculación opcional con objetivos anuales, condicionada al modelo aprobado (P-05).
- Las tareas completadas conservan su información y siguen siendo consultables; no se eliminan automáticamente.

### 2.3 Objetivos anuales

- Creación, edición y consulta de objetivos propios.
- Asociación a un año.
- Seguimiento de progreso, con mecanismo pendiente (P-05).
- Estado del objetivo, con catálogo pendiente (P-07).
- Asociación de tareas, condicionada a la decisión P-05.
- Eliminación o archivado, condicionado a la política P-10.

### 2.4 Planificador semanal

- Panel principal de planificación semanal con los siete días: lunes, martes, miércoles, jueves, viernes, sábado y domingo.
- La semana es fija de lunes a domingo y no se puede cambiar su inicio.
- Navegación entre semanas.
- Vista diaria complementaria.
- Bandeja con todas las tareas semanales incompletas, tengan o no programaciones.
- Arrastrar una tarea semanal desde la bandeja hacia un día y horario del panel semanal.
- Arrastrar una tarea al horario no la elimina de la bandeja.
- Representación de las programaciones mediante bloques visuales.
- Creación de varias programaciones de una misma tarea sin duplicar la tarea.
- Movimiento de bloques entre días y horas.
- Redimensionamiento de bloques para ajustar su duración.
- Persistencia de las programaciones y de los cambios realizados.
- Las tareas diarias se muestran únicamente en el panel del día correspondiente y no se pueden mover a otro día.
- La programación de una tarea es independiente de su fecha de vencimiento y de su período de planificación.

#### 2.4.1 Concepto único de bloque horario

Se utiliza un único concepto funcional: **bloque horario**. Un bloque horario puede ser:

| Tipo | Definición | Origen |
|---|---|---|
| **Vinculado a una tarea** | Representa tiempo reservado para trabajar en una tarea. Una tarea puede tener varios bloques. | Se crea arrastrando una tarea al horario. |
| **Independiente** | Representa una actividad del horario que no necesita estar vinculada a una tarea. Ejemplos: almorzar, descansar o realizar una actividad personal. | Se crea directamente en el horario. |

Ambos tipos de bloques pueden moverse, redimensionarse y persistirse.

#### 2.4.2 Separación de conceptos

| Concepto | Definición |
|---|---|
| **Tarea diaria** | Tarea asociada a una fecha específica. Solo se muestra en el panel de ese día y no se mueve a otro día. |
| **Tarea semanal** | Tarea que puede organizarse en cualquiera de los siete días de la semana y puede tener varias programaciones. |
| **Programación** | Bloque horario vinculado a una tarea. Representa tiempo reservado para trabajar en ella. |
| **Bloque horario independiente** | Bloque creado directamente en el horario, sin necesidad de tarea. |
| **Fecha de vencimiento** | Fecha o momento límite de una tarea. No define por sí misma una programación. |
| **Período de planificación** | Rango en el que el usuario decide trabajar en una tarea. No es lo mismo que un bloque horario. |

#### 2.4.3 Estados y finalización

- El estado de la tarea es independiente del estado de cada programación.
- Cada programación tiene su propio estado.
- Completar una programación no completa las demás.
- Completar todas las programaciones no completa automáticamente la tarea.
- La tarea solo se completa cuando el usuario realiza esa acción manualmente.
- Las tareas completadas conservan su información y siguen siendo consultables.
- Las tareas completadas no se eliminan automáticamente.

#### 2.4.4 Aspectos pendientes del planificador

No se asumen reglas definitivas sobre:

- solapamiento entre bloques (P-03);
- duración mínima y duración por defecto (P-03);
- precisión del movimiento y redimensionamiento (P-03);
- límites del día y bloques que cruzan medianoche (P-03);
- comportamiento táctil (P-03);
- zona horaria y límites semanales (P-06);
- ciclo de vida de las programaciones al completar, archivar o eliminar una tarea (P-10);
- relación entre recurrencias, ocurrencias y programaciones (P-12).

### 2.5 Cierre diario

- El sistema presenta automáticamente el modal de cierre diario al finalizar el día.
- La hora exacta que determina el fin del día depende de la zona horaria y los límites diarios, pendientes en P-06.
- La presentación automática del modal no modifica estados, no completa tareas ni programaciones y no obliga a realizar la revisión en ese mismo momento.
- El modal muestra individualmente las tareas diarias y las programaciones correspondientes a esa fecha.
- El usuario revisa cada elemento y registra manualmente si está completado o pendiente.
- Registrar una programación como completada no completa la tarea asociada.
- Completar todas las programaciones de una tarea tampoco completa automáticamente la tarea; la tarea solo se completa mediante una acción manual y explícita del usuario.
- El sistema calcula el cumplimiento diario a partir de los resultados registrados. La fórmula exacta queda pendiente (P-14).
- Los resultados diarios se utilizan para calcular el progreso semanal y anual. Las fórmulas exactas quedan pendientes (P-14).
- El paso del tiempo nunca completa automáticamente tareas ni programaciones.
- El catálogo de estados utilizados en el cierre depende de P-07.
- Los recordatorios y las notificaciones siguen fuera del alcance.

### 2.6 Dashboard

- Resumen de tareas del día, incluidas tareas diarias y programaciones.
- Próximos vencimientos.
- Tareas vencidas.
- Progreso de objetivos activos.
- Bloques horarios del día.
- Accesos rápidos a creación de tareas y bloques.
- Resumen del cumplimiento diario cuando exista un cierre registrado.

### 2.7 Estadísticas

- Tareas completadas por período.
- Tasa de finalización.
- Distribución por estado.
- Distribución por prioridad, condicionada a P-07.
- Avance de objetivos, condicionado a P-05.
- Cumplimiento diario, semanal y anual a partir de los resultados del cierre diario, con fórmulas pendientes (P-14).
- Filtro por rango de fechas.

La frontera exacta entre dashboard y estadísticas queda pendiente (P-14).

### 2.8 Configuración

- Perfil del usuario.
- Cambio de contraseña.
- Zona horaria, condicionada a P-06.
- Formato de fecha, condicionado a P-06.
- Idioma de interfaz: español inicial.
- Preferencias de visualización del horario, condicionadas a P-03 y sin posibilidad de cambiar el inicio de semana.
- La semana permanece fija de lunes a domingo.

## 3. Alcance excluido

No se implementará sin aprobación explícita:

- notificaciones, recordatorios o alertas push;
- envío de correos salvo el canal que se apruebe para recuperación de contraseña;
- aplicación móvil nativa;
- versión de escritorio instalable;
- cuentas compartidas, equipos o colaboración;
- roles administrativos o panel de administración;
- integración con Google Calendar, Outlook u otros calendarios;
- importación o exportación de tareas, objetivos o horarios;
- sincronización entre dispositivos en tiempo real;
- chat, comentarios o mensajería;
- plantillas de tareas u objetivos;
- automatizaciones, reglas inteligentes o recomendaciones con IA;
- seguimiento de hábitos;
- facturación, planes de pago o suscripciones;
- analítica avanzada, informes exportables o predicciones;
- despliegue en producción;
- modalidades de tarea o frecuencias distintas de las definidas para el MVP;
- completado automático de tareas o programaciones por el transcurso del tiempo.

## 4. Alcance inicial del MVP

| Módulo | Capacidad mínima | Condición |
|---|---|---|
| Autenticación | Registro, inicio y cierre de sesión, perfil, cambio y recuperación de contraseña. | Mecanismo de autenticación (P-01) y canal de recuperación (P-02) pendientes. |
| Tareas | CRUD, modalidades diaria y semanal, estado, prioridad, vencimiento, período de planificación, recurrencia, clasificación, filtros y búsqueda. | Catálogos y modelo temporal pendientes (P-04, P-06, P-07, P-12). |
| Objetivos | CRUD, año, progreso y asociación de tareas. | Modelo pendiente (P-05). |
| Planificador semanal | Panel fijo de lunes a domingo, navegación entre semanas, vista diaria complementaria, bandeja de tareas semanales incompletas, bloques vinculados e independientes, múltiples programaciones por tarea, movimiento, redimensionamiento y persistencia. | Interacción, solapamiento y duración (P-03); fechas y zona horaria (P-06); ciclo de vida (P-10); recurrencias (P-12). |
| Cierre diario | Modal de revisión, registro de tareas y programaciones completadas o pendientes, cumplimiento diario y base para progreso semanal y anual. | Estados (P-07) y fórmulas de cumplimiento (P-14). |
| Dashboard | Resumen diario, vencimientos, vencidas, objetivos, bloques y cumplimiento registrado. | Frontera con estadísticas pendiente (P-14). |
| Estadísticas | Completadas, tasa de finalización, distribuciones, avance de objetivos y cumplimiento diario/semanal/anual. | Métricas y fórmulas pendientes (P-14). |
| Configuración | Perfil, contraseña, zona horaria, formato de fecha, idioma y preferencias de horario; semana fija de lunes a domingo. | Modelo de fechas pendiente (P-06) y preferencias de horario (P-03). |

La recuperación de contraseña forma parte del alcance del MVP. El proveedor y los detalles técnicos del canal se resolverán en P-02 antes de su implementación; la decisión pendiente no elimina la funcionalidad del alcance.

## 5. Criterio de MVP terminado

El MVP estará terminado cuando un usuario pueda, en un entorno funcional y sin acceso a datos de otras personas:

1. registrarse, iniciar sesión, recuperar su contraseña y cerrar sesión;
2. crear tareas diarias y semanales, distinguiendo sus modalidades;
3. organizar tareas semanales en el panel fijo de lunes a domingo, con navegación entre semanas y vista diaria complementaria;
4. arrastrar tareas semanales desde la bandeja al horario sin que desaparezcan de la bandeja y crear varias programaciones para una misma tarea;
5. crear bloques horarios vinculados a tareas y bloques independientes, moverlos entre días y horas, redimensionarlos y persistir los cambios;
6. respetar que las tareas diarias solo aparecen en su día y no se mueven a otro;
7. marcar el estado de una tarea y el de cada programación de forma independiente, sin que completar una programación complete automáticamente las demás ni la tarea;
8. realizar el cierre diario mediante el modal, registrar tareas y programaciones completadas o pendientes y obtener el cumplimiento diario;
9. consultar el progreso semanal y anual calculado a partir de los resultados diarios, cuando las fórmulas estén aprobadas;
10. registrar objetivos anuales y consultar su avance;
11. consultar dashboard y estadísticas básicas;
12. configurar sus preferencias sin cambiar la semana fija de lunes a domingo;
13. operar la interfaz en español en un navegador de escritorio y en un dispositivo móvil;
14. superar las pruebas de aislamiento entre usuarios.

Los criterios cuantitativos de rendimiento, accesibilidad y cobertura de pruebas se incorporarán cuando se aprueben P-09 y P-13.

## 6. Funcionalidades previstas para futuras versiones

Las siguientes ideas se registran como **no aprobadas**. No constituyen compromiso de entrega:

- recordatorios y notificaciones;
- integración con calendarios externos;
- aplicación móvil;
- exportación de información;
- plantillas y automatizaciones;
- colaboración o cuentas compartidas;
- soporte multilingüe;
- métricas avanzadas y objetivos con hitos;
- sincronización en tiempo real;
- modalidades de tarea o frecuencias adicionales.

Cualquier incorporación requerirá análisis de alcance, revisión de requisitos y aprobación explícita.

## 7. Supuestos y límites

- La aplicación es exclusivamente web y responsive.
- Cada usuario es propietario exclusivo de sus datos.
- No existe compartición de tareas, objetivos ni horarios.
- El idioma inicial de la interfaz es español.
- La arquitectura es un monolito modular por capas.
- El sistema no emitirá notificaciones.
- La semana del planificador es fija de lunes a domingo.
- Las únicas modalidades de tarea definidas son diaria y semanal; otras modalidades o frecuencias requieren aprobación.
- El estado de la tarea y el estado de cada programación son independientes.
- El cierre diario es un proceso de revisión manual; el tiempo no completa tareas ni programaciones automáticamente.
- Las tareas completadas conservan su información y siguen siendo consultables.
- Los bloques horarios vinculados e independientes se persisten.
- Las decisiones pendientes deben resolverse antes de la fase que las requiera.

## 8. Control de cambios

Toda funcionalidad nueva o modificación del alcance deberá:

1. registrarse en este documento;
2. reflejarse en los requisitos funcionales correspondientes;
3. evaluar su impacto en reglas de negocio, módulos y hoja de ruta;
4. recibir aprobación explícita antes de su implementación.
