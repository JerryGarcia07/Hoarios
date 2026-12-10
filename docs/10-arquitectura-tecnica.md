# Arquitectura técnica

## 1. Propósito y estado del documento

Este documento inicia la Fase 1 de `08-hoja-de-ruta.md`: el diseño técnico y la preparación de la implementación. Desarrolla únicamente la **arquitectura técnica general** del sistema.

Su contenido es conceptual. No define código fuente, componentes, endpoints, tablas, migraciones ni dependencias. La estructura definitiva de carpetas, las bibliotecas y los mecanismos concretos se resolverán en las siguientes etapas de la Fase 1 y en la configuración del proyecto.

Este documento:

- respeta las decisiones aprobadas A-01 a A-12 y el alcance de `02-alcance-del-proyecto.md`;
- toma como referencia los requisitos de `03` y `04`, los casos de uso de `05`, las reglas de `06`, los módulos de `07` y las decisiones de `09`;
- **no resuelve** ninguna decisión pendiente P-01 a P-16.

**Estado:** propuesta de arquitectura para revisión. Pendiente de aprobación antes de continuar con la Fase 1.

## 2. Principios rectores

1. **Monolito modular:** un solo despliegue lógico, con módulos funcionales delimitados (A-02).
2. **Arquitectura por capas:** presentación, interfaz/API, aplicación/dominio y persistencia, con dependencias unidireccionales (A-03).
3. **Fronteras explícitas:** ningún módulo accede a la persistencia ni a las estructuras internas de otro; se comunica mediante interfaces públicas.
4. **Aislamiento por usuario:** toda operación se resuelve contra el usuario autenticado (A-04).
5. **Separación conceptual:** tareas, programaciones, bloques independientes, ocurrencias y estados son entidades distintas (A-07, A-08).
6. **Configuración explícita:** lo no aprobado se documenta como pendiente y no se implementa por suposición.
7. **Simplicidad del MVP:** no se incorporan patrones, dependencias ni infraestructura que el alcance no exija.
8. **Web responsive en español:** interfaz exclusivamente web, inicialmente en español (A-05, A-06).

## 3. Arquitectura general del monolito modular

El sistema se organiza como un **monolito modular**. Un único backend concentra la lógica de negocio y la exposición de operaciones; un frontend web consume ese backend; PostgreSQL actúa como almacenamiento relacional.

```text
Navegador
   │  HTTPS
   ▼
Frontend (React + TypeScript)
   │  peticiones a la API
   ▼
Backend (Node.js + Express + TypeScript)
   ├─ Interfaz/API
   ├─ Aplicación/dominio
   │     ├─ MOD-01 Autenticación y usuarios
   │     ├─ MOD-02 Gestión de tareas
   │     ├─ MOD-03 Objetivos anuales
   │     ├─ MOD-04 Planificador semanal
   │     ├─ MOD-05 Dashboard (consumidor)
   │     ├─ MOD-06 Estadísticas (consumidor)
   │     ├─ MOD-07 Configuración
   │     └─ MOD-08 Cierre diario
   └─ Persistencia
   ▼
PostgreSQL
```

Características del monolito modular:

- **Un solo despliegue lógico:** no se introducen microservicios ni comunicación remota entre módulos.
- **Módulos delimitados:** cada módulo de `07` conserva su responsabilidad y sus límites.
- **Interfaces internas:** la comunicación entre módulos ocurre dentro del proceso, mediante servicios o interfaces públicas de la capa de aplicación.
- **Persistencia encapsulada:** cada módulo es dueño de sus datos; los demás no consultan su almacenamiento directamente.
- **Consumidores de solo lectura:** Dashboard y Estadísticas no escriben en otros módulos.

La forma exacta de organizar los módulos dentro del backend se definirá en la etapa de estructura del proyecto, sin alterar estas fronteras.

## 4. Organización de las capas

### 4.1 Capa de presentación (frontend)

**Responsabilidad:** interfaz web responsive, navegación, formularios, feedback al usuario y presentación de datos.

Contenido conceptual:

- vistas de autenticación, tareas, objetivos, planificador semanal, cierre diario, dashboard, estadísticas y configuración;
- componentes reutilizables de interfaz;
- gestión del estado de vista y de los formularios;
- cliente de acceso a la API;
- protección de rutas como experiencia de usuario;
- presentación de errores, estados vacíos y confirmaciones.

**No debe contener:**

- reglas de negocio;
- decisiones de propiedad o autorización;
- acceso directo a la base de datos;
- cálculos de cumplimiento o progreso que dependan de fórmulas no aprobadas.

La protección de rutas en el frontend es solo de experiencia; la autorización real se verifica siempre en el servidor.

La interfaz se organiza en `frontend/src/features/` por área funcional y concentra los elementos compartidos de presentación en `frontend/src/shared/presentation/`, evitando duplicar componentes entre carpetas.

### 4.2 Capa de interfaz/API (backend)

**Responsabilidad:** exponer las operaciones del sistema, autenticar las peticiones y traducir el protocolo HTTP al lenguaje de la aplicación.

Contenido conceptual:

- recepción y validación inicial de peticiones;
- resolución de la identidad desde la sesión, nunca desde un identificador enviado por el cliente;
- traducción de entradas y salidas;
- respuestas de error consistentes y sin información sensible;
- aplicación de la política de sesión que se apruebe (P-01).

**No debe contener:**

- reglas de negocio;
- cálculos de dominio;
- consultas SQL;
- decisiones de presentación.

Los endpoints concretos no forman parte de esta etapa.

### 4.3 Capa de aplicación/dominio (backend)

**Responsabilidad:** reglas de negocio, validaciones de dominio, coordinación de operaciones, control de propiedad y transacciones.

Contenido conceptual:

- servicios de aplicación por módulo;
- entidades y reglas del dominio;
- validaciones que el servidor impone como autoridad final;
- coordinación de operaciones que afectan a varios módulos;
- verificación de propiedad en cada operación;
- definición de transacciones para mantener atomicidad e integridad.

Esta capa es la única que decide el comportamiento funcional. No conoce detalles de HTTP ni de presentación.

Operaciones que requieren coordinación entre módulos, como el cierre diario, se resuelven aquí mediante las interfaces públicas de los módulos implicados.

### 4.4 Capa de infraestructura y persistencia (backend)

**Responsabilidad:** implementar los adaptadores técnicos del sistema, incluido el acceso a PostgreSQL, las consultas, el mapeo de datos y las restricciones de integridad.

La infraestructura se organiza en `backend/src/infrastructure/` para los adaptadores globales (persistencia, seguridad y logging) y en `backend/src/modules/<módulo>/infrastructure/` para los adaptadores propios de cada módulo. La configuración de ejecución se centraliza en `backend/src/config/`.

Contenido conceptual:

- repositorios o abstracciones equivalentes de acceso a datos;
- consultas parametrizadas;
- transacciones;
- claves foráneas y restricciones de integridad;
- aislamiento por propietario en las consultas;
- adaptadores de seguridad y logging, sin resolver las decisiones pendientes.

**No debe contener:**

- reglas de negocio;
- respuestas HTTP;
- decisiones de presentación;
- lógica de autorización que corresponda al dominio.

La forma concreta de acceso (herramienta de migraciones, constructor de consultas u otra) depende de P-08 y se decidirá antes de implementar.

## 5. Responsabilidades del stack

### 5.1 React + TypeScript (frontend)

- Construir la interfaz web responsive.
- Organizar vistas y componentes de presentación.
- Consumir la API del backend.
- Mantener estado de interfaz y formularios.
- Presentar datos, errores, estados vacíos y confirmaciones.
- Aplicar las preferencias de presentación aprobadas.

React no contiene reglas de negocio, no calcula estados de dominio y no accede directamente a PostgreSQL.

### 5.2 Node.js + Express + TypeScript (backend)

- Ejecutar la API y la lógica de aplicación.
- Autenticar peticiones y resolver el usuario de la sesión.
- Aplicar reglas de negocio y validaciones de servidor.
- Coordinar operaciones entre módulos.
- Acceder a PostgreSQL mediante la capa de persistencia.
- Producir respuestas consistentes y seguras.

TypeScript se usa en modo estricto como criterio de mantenibilidad (RNF-020). Express actúa como capa de interfaz/API; no contiene reglas de negocio.

### 5.3 PostgreSQL

- Almacenar de forma durable los datos de todos los módulos.
- Garantizar integridad referencial y transacciones.
- Sostener consultas filtradas por propietario.
- Servir de base para agregados de dashboard y estadísticas.

PostgreSQL no contiene la lógica de negocio del producto; las reglas se implementan en la capa de dominio. El esquema, las tablas y las migraciones no forman parte de esta etapa.

## 6. Organización general del proyecto

La organización se divide en cuatro áreas:

| Área | Contenido | Estado |
|---|---|---|
| Documentación | Documentos `01` a `10` en `docs/`. | Existente. |
| Frontend | Aplicación web React + TypeScript en `frontend/`, con `public/`, `src/` y `tests/`. | Estructura creada. |
| Backend | Aplicación Node.js + Express + TypeScript en `backend/`, con `src/`, `database/` y `tests/`. | Estructura creada. |
| Scripts | Automatizaciones locales en `scripts/`. | Reservada. |

Criterios de organización:

- separación clara entre frontend y backend;
- el frontend agrupa la interfaz por funcionalidad en `frontend/src/features/` y concentra la presentación compartida en `frontend/src/shared/presentation/`;
- el backend separa `bootstrap/`, `interfaces/http/`, `modules/`, `shared/`, `infrastructure/` y `config/`;
- cada módulo funcional agrupa `domain/`, `application/` e `infrastructure/`; Dashboard y Estadísticas solo tienen capas de lectura, sin persistencia propia;
- `backend/src/shared/` y `frontend/src/shared/` se limitan a utilidades transversales sin lógica de negocio de un módulo;
- las migraciones y semillas se ubican conceptualmente en `backend/database/`, sin herramienta definida;
- las herramientas, los archivos de configuración y las dependencias se definirán en la Fase 2 (P-08).

La estructura de carpetas está creada. Los archivos de código, configuración y herramientas se incorporarán en las siguientes etapas.

## 7. Módulos, responsabilidades y límites

Se conservan los ocho módulos aprobados en `07-modulos-del-sistema.md`.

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

### 7.1 MOD-01 — Autenticación y usuarios

- **Responsabilidad:** identidad, acceso, sesión y datos básicos del perfil.
- **Límites:** no gestiona tareas, objetivos ni horario; no define por sí mismo el mecanismo de sesión (P-01) ni el canal de recuperación (P-02); no implementa roles administrativos (P-11).

### 7.2 MOD-02 — Gestión de tareas

- **Responsabilidad:** tareas diarias y semanales, modalidad, atributos temporales, clasificación, estado de finalización manual y vínculo con objetivos.
- **Datos propios:** tareas, ocurrencias y su estado.
- **Límites:** no crea programaciones ni bloques; no calcula el estado de las programaciones; no completa tareas automáticamente; no fija catálogos pendientes (P-04, P-07, P-12).

### 7.3 MOD-03 — Objetivos anuales

- **Responsabilidad:** objetivos anuales, año, estado, progreso y asociación opcional de tareas.
- **Datos propios:** objetivos y su progreso según el modelo aprobado.
- **Límites:** no redefine la propiedad de las tareas; no elimina tareas al eliminar un objetivo; no decide el modelo de progreso (P-05).

### 7.4 MOD-04 — Planificador semanal

- **Responsabilidad:** panel fijo de lunes a domingo, bandeja de tareas semanales incompletas, programaciones, bloques independientes, navegación, vista diaria, movimiento, redimensionamiento y persistencia.
- **Datos propios:** programaciones, bloques independientes y el estado de cada programación.
- **Límites:** no crea tareas; no completa la tarea asociada; no contiene tareas diarias como bloques; no decide solapamiento, duración ni precisión (P-03); no decide el ciclo de vida ante borrado (P-10); no fija límites temporales (P-06).

### 7.5 MOD-05 — Dashboard

- **Responsabilidad:** vista resumida y accionable del estado actual del usuario.
- **Datos propios:** ninguno; es consumidor de solo lectura.
- **Límites:** no modifica datos de otros módulos; no registra ni altera resultados del cierre diario; no define métricas históricas.

### 7.6 MOD-06 — Estadísticas

- **Responsabilidad:** métricas históricas y agregadas sobre tareas, programaciones y objetivos.
- **Datos propios:** ninguno; es consumidor de solo lectura.
- **Límites:** no registra ni altera resultados del cierre diario; no define fórmulas ni períodos (P-14).

### 7.7 MOD-07 — Configuración

- **Responsabilidad:** preferencias del usuario y su aplicación en la interfaz.
- **Datos propios:** preferencias por usuario.
- **Límites:** no cambia la propiedad de los datos; no permite configurar el inicio de semana; el modelo de fechas y zonas depende de P-06.

### 7.8 MOD-08 — Cierre diario

- **Responsabilidad:** revisión diaria de tareas diarias y programaciones, registro manual de resultados, persistencia del cierre, cumplimiento diario y base del progreso semanal y anual.
- **Datos propios:** resultados del cierre diario.
- **Límites:** no accede a la persistencia de otros módulos; no completa tareas ni programaciones automáticamente; no define estados (P-07), fórmulas (P-14) ni la hora de fin del día (P-06).

## 8. Comunicación entre módulos

Reglas de comunicación:

1. Un módulo expone únicamente las operaciones que otros necesitan.
2. Los consumidores no acceden a la persistencia de otro módulo.
3. Las operaciones que afectan a varios módulos se coordinan en la capa de aplicación.
4. Los vínculos entre entidades se validan contra el propietario al crearse y al consultarse.
5. Dashboard y Estadísticas no escriben en otros módulos.
6. El cierre diario coordina la actualización de estados mediante las interfaces públicas de tareas y planificador; no accede directamente a su persistencia.
7. El cierre diario registra resultados manualmente y no completa tareas ni programaciones por el paso del tiempo ni por la apertura del modal.
8. Un cambio de preferencia no altera datos históricos.
9. Ningún módulo asume que el cliente envió un usuario válido; la identidad proviene de la sesión.

Relaciones principales:

| Origen | Destino | Relación |
|---|---|---|
| MOD-01 | Todos | Identidad y autorización. |
| MOD-02 | MOD-03 | Vínculo opcional tarea–objetivo. |
| MOD-02 | MOD-04 | Tareas semanales para programaciones. |
| MOD-02 | MOD-05, MOD-06 | Datos de lectura. |
| MOD-02 | MOD-08 | Tareas diarias y estado de tareas. |
| MOD-03 | MOD-05, MOD-06 | Datos de lectura. |
| MOD-04 | MOD-05, MOD-06 | Programaciones y bloques del día / datos de programaciones. |
| MOD-04 | MOD-08 | Programaciones y estado de programaciones. |
| MOD-08 | MOD-02, MOD-04 | Registro de resultados mediante interfaces públicas. |
| MOD-08 | MOD-05, MOD-06 | Resumen del cierre / resultados para cumplimiento y progreso. |
| MOD-07 | Todos | Preferencias de presentación. |

El mecanismo concreto de comunicación interna (llamadas directas a servicios, eventos internos u otro) se decidirá en la etapa de diseño detallado, respetando estas reglas. No se introduce mensajería externa ni comunicación entre procesos.

## 9. Flujo general de una solicitud

Flujo conceptual de una operación desde el frontend hasta PostgreSQL:

1. **Interacción:** el usuario actúa en la interfaz web.
2. **Validación de presentación:** el frontend valida lo necesario para la experiencia y evita envíos evidentemente inválidos.
3. **Petición:** el cliente envía la operación al backend por HTTPS.
4. **Interfaz/API:** el backend traduce la petición, aplica la política de sesión y rechaza peticiones no autenticadas.
5. **Aplicación/dominio:** el módulo correspondiente valida la entrada, aplica las reglas de negocio, verifica la propiedad del recurso y coordina otras interfaces si la operación lo requiere.
6. **Persistencia:** el módulo accede a PostgreSQL mediante su capa de persistencia, dentro de una transacción cuando la operación lo necesite.
7. **Respuesta:** la capa de aplicación devuelve el resultado; la interfaz/API lo traduce a una respuesta.
8. **Presentación:** el frontend actualiza la vista, confirma el guardado o muestra el error comprensible.

Para operaciones de solo lectura, como dashboard y estadísticas, los pasos 5 y 6 consisten en consultar los datos de los módulos de origen y componer la respuesta sin escribir.

Para el cierre diario, el paso 5 coordina MOD-02 y MOD-04 mediante sus interfaces públicas y registra el resultado en MOD-08.

La apertura automática del modal de cierre no ejecuta escrituras ni cambios de estado; solo presenta información y espera la acción manual del usuario.

## 10. Principios de separación de responsabilidades

| Responsabilidad | Dónde reside | Dónde no reside |
|---|---|---|
| Reglas de negocio | Aplicación/dominio del módulo. | Frontend, controladores, SQL. |
| Validación autoritativa | Servidor (aplicación/dominio). | Solo en el cliente. |
| Autorización y propiedad | Aplicación/dominio, con identidad de la sesión. | Parámetros del cliente. |
| Acceso a datos | Persistencia del módulo dueño. | Otros módulos o frontend. |
| Presentación y feedback | Frontend. | Dominio. |
| Traducción HTTP | Interfaz/API. | Dominio o persistencia. |
| Integridad y transacciones | Persistencia y coordinación de aplicación. | Presentación. |
| Agregados de dashboard y estadísticas | Consumidores de solo lectura. | Escritura en módulos de origen. |

Consecuencias prácticas:

- un cambio interno de un módulo no debe obligar a cambiar las reglas de otro;
- los módulos no comparten estructuras internas, solo contratos públicos;
- las reglas de `06` se implementan una sola vez en el dominio correspondiente;
- el frontend no replica cálculos críticos ni decisiones de estado.

## 11. Seguridad y aislamiento de datos por usuario

Principios adoptados con independencia del mecanismo pendiente:

1. **Identidad desde la sesión:** el usuario se resuelve desde la sesión válida; nunca desde un identificador enviado por el cliente.
2. **Autenticación en servidor:** toda operación privada exige sesión válida (RNF-002, RF-004).
3. **Propiedad verificada:** toda operación sobre un recurso comprueba que pertenece al usuario autenticado (RNF-003, RNF-055).
4. **Consultas filtradas:** las consultas de datos de usuario se filtran por propietario (RNF-055).
5. **Identificadores no otorgan acceso:** conocer un identificador ajeno no permite operar sobre él (RNF-056).
6. **Vínculos controlados:** tarea–objetivo y tarea–programación solo dentro del mismo usuario; los bloques independientes no se vinculan a tareas (RNF-051, RNF-058).
7. **Agregados aislados:** estadísticas, conteos y resúmenes se calculan solo sobre datos del usuario (RNF-057).
8. **Entradas validadas en servidor:** toda entrada se valida en el servidor, con consultas parametrizadas (RNF-004, RNF-005).
9. **Contenido tratado como texto:** se evita la ejecución de scripts introducidos por el usuario (RNF-006).
10. **Errores no reveladores:** las respuestas no exponen credenciales, tokens, trazas internas ni la existencia de cuentas (RNF-011).
11. **Secretos fuera del repositorio:** credenciales y cadenas de conexión viven en configuración segura (RNF-009).
12. **Sesión y recuperación pendientes:** el mecanismo, la expiración, la protección CSRF, las cookies y los intentos fallidos dependen de P-01; el canal de recuperación depende de P-02.
13. **Transporte cifrado:** el tráfico entre cliente y servidor debe usar conexión cifrada (RNF-073).
14. **Sin compartición:** no existen cuentas compartidas, equipos ni visibilidad entre usuarios (A-04, RN-065).

La instrumentación concreta de estas medidas no se define en esta etapa.

## 12. Decisiones técnicas pendientes

Las siguientes decisiones condicionan la arquitectura y **no se resuelven en este documento**. Cada una debe aprobarse antes de la fase o etapa que la requiera.

| Decisión | Tema | Impacto arquitectónico |
|---|---|---|
| P-01 | Mecanismo de autenticación y sesión | Define el flujo de identidad, sesión, CSRF, cookies y protección de rutas. |
| P-02 | Recuperación de contraseña y canal | Define el canal, los tokens temporales y su almacenamiento. |
| P-03 | Detalles técnicos del planificador semanal | Define duración, precisión, solapamiento, interacción y límites de bloques. |
| P-04 | Clasificación de tareas | Define el modelo de clasificación y su impacto en datos y filtros. |
| P-05 | Modelo de objetivos anuales | Define cardinalidad, progreso y asociación de tareas. |
| P-06 | Modelo de fechas y zonas horarias | Define tipos de fecha, zona, límites del día y fin del día; la semana ya es fija de lunes a domingo. |
| P-07 | Catálogos de estados y prioridades | Define estados de tareas, estados de programaciones, transiciones y prioridades. |
| P-08 | Bibliotecas y herramientas complementarias | Define dependencias, migraciones, validación, pruebas y herramientas de construcción. |
| P-09 | Estándar de accesibilidad | Define el nivel y la verificación de accesibilidad. |
| P-10 | Política de borrado y archivado | Define el ciclo de vida de tareas, objetivos, programaciones y bloques. |
| P-11 | Roles y administración | Define si existe un rol administrador; no forma parte del MVP actual. |
| P-12 | Política de recurrencias y edición de series | Define ocurrencias, edición de series y excepciones. |
| P-13 | Objetivos de rendimiento y capacidad | Define umbrales, volúmenes, paginación y concurrencia. |
| P-14 | Frontera dashboard/estadísticas y fórmulas | Define métricas, ventanas, fórmulas de cumplimiento y progreso. |
| P-15 | Disponibilidad y recuperación | Define disponibilidad, respaldo y recuperación antes del cierre del MVP. |
| P-16 | Matriz de navegadores compatibles | Define navegadores y versiones soportadas para las pruebas. |

Además, la estructura definitiva de carpetas, la organización de repositorios y las convenciones de código se decidirán en las siguientes etapas de la Fase 1 y en la Fase 2, sin contradecir este documento.

## 13. Criterios de esta etapa

Esta primera etapa de la Fase 1 se considera completa cuando:

- existe una descripción de la arquitectura general del monolito modular;
- están definidas las capas de frontend y backend y sus responsabilidades;
- están delimitadas las responsabilidades de React, Node.js, Express y PostgreSQL;
- están descritas la organización general del proyecto y las fronteras de los ocho módulos;
- están definidas las reglas de comunicación y el flujo general de una solicitud;
- están documentados los principios de separación de responsabilidades y de seguridad;
- están identificadas las decisiones pendientes que condicionan la arquitectura;
- no se ha escrito código, ni definido endpoints, tablas, migraciones, componentes o dependencias.

## 14. Control de cambios

Toda modificación de esta arquitectura deberá:

1. respetar las decisiones aprobadas A-01 a A-12 y el alcance del MVP;
2. indicar qué decisión pendiente la condiciona, si corresponde;
3. actualizar los documentos afectados cuando cambie una frontera o responsabilidad;
4. recibir aprobación explícita antes de implementarse.
