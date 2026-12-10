# Hoja de ruta

## 1. Principios

- El desarrollo avanza por fases pequeñas y verificables.
- Ninguna fase comienza sin la aprobación de la anterior.
- El diseño técnico y la arquitectura se aprueban antes de escribir código de aplicación.
- Las decisiones pendientes deben resolverse antes de la fase que las requiera.
- No se agregan funcionalidades fuera del alcance aprobado.
- No hay fechas rígidas: cada fase se cierra cuando cumple su criterio de terminado.

## 2. Visión general

| Fase | Nombre | Estado |
|---|---|---|
| 0 | Análisis y documentación | Parcialmente aprobada |
| 1 | Diseño técnico y arquitectura | No iniciada |
| 2 | Configuración del proyecto | No iniciada |
| 3 | Base de datos y autenticación | No iniciada |
| 4 | Gestión de tareas | No iniciada |
| 5 | Objetivos anuales | No iniciada |
| 6 | Planificador semanal y cierre diario | No iniciada |
| 7 | Dashboard y estadísticas | No iniciada |
| 8 | Configuración, accesibilidad y endurecimiento | No iniciada |
| 9 | Cierre del MVP | No iniciada |

## 3. Cambio respecto a la planificación inicial

La planificación inicial proponía comenzar por la configuración del entorno y continuar con base de datos y autenticación. La secuencia se ajusta para incorporar una fase explícita de **diseño técnico y arquitectura** antes de cualquier implementación.

| Planificación inicial | Planificación revisada |
|---|---|
| Fase 0: documentación | Fase 0: documentación |
| Fase 1: configuración | Fase 1: diseño técnico y arquitectura |
| Fase 2: base de datos y autenticación | Fase 2: configuración |
| Fase 3: tareas | Fase 3: base de datos y autenticación |
| Fase 4: objetivos | Fase 4: tareas |
| Fase 5: horario | Fase 5: objetivos |
| Fase 6: dashboard y estadísticas | Fase 6: planificador semanal y cierre diario |
| Fase 7: configuración y endurecimiento | Fase 7: dashboard y estadísticas |
| Fase 8: cierre del MVP | Fase 8: configuración y endurecimiento |
| — | Fase 9: cierre del MVP |

**Motivo:** evitar que la implementación empiece antes de definir las fronteras de los módulos, el modelo conceptual de datos, el modelo de fechas, el mecanismo de autenticación, la recuperación de contraseña y las dependencias aprobadas. El cambio no amplía el alcance funcional; solo ordena el trabajo y añade una puerta de revisión técnica.

---

## 4. Fase 0 — Análisis y documentación

**Objetivo:** dejar definidos la visión, el alcance, los requisitos, las reglas, los módulos, la hoja de ruta y las decisiones del proyecto.

**Entregables:**

- `01-vision-del-producto.md`
- `02-alcance-del-proyecto.md`
- `03-requisitos-funcionales.md`
- `04-requisitos-no-funcionales.md`
- `05-casos-de-uso.md`
- `06-reglas-de-negocio.md`
- `07-modulos-del-sistema.md`
- `08-hoja-de-ruta.md`
- `09-decisiones-arquitectonicas.md`

**Terminado cuando:**

- los documentos 01 a 09 están revisados y aprobados; los documentos 01 a 07 ya están aprobados y 08 y 09 siguen pendientes;
- las contradicciones detectadas están resueltas o registradas;
- las decisiones pendientes tienen fase de resolución;
- las decisiones P-15 (disponibilidad y recuperación) y P-16 (matriz de navegadores) quedan registradas y con su fase de resolución asignada, sin fijar su contenido;
- no se ha implementado código de aplicación.

**Estado actual:** documentos 01 a 07 aprobados; `08-hoja-de-ruta.md` y `09-decisiones-arquitectonicas.md` pendientes de aprobación.

---

## 5. Fase 1 — Diseño técnico y arquitectura

**Objetivo:** definir la arquitectura, los contratos entre módulos y las decisiones técnicas necesarias antes de escribir código de aplicación.

**Entregables:**

- diseño de la arquitectura por capas y de las fronteras entre módulos;
- contratos e interfaces conceptuales entre módulos, sin implementar endpoints;
- modelo conceptual de datos y relaciones, sin crear tablas;
- diseño del mecanismo de autenticación y sesión, según P-01;
- diseño del flujo de recuperación de contraseña, según P-02;
- modelo de fechas y zonas horarias, según P-06;
- definición de estados, prioridades y clasificación, según P-07 y P-04;
- modelo de objetivos y progreso, según P-05;
- política de borrado y archivado, según P-10;
- reglas de interacción del horario, según P-03;
- política de recurrencias y edición de series, según P-12;
- frontera entre dashboard y estadísticas, según P-14;
- convenciones de validación, errores y seguridad;
- estrategia de pruebas;
- lista cerrada de dependencias, según P-08;
- objetivos de rendimiento y capacidad, según P-13;
- enfoque de accesibilidad, según P-09;
- revisión y aprobación del diseño.

**Terminado cuando:**

- el diseño técnico está documentado y revisado;
- las fronteras de los módulos y sus contratos están aprobados;
- P-01, P-06 y P-08 están resueltas;
- P-02 está identificada y su resolución está programada antes de la Fase 3;
- las demás decisiones tienen fase asignada;
- no se ha escrito código de aplicación.

**Dependencias:** aprobación de la Fase 0; P-01, P-06 y P-08; P-02 para completar el diseño del flujo de recuperación.

**Documentación:** diseño técnico, arquitectura y contratos entre módulos.

---

## 6. Fase 2 — Configuración del proyecto

**Objetivo:** disponer de un entorno local reproducible con frontend, backend y PostgreSQL, de acuerdo con el diseño aprobado.

**Entregables:**

- estructura inicial del proyecto;
- configuración de React + TypeScript;
- configuración de Node.js + Express + TypeScript;
- configuración de PostgreSQL local mediante el mecanismo que se apruebe;
- manejo de variables de entorno y secretos;
- scripts de desarrollo y compilación;
- mecanismo mínimo de verificación de salud;
- documentación de ejecución.

**Terminado cuando:**

- el frontend y el backend arrancan en local;
- la conexión a PostgreSQL funciona;
- existe una verificación de salud operativa;
- no hay secretos en el repositorio;
- los comandos están documentados.

**Dependencias:** Fase 1; P-08.

**Documentación:** instrucciones de instalación, ejecución y configuración.

---

## 7. Fase 3 — Base de datos y autenticación

**Objetivo:** establecer el modelo inicial de datos, las migraciones y el acceso de usuarios.

**Entregables:**

- esquema inicial de usuarios, sesiones o mecanismo aprobado, tareas con modalidad diaria o semanal, objetivos, programaciones, bloques horarios independientes, resultados del cierre diario y preferencias;
- sistema de migraciones reproducible;
- registro, inicio y cierre de sesión;
- protección de rutas y operaciones;
- perfil y cambio de contraseña;
- recuperación de contraseña con el canal y mecanismo aprobados (P-02);
- pruebas de aislamiento iniciales.

**Terminado cuando:**

- las migraciones se aplican desde cero en una base limpia;
- un usuario puede autenticarse y cerrar sesión;
- un usuario puede completar el flujo de recuperación de contraseña;
- ninguna operación privada funciona sin sesión;
- dos usuarios no pueden acceder a datos del otro;
- las contraseñas están protegidas según P-01.

**Dependencias:** Fase 2; P-01, P-02, P-06.

**Documentación:** modelo de datos, migraciones y política de autenticación.

---

## 8. Fase 4 — Gestión de tareas

**Objetivo:** implementar el núcleo de tareas con sus conceptos temporales separados.

**Entregables:**

- creación, edición, consulta, archivado o eliminación;
- modalidad diaria o semanal y fecha obligatoria de la tarea diaria;
- estado de finalización manual;
- prioridad;
- fecha de vencimiento;
- período de planificación;
- frecuencia de repetición y ocurrencias;
- clasificación;
- búsqueda, filtros y orden;
- notas;
- pruebas de reglas de negocio y aislamiento.

**Terminado cuando:**

- un usuario gestiona únicamente sus tareas;
- período, recurrencia, vencimiento, ocurrencia y estado se comportan de forma independiente;
- las reglas de P-04, P-06, P-07, P-10 y P-12 están implementadas y probadas;
- las tareas vencidas se identifican correctamente.

**Dependencias:** Fase 3; P-04, P-06, P-07, P-10, P-12.

**Documentación:** reglas de tareas, recurrencia y fechas.

---

## 9. Fase 5 — Objetivos anuales

**Objetivo:** permitir registrar objetivos anuales y consultar su avance.

**Entregables:**

- creación, edición, consulta y retiro de objetivos;
- asociación al año;
- modelo de progreso aprobado;
- estado del objetivo;
- asociación de tareas según P-05;
- pruebas de coherencia con dashboard y estadísticas.

**Terminado cuando:**

- el usuario gestiona solo sus objetivos;
- el progreso es consistente en todos los módulos;
- las tareas vinculadas no se eliminan al retirar un objetivo;
- P-05 y P-10 están implementadas.

**Dependencias:** Fase 4; P-05, P-10.

**Documentación:** modelo de objetivos y progreso.

---

## 10. Fase 6 — Planificador semanal y cierre diario

**Objetivo:** implementar el planificador semanal con programaciones y bloques independientes, y el cierre diario con registro manual de resultados.

**Entregables:**

- planificador semanal fijo de lunes a domingo, con navegación entre semanas y días y vuelta a la fecha actual;
- bandeja con todas las tareas semanales incompletas, con o sin programaciones;
- creación de programaciones vinculadas a tareas semanales al arrastrarlas a un día y horario;
- creación de bloques horarios independientes, sin vínculo con tareas;
- múltiples programaciones por tarea sin duplicarla;
- vista diaria complementaria con los bloques y las tareas diarias de la fecha;
- movimiento, redimensionamiento y eliminación de programaciones y bloques independientes, con persistencia;
- estado independiente de cada programación, sin afectar al estado de la tarea ni al de las demás programaciones;
- restricciones de tareas diarias: fecha obligatoria, sin traslado a otro día y sin repetición automática;
- cierre diario: apertura automática del modal al finalizar el día, revisión individual de las tareas diarias y las programaciones de la fecha, y registro manual de resultados con persistencia;
- validación de solapamientos según P-03;
- adaptación responsive.

**Terminado cuando:**

- una tarea semanal puede tener varias programaciones sin duplicarse y permanece en la bandeja mientras esté incompleta;
- los bloques independientes no se vinculan a ninguna tarea;
- mover y redimensionar persiste correctamente;
- completar una programación no completa la tarea ni las demás programaciones;
- el cierre diario registra resultados manualmente y la sola apertura del modal no modifica estados;
- la política de solapamiento aprobada se aplica;
- el horario y el cierre son operables en escritorio y móvil.

**Dependencias:** Fase 5; P-03, P-06, P-07, P-10, P-12, P-14.

**Documentación:** reglas del planificador semanal, programaciones, bloques independientes y cierre diario.

---

## 11. Fase 7 — Dashboard y estadísticas

**Objetivo:** ofrecer visibilidad operativa e histórica sobre los datos del usuario.

**Entregables:**

- resumen de tareas del día, incluidas las tareas diarias;
- próximos vencimientos;
- tareas vencidas;
- objetivos activos y progreso;
- programaciones y bloques horarios del día;
- resumen del cierre diario registrado;
- accesos rápidos;
- métricas y filtros aprobados, incluido el cumplimiento diario, semanal y anual a partir de los resultados del cierre diario;
- pruebas de consistencia.

**Terminado cuando:**

- el dashboard muestra solo datos del usuario;
- las métricas coinciden con los datos de origen;
- la frontera entre dashboard y estadísticas está aprobada e implementada (P-14);
- los estados vacíos son comprensibles.

**Dependencias:** Fases 4, 5 y 6; P-05, P-06, P-07, P-14.

**Documentación:** definición de métricas y períodos.

---

## 12. Fase 8 — Configuración, accesibilidad y endurecimiento

**Objetivo:** completar preferencias y asegurar calidad transversal.

**Entregables:**

- perfil y preferencias;
- zona horaria y formato de fecha según P-06;
- idioma español en toda la interfaz;
- preferencias de horario, con la semana fija de lunes a domingo y sin inicio de semana configurable;
- auditoría de accesibilidad según P-09;
- revisión de rendimiento según P-13;
- verificación en la matriz de navegadores que se apruebe (P-16);
- revisión de seguridad y aislamiento;
- corrección de incidencias.

**Terminado cuando:**

- las preferencias persisten y se aplican;
- los flujos principales son operables con teclado;
- se cumple el estándar de accesibilidad aprobado;
- se cumplen los umbrales de rendimiento aprobados;
- no hay hallazgos críticos de seguridad o aislamiento.

**Dependencias:** Fases 3 a 7; P-06, P-09, P-13, P-16.

**Documentación:** informe de accesibilidad, rendimiento y seguridad.

---

## 13. Fase 9 — Cierre del MVP

**Objetivo:** verificar el alcance completo y dejar el MVP listo para revisión final.

**Entregables:**

- recorrido completo de los flujos del MVP;
- pruebas de regresión;
- verificación de criterios de aceptación;
- documentación actualizada;
- lista de limitaciones y deuda técnica;
- registro de decisiones pendientes no bloqueantes;
- acta de cierre del MVP.

**Terminado cuando:**

- todos los criterios del MVP están demostrados;
- se cumplen los criterios de disponibilidad y recuperación aprobados (P-15);
- no quedan decisiones bloqueantes sin resolver;
- la documentación refleja el estado real;
- el usuario aprueba el cierre.

**Dependencias:** Fase 8; P-15.

**Documentación:** informe final del MVP.

---

## 14. Definición de terminado general

Una fase se considera terminada solo si:

1. sus entregables existen y funcionan;
2. las decisiones necesarias están aprobadas;
3. las pruebas correspondientes pasan;
4. no hay datos de otros usuarios accesibles;
5. la documentación está actualizada;
6. el usuario revisa y aprueba el cierre.

## 15. Fuera de la hoja de ruta

No forman parte de estas fases:

- notificaciones y recordatorios;
- integraciones con calendarios;
- aplicación móvil nativa;
- colaboración;
- exportación o importación;
- analítica avanzada;
- despliegue en producción;
- roles administrativos.

Cualquier incorporación requiere una nueva evaluación de alcance y aprobación explícita.
