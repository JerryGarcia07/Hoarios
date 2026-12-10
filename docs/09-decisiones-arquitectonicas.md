# Decisiones arquitectónicas

## 1. Cómo leer este documento

- **Aprobada:** decisión respaldada explícitamente por el usuario o por el stack definido.
- **Pendiente:** decisión no tomada. Se documentan alternativas e impactos, sin elegir por cuenta propia.
- **Parcial:** una parte está aprobada y otra sigue pendiente.

Cada decisión pendiente tiene un identificador `P-xx` usado en el resto de la documentación.

## 2. Decisiones aprobadas

### A-01 — Stack tecnológico

- **Contexto:** el proyecto requiere frontend, backend y base de datos relacional.
- **Decisión:** React + TypeScript, Node.js + Express + TypeScript y PostgreSQL.
- **Consecuencias:** el código de aplicación se implementará con estas tecnologías. Las herramientas complementarias del entorno están aprobadas parcialmente en A-13; el resto sigue condicionado a P-08 y a las decisiones indicadas.
- **Alternativas descartadas:** no se registran; el stack fue definido en el encargo.

### A-02 — Monolito modular

- **Contexto:** se busca una aplicación mantenible sin la complejidad operativa de microservicios.
- **Decisión:** monolito modular con módulos funcionales delimitados.
- **Consecuencias:** un solo despliegue lógico; los módulos se comunican mediante interfaces internas; no se accede directamente a la persistencia de otro módulo.
- **Alternativas descartadas:** microservicios, no justificados para el alcance del MVP.

### A-03 — Arquitectura por capas

- **Contexto:** se requiere separar presentación, API, dominio y persistencia.
- **Decisión:** organización por capas con dependencias unidireccionales.
- **Consecuencias:** la lógica de negocio no reside en controladores ni componentes; la persistencia no conoce HTTP; la nomenclatura exacta se definirá en la fase de configuración.
- **Alternativas descartadas:** organización por características sin capas, descartada por el encargo.

### A-04 — Aislamiento de datos por usuario

- **Contexto:** cada usuario tendrá datos privados.
- **Decisión:** toda entidad de negocio pertenece a un usuario y toda operación se filtra por el propietario autenticado.
- **Consecuencias:** no hay compartición; los identificadores ajenos no otorgan acceso; las pruebas de aislamiento son obligatorias.
- **Alternativas descartadas:** cuentas compartidas y visibilidad entre usuarios, fuera del alcance.

### A-05 — Aplicación exclusivamente web responsive

- **Contexto:** el producto debe funcionar en navegador y adaptarse a distintos tamaños.
- **Decisión:** no habrá aplicación móvil nativa ni versión de escritorio instalable en el alcance aprobado.
- **Consecuencias:** el esfuerzo se concentra en web responsive; las vistas deben ser operables en móvil, tableta y escritorio.
- **Alternativas descartadas:** app móvil nativa y escritorio, fuera del alcance.

### A-06 — Idioma inicial español

- **Contexto:** el usuario definió el idioma inicial de la interfaz.
- **Decisión:** la interfaz y los mensajes del MVP se redactan en español.
- **Consecuencias:** no se promete soporte multilingüe; la arquitectura de internacionalización futura no está aprobada.
- **Alternativas descartadas:** interfaz en inglés, no aprobada.

### A-07 — Separación de conceptos temporales

- **Contexto:** el encargo exige distinguir planificación de repetición.
- **Decisión:** se separan explícitamente período de planificación, frecuencia de repetición, fecha de vencimiento, ocurrencia y estado de finalización.
- **Consecuencias:** ningún cambio en un concepto altera automáticamente otro sin regla aprobada; los requisitos y reglas los tratan por separado.
- **Alternativas descartadas:** un único campo de fecha que mezcle planificación y vencimiento; descartado por ambigüedad.

### A-08 — Alcance funcional del planificador semanal y del cierre diario

- **Contexto:** el modelo funcional del planificador y del cierre diario fue revisado y aprobado en los documentos 02, 03, 05, 06 y 07.
- **Decisión:**
  - el planificador semanal muestra siempre una semana fija de lunes a domingo, con navegación entre semanas y días;
  - las tareas tienen modalidad diaria o semanal; las tareas diarias pertenecen a una fecha y no se trasladan;
  - la bandeja semanal contiene todas las tareas semanales incompletas, con o sin programaciones;
  - las programaciones son bloques horarios vinculados a tareas semanales, y pueden existir varias por tarea;
  - los bloques horarios independientes no se vinculan a ninguna tarea;
  - se ofrece vista diaria complementaria con bloques y tareas diarias;
  - se admite movimiento, redimensionamiento y persistencia de programaciones y bloques independientes;
  - el estado de cada programación es independiente del estado de la tarea y del de las demás programaciones;
  - el cierre diario abre un modal automático al finalizar el día y registra manualmente los resultados de tareas diarias y programaciones.
- **Consecuencias:** las programaciones y los bloques independientes no son tareas; completar programaciones no completa la tarea; la apertura del cierre diario no modifica estados; la semana no es configurable. Los detalles técnicos de interacción, solapamiento y precisión quedan en P-03; los de fechas y zonas en P-06; los catálogos de estados en P-07.
- **Alternativas descartadas:** el modelo anterior de actividades con vínculo opcional con tareas; la semana con inicio configurable; el completado automático por el paso del tiempo o por completar programaciones.

### A-09 — Sin notificaciones en el alcance aprobado

- **Contexto:** se definió excluir funcionalidades adicionales.
- **Decisión:** no se implementan notificaciones ni recordatorios.
- **Consecuencias:** el correo solo podría usarse si se aprueba como canal de recuperación de contraseña (P-02), no como sistema de notificaciones.
- **Alternativas descartadas:** recordatorios por correo o push, fuera del alcance.

### A-10 — Documentación en español y numerada

- **Contexto:** se busca coherencia con la convención documental existente.
- **Decisión:** documentación en español, con archivos numerados del `01` al `09`.
- **Consecuencias:** los nombres aprobados son los nueve archivos de `docs/`.
- **Alternativas descartadas:** nombres en inglés, propuestos inicialmente y descartados por el usuario.

### A-11 — Ubicación del proyecto

- **Contexto:** el espacio de trabajo contiene otros proyectos.
- **Decisión:** crear `personal-productivity-manager/` en la raíz y no modificar los demás proyectos.
- **Consecuencias:** la documentación vive en `personal-productivity-manager/docs/`.
- **Alternativas descartadas:** reutilizar un proyecto existente, descartado.

### A-12 — Desarrollo por fases con aprobación

- **Contexto:** el proyecto se desarrollará por etapas.
- **Decisión:** ninguna fase comienza sin revisión y aprobación de la anterior; no se implementa fuera del alcance aprobado.
- **Consecuencias:** las decisiones pendientes bloquean las fases que las necesitan.
- **Alternativas descartadas:** desarrollo continuo sin puertas de aprobación, descartado por el usuario.

### A-13 — Herramientas del entorno de desarrollo

- **Contexto:** P-08 exige una lista cerrada de dependencias antes de instalar cualquiera. Se propuso un núcleo mínimo y estable, aprobado el 10 de diciembre de 2026.
- **Decisión aprobada (núcleo de P-08):**
  - Node.js LTS y npm con workspaces como gestor de paquetes y organización de dependencias.
  - TypeScript en modo estricto.
  - Vite, `@vitejs/plugin-react`, React, React DOM y React Router.
  - CSS Modules y CSS global, sin framework de UI.
  - Express 5, `tsx` y `tsc`.
  - Zod y `dotenv`.
  - `pg` (node-postgres) y `node-pg-migrate`.
  - `pino`.
  - ESLint con flat config, `typescript-eslint`, plugins de React y Prettier.
  - Vitest, Testing Library (`react`, `user-event`, `jest-dom`), Supertest y cobertura v8.
  - PostgreSQL, Docker Compose y `psql`.
- **Enfoques aprobados:** sin ORM, con SQL explícito mediante `pg`; sin framework de UI ni biblioteca de estado global; Docker Compose para PostgreSQL local; npm workspaces para `frontend/` y `backend/`.
- **Consecuencias:** la Fase 2 puede comenzar con este núcleo. Añadir cualquier dependencia fuera de esta lista requiere aprobación explícita. Las categorías ligadas a P-01, P-02, P-06, P-07, P-09, P-12, P-13, P-14, P-15 y P-16 siguen pendientes y se resolverán antes de la fase que las necesite.
- **Pendiente dentro de P-08:** mecanismo de sesión y hash (P-01), recuperación (P-02), biblioteca de fechas y zonas (P-06), estados y prioridades (P-07), accesibilidad (P-09), recurrencias (P-12), umbrales (P-13), fórmulas (P-14), respaldo (P-15) y Playwright según matriz de navegadores (P-16).
- **Alternativas descartadas:** pnpm y Yarn como gestor; ORM completo (Prisma, TypeORM, Sequelize, Drizzle); biblioteca de componentes UI, Tailwind, estado global, TanStack Query y React Hook Form; Jest; Husky, lint-staged y commitlint; interfaz gráfica de base de datos. Se descartan por el momento por no ser necesarias para el MVP.

## 3. Registro de las 14 decisiones iniciales

La lista inicial de 14 temas se conserva para trazabilidad. Algunos quedaron resueltos por decisiones posteriores; otros siguen abiertos.

| # | Tema inicial | Estado actual | Referencia |
|---|---|---|---|
| 1 | Destino del proyecto | Resuelta | A-11 |
| 2 | Mecanismo de autenticación | Pendiente | P-01 |
| 3 | Recuperación de contraseñas | Pendiente | P-02 |
| 4 | Alcance del planificador semanal | Resuelta en lo funcional; detalles técnicos pendientes | A-08, P-03 |
| 5 | Clasificación de tareas | Pendiente | P-04 |
| 6 | Relación objetivos ↔ tareas | Pendiente | P-05 |
| 7 | Zona horaria y tipo de fechas | Parcial: semana fija de lunes a domingo; fechas y zonas pendientes | P-06 |
| 8 | Niveles de prioridad y catálogos de estados | Pendiente | P-07 |
| 9 | Bibliotecas y herramientas | Parcial: núcleo del entorno aprobado; extensiones pendientes | A-13, P-08 |
| 10 | Idioma de interfaz | Resuelta | A-06 |
| 11 | Estándar de accesibilidad | Pendiente | P-09 |
| 12 | Política de borrado | Pendiente | P-10 |
| 13 | Notificaciones | Resuelta: excluidas | A-09 |
| 14 | Rol administrador | Pendiente | P-11 |

**Conciliación:** de las 14 iniciales, 3 están resueltas (A-06, A-09, A-11), 3 están parcialmente resueltas (P-03, P-06 y P-08 con su núcleo en A-13) y 8 siguen abiertas. Las 3 parciales y las 8 abiertas suman 11; a ellas se añaden 5 pendientes derivadas del análisis (P-12, P-13, P-14, P-15 y P-16), por lo que el registro vigente contiene 16 decisiones pendientes, de las cuales P-08 está parcialmente aprobada.

## 4. Decisiones pendientes vigentes

### P-01 — Mecanismo de autenticación y sesión

- **Contexto:** el stack no define cómo se autentican los usuarios ni cómo se mantiene la sesión.
- **Alternativas:**
  - sesiones almacenadas en PostgreSQL con cookie segura;
  - tokens JWT de acceso y refresco;
  - otra solución aprobada.
- **Impacto:** afecta a seguridad, expiración, cierre de sesión, CSRF, almacenamiento y pruebas de aislamiento.
- **Se necesita decidir:** mecanismo, duración de sesión, expiración, cierre global, política de intentos fallidos y datos mínimos de registro.
- **Requisitos afectados:** RF-001 a RF-007; RNF-001, RNF-007, RNF-008, RNF-010, RNF-029; Fase 1 (diseño) y Fase 3 (implementación).

### P-02 — Recuperación de contraseña y canal

- **Contexto:** se menciona recuperación de contraseñas, pero no hay proveedor de correo ni canal aprobado.
- **Alternativas:**
  - correo transaccional con un proveedor externo;
  - códigos de recuperación generados previamente;
  - otro canal que se apruebe.
- **Impacto:** la recuperación permanece en el alcance del MVP; el canal elegido afecta al stack, la operación y la experiencia del usuario.
- **Se necesita decidir:** canal, caducidad, un solo uso, política de reenvío y texto de los mensajes.
- **Requisitos afectados:** RF-005; RN-073; Fase 1 (diseño) y Fase 3 (implementación).

### P-03 — Detalles técnicos del planificador semanal

- **Contexto:** el alcance funcional está aprobado (semana fija de lunes a domingo, tareas diarias y semanales, bandeja, programaciones, bloques independientes, estado propio de cada programación y cierre diario), pero faltan reglas técnicas de interacción.
- **Alternativas y aspectos abiertos:**
  - duración mínima de un bloque horario: 15, 30, 60 minutos u otro valor;
  - precisión temporal y ajuste magnético;
  - solapamiento entre programaciones y bloques independientes: permitir, advertir o bloquear;
  - límites del día y bloques que cruzan medianoche;
  - comportamiento de movimiento y redimensionamiento en pantallas táctiles y con teclado;
  - zona horaria aplicada a las programaciones y a los bloques independientes;
  - política de eliminación y de cambios de duración sobre bloques existentes.
- **Impacto:** afecta a la experiencia, validaciones, persistencia, pruebas del planificador y al registro de resultados del cierre diario.
- **Se necesita decidir:** cada aspecto antes de implementar la Fase 6.
- **Requisitos afectados:** RF-070 a RF-084, RF-094, RF-135; RNF-042; RN-051 a RN-055; Fase 1 (diseño) y Fase 6 (implementación).

### P-04 — Clasificación de tareas

- **Contexto:** se requiere clasificar tareas, pero no se definió el esquema.
- **Alternativas:**
  - una categoría por tarea;
  - múltiples etiquetas;
  - proyectos;
  - combinación de categoría y etiquetas.
- **Impacto:** afecta al modelo de datos, filtros, formularios y estadísticas.
- **Se necesita decidir:** esquema, obligatoriedad, jerarquía y si las clasificaciones son propias del usuario.
- **Requisitos afectados:** RF-020, RF-021, RF-024, RF-032; RN-002 a RN-005; Fase 1 (diseño) y Fase 4 (implementación).

### P-05 — Modelo de objetivos anuales

- **Contexto:** no está definida la relación entre objetivos, tareas, progreso y cardinalidad.
- **Alternativas:**
  - progreso manual;
  - progreso calculado por tareas completadas;
  - hitos o resultados clave;
  - modelo mixto.
- **Impacto:** afecta a objetivos, tareas, dashboard y estadísticas.
- **Se necesita decidir:** modelo de progreso, cardinalidad por año, estados, asociación de tareas y efecto de completar tareas.
- **Requisitos afectados:** RF-035, RF-050 a RF-057, RF-093, RF-114; RN-041 a RN-046; Fase 1 (diseño) y Fase 5 (implementación).

### P-06 — Modelo de fechas y zonas horarias

- **Contexto:** se usan fechas de vencimiento, períodos, ocurrencias, programaciones, bloques independientes y cierre diario.
- **Decidido:** la semana es fija de lunes a domingo y no es una preferencia configurable; no se almacena un día de inicio configurable.
- **Alternativas para lo pendiente:**
  - fechas sin hora para vencimientos y timestamps para horario;
  - timestamps con zona para todo;
  - almacenamiento en UTC con conversión por zona del usuario.
- **Impacto:** afecta a comparaciones, vencimientos, recurrencias, programaciones, cierre diario, dashboard y estadísticas.
- **Se necesita decidir:** tipo de cada fecha, zona por defecto, zona del usuario, límites del día, hora exacta que determina el fin del día y tratamiento del cambio de hora. El inicio de semana no está sujeto a decisión.
- **Requisitos afectados:** múltiples; ver trazabilidad en `03-requisitos-funcionales.md`; RN-007, RN-008, RN-017, RN-020, RN-023, RN-024, RN-026, RN-069, RN-078; Fase 1 (diseño) y fases 3 a 8 (implementación).

### P-07 — Catálogos de estados y prioridades

- **Contexto:** se mencionan estados de tareas, estados de programaciones y prioridades sin catálogo aprobado. El estado de una tarea y el de cada programación son independientes.
- **Alternativas y aspectos abiertos:**
  - catálogo de estados de tareas: por ejemplo, pendiente, en progreso, completada o cancelada, sin que esta enumeración constituya una decisión;
  - catálogo de estados de programaciones, que puede ser distinto del de tareas;
  - prioridades: por ejemplo, baja, media, alta o urgente, sin que esta enumeración constituya una decisión;
  - transiciones permitidas para tareas y para programaciones;
  - estados de objetivos;
  - catálogos configurables o fijos por usuario.
- **Impacto:** afecta a tareas, programaciones, cierre diario, objetivos, filtros, dashboard y estadísticas.
- **Se necesita decidir:** catálogo exacto de estados de tareas, catálogo exacto de estados de programaciones, transiciones permitidas en cada uno, estados de objetivos, prioridades y si son configurables.
- **Requisitos afectados:** RF-020, RF-021, RF-024, RF-026, RF-027, RF-056, RF-092, RF-101, RF-112, RF-113; RN-014, RN-030, RN-035, RN-079; Fase 1 (catálogos) y fases 4 y 6 (implementación).

### P-08 — Bibliotecas y herramientas complementarias

- **Contexto:** el stack solo fija React, TypeScript, Express y PostgreSQL.
- **Estado:** parcialmente resuelta. El núcleo del entorno de desarrollo quedó aprobado en A-13 (10 de diciembre de 2026). Las categorías dependientes de otras decisiones siguen abiertas.
- **Aprobado en A-13:** Node.js LTS, npm workspaces, TypeScript estricto, Vite, React, React Router, CSS Modules, Express 5, `tsx`, `tsc`, Zod, `dotenv`, `pg`, `node-pg-migrate`, `pino`, ESLint, Prettier, Vitest, Testing Library, Supertest, PostgreSQL, Docker Compose y `psql`, con los enfoques sin ORM y sin framework de UI ni estado global.
- **Aspectos todavía abiertos:**
  - estilos y componentes de interfaz: aprobado el enfoque sin framework de UI; catálogo de componentes compartidos a definir;
  - navegación en el frontend: React Router aprobado;
  - estado y formularios: aprobado el enfoque sin estado global ni React Hook Form;
  - validación: Zod aprobado;
  - pruebas: Vitest, Testing Library y Supertest aprobados; Playwright pendiente de P-16;
  - migraciones: `node-pg-migrate` aprobado;
  - fechas y zonas horarias: pendiente de P-06;
  - manejo de sesiones: pendiente de P-01 y P-02;
  - accesibilidad: pendiente de P-09.
- **Impacto:** cada dependencia afecta a mantenibilidad, seguridad, tamaño y curva de aprendizaje.
- **Se necesita decidir:** completar la lista cerrada con las dependencias que dependen de P-01, P-02 y P-06 antes de la fase que las requiera. Añadir una dependencia fuera de A-13 exige aprobación explícita.
- **Requisitos afectados:** RNF-047, RNF-053, RNF-062; Fase 1 — Diseño técnico.

### P-09 — Estándar de accesibilidad

- **Contexto:** se requiere accesibilidad, sin nivel definido.
- **Alternativas:** WCAG 2.1 AA, WCAG 2.2 AA u otro estándar.
- **Impacto:** afecta a contraste, teclado, foco, etiquetas, componentes y pruebas.
- **Se necesita decidir:** estándar, nivel y método de verificación.
- **Requisitos afectados:** RNF-031, RNF-035; Fase 1 (enfoque) y Fase 8 (verificación).

### P-10 — Política de borrado y archivado

- **Contexto:** se habla de eliminar o archivar sin definir el comportamiento.
- **Alternativas:**
  - borrado físico;
  - borrado lógico;
  - archivado con conservación;
  - combinación según entidad.
- **Impacto:** afecta a integridad, vínculos, historial, estadísticas y recuperación.
- **Se necesita decidir:** política por entidad, confirmación, efecto en vínculos y conservación de historial.
- **Requisitos afectados:** RF-022, RF-052; RN-032, RN-045, RN-056, RN-059; Fase 4 (tareas), Fase 5 (objetivos) y Fase 6 (programaciones).

### P-11 — Roles y administración

- **Contexto:** existen usuarios, pero no se definió un rol administrador.
- **Alternativas:** sin administrador; administrador de soporte; administrador con acceso limitado.
- **Impacto:** un rol con acceso a datos ajenos contradice el aislamiento si no se define con cuidado.
- **Se necesita decidir:** existencia del rol, permisos y alcance. Si no se aprueba, no se implementa.
- **Requisitos afectados:** ninguno del MVP; actor administrador no incluido.

### P-12 — Política de recurrencias y edición de series

- **Contexto:** la separación conceptual está aprobada, pero faltan reglas de series.
- **Alternativas y aspectos abiertos:**
  - editar solo la ocurrencia, esta y las futuras, o toda la serie;
  - omitir o mover ocurrencias;
  - tratamiento de festivos;
  - comportamiento ante cambios de hora;
  - generación anticipada o bajo demanda.
- **Impacto:** afecta a tareas, ocurrencias, estados y estadísticas.
- **Se necesita decidir:** alcance de edición, excepciones, generación y reglas de calendario.
- **Requisitos afectados:** RF-020, RF-021, RF-026, RF-030, RF-031; RN-014 a RN-018; Fase 4 (implementación).

### P-13 — Objetivos de rendimiento y capacidad

- **Contexto:** los requisitos no funcionales proponen umbrales, pero no están aprobados.
- **Aspectos abiertos:**
  - tiempo de carga;
  - latencia de API;
  - volumen esperado de tareas, objetivos, programaciones y bloques independientes;
  - paginación;
  - cobertura de pruebas;
  - concurrencia.
- **Impacto:** afecta a diseño de consultas, índices, pruebas y esfuerzo de optimización.
- **Se necesita decidir:** valores objetivo y volumen de referencia.
- **Requisitos afectados:** RNF-013 a RNF-018, RNF-023, RNF-028, RNF-053; Fase 1 (definición) y Fase 8 (verificación).

### P-14 — Frontera entre dashboard y estadísticas, y fórmulas de cumplimiento

- **Contexto:** ambos módulos pueden mostrar métricas y existe riesgo de solapamiento; además, los resultados del cierre diario son la base del cumplimiento y del progreso, pero sus fórmulas no están aprobadas.
- **Alternativas:**
  - dashboard operativo y estadísticas históricas;
  - dashboard con métricas resumidas y estadísticas con detalle;
  - otra delimitación.
- **Impacto:** afecta a alcance, fórmulas, ventanas temporales, uso de los resultados del cierre diario y esfuerzo de implementación.
- **Se necesita decidir:** métricas de cada módulo, ventanas de tiempo, fórmulas de cumplimiento diario, fórmulas de progreso semanal y anual, tratamiento de los resultados del cierre diario, de las programaciones y de las ocurrencias.
- **Requisitos afectados:** RF-091, RF-100 a RF-104, RF-110 a RF-115; RN-046, RN-079, RN-080; Fase 1 (definición), Fase 6 (cierre diario) y Fase 7 (implementación).

### P-15 — Disponibilidad y recuperación

- **Contexto:** el requisito RNF-067 exige definir la disponibilidad y la recuperación antes del cierre del MVP, pero no se han aprobado valores ni mecanismos.
- **Alternativas y aspectos abiertos:**
  - nivel de disponibilidad objetivo;
  - objetivos de recuperación, sin fijar cifras mientras no se aprueben;
  - estrategia de copia de seguridad y restauración;
  - método de verificación de la recuperación.
- **Impacto:** afecta a operación, respaldo de datos y criterio de cierre del MVP.
- **Se necesita decidir:** disponibilidad exigida, objetivos de recuperación, estrategia de copia y método de verificación, sin asumir valores por defecto.
- **Requisitos afectados:** RNF-067; Fase 1 (diseño) y Fase 9 (verificación antes del cierre del MVP).

### P-16 — Matriz de navegadores compatibles

- **Contexto:** el requisito RNF-072 exige funcionar en la matriz de navegadores y versiones que se apruebe, pero la matriz no está definida.
- **Alternativas y aspectos abiertos:**
  - navegadores y versiones soportadas en escritorio;
  - navegadores y versiones soportadas en móvil y tableta;
  - política ante navegadores no soportados.
- **Impacto:** afecta a pruebas, compatibilidad de estilos y comportamiento, accesibilidad y esfuerzo de verificación.
- **Se necesita decidir:** lista cerrada de navegadores y versiones por plataforma, sin asumir una matriz por defecto.
- **Requisitos afectados:** RNF-072; Fase 1 (definición) y Fase 8 (verificación).

## 5. Contradicciones y observaciones

1. **«14 decisiones pendientes» frente a decisiones ya resueltas:** la lista inicial contenía temas que el usuario resolvió después (destino, idioma y notificaciones, además de la semana fija de lunes a domingo). Se conserva la lista original con su estado y se mantiene un registro vigente de 16 pendientes, incluyendo cinco derivadas.
2. **Recuperación de contraseña frente al stack:** la funcionalidad permanece en el alcance del MVP, pero no hay canal de correo aprobado. Su implementación requiere resolver P-02; la falta de proveedor no elimina la funcionalidad del alcance.
3. **Planificador frente a alcance:** el modelo funcional ya está aprobado (semana fija, bandeja, programaciones, bloques independientes, estados propios y cierre diario); solo los detalles técnicos de interacción siguen abiertos en P-03.
4. **Dashboard frente a estadísticas:** ambos pueden calcular métricas similares; la frontera y las fórmulas de cumplimiento y progreso deben aprobarse en P-14, incluyendo el uso de los resultados del cierre diario.
5. **Usuarios frente a administración:** el módulo de usuarios no implica un rol administrador; no se asumirá.
6. **Notificaciones frente a correo:** el correo transaccional para recuperación no se considera una funcionalidad de notificaciones, pero su incorporación requiere aprobación.
7. **Identificador de cuenta:** no se definió si el acceso será por correo, nombre de usuario u otro identificador; queda en P-01.
8. **Catálogos de estados y prioridades:** se usan en requisitos y métricas, pero no están definidos. P-07 debe distinguir el catálogo de estados de tareas del de programaciones y bloqueará su implementación hasta su aprobación.
9. **Semana fija ya decidida:** el inicio de semana ya no es una preferencia configurable ni una cuestión abierta; cualquier referencia anterior a un inicio de semana configurable queda sin efecto.
10. **P-15 y P-16:** estaban referenciadas en el documento 04 y en la hoja de ruta, pero no constaban formalmente en este registro. Se incorporan como decisiones pendientes, sin fijar sus valores.

## 6. Riesgos asociados a decisiones abiertas

| Riesgo | Decisión relacionada | Impacto |
|---|---|---|
| Complejidad excesiva del planificador semanal | P-03 | Retraso y sobreingeniería. |
| Recurrencias inconsistentes | P-06, P-12 | Datos duplicados o pérdida de ocurrencias. |
| Debilidad de autenticación | P-01 | Acceso no autorizado. |
| Recuperación incompleta | P-02 | Usuarios bloqueados sin salida. |
| Métricas contradictorias | P-05, P-14 | Dashboard y estadísticas inconsistentes. |
| Cumplimiento y progreso inconsistentes | P-14 | Resultados del cierre diario mal utilizados. |
| Dependencias no aprobadas | P-08 | Deuda técnica y cambios de alcance. Núcleo aprobado en A-13; extensión pendiente. |
| Borrado destructivo | P-10 | Pérdida de datos e integridad. |
| Criterios de accesibilidad tardíos | P-09 | Retrabajo en toda la interfaz. |
| Disponibilidad y recuperación no definidas | P-15 | Cierre del MVP sin garantías de respaldo. |
| Matriz de navegadores incompleta | P-16 | Fallos de compatibilidad sin detectar. |

## 7. Control de cambios

Toda decisión nueva o modificada deberá:

1. registrarse con un identificador;
2. indicar contexto, decisión, alternativas e impacto;
3. actualizar los requisitos y reglas afectados;
4. recibir aprobación explícita;
5. reflejarse en la hoja de ruta si cambia el orden o el alcance.
