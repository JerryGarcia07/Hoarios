# Requisitos no funcionales

## 1. Propósito y convenciones

Los requisitos no funcionales definen cualidades del sistema: seguridad, rendimiento, mantenibilidad, escalabilidad, accesibilidad, diseño responsive, validación, integridad y protección de datos entre usuarios.

- **Aprobado:** criterio ya respaldado por una decisión del proyecto.
- **Propuesto:** criterio técnico razonable, sujeto a aprobación explícita.
- **Pendiente:** depende de una decisión `P-xx` registrada en `09-decisiones-arquitectonicas.md`.

Los valores numéricos marcados como propuestos no deben considerarse comprometidos hasta su aprobación (P-13 para rendimiento y P-09 para accesibilidad).

## 2. Seguridad

| ID | Requisito | Criterio de verificación | Estado |
|---|---|---|---|
| RNF-001 | Las contraseñas se almacenan con un algoritmo de hash seguro y sal, nunca en texto plano ni con cifrado reversible. | Inspección del almacenamiento y pruebas de registro y acceso. | Aprobado; algoritmo pendiente (P-01). |
| RNF-002 | Toda operación privada exige autenticación válida en el servidor. | Pruebas de acceso sin sesión, con sesión expirada y con sesión válida. | Aprobado. |
| RNF-003 | Toda operación sobre un recurso verifica que pertenece al usuario autenticado. | Pruebas cruzadas entre dos usuarios para lectura y escritura. | Aprobado. |
| RNF-004 | Toda entrada se valida en el servidor, independientemente de la validación del cliente. | Pruebas con datos manipulados fuera de la interfaz. | Aprobado. |
| RNF-005 | Las consultas a la base de datos usan parametrización; no se concatena entrada del usuario en SQL. | Revisión de código y pruebas de inyección. | Aprobado. |
| RNF-006 | La aplicación escapa o trata como texto el contenido introducido por el usuario para evitar ejecución de scripts. | Pruebas con contenido HTML y scripts en campos de texto. | Aprobado. |
| RNF-007 | Las operaciones que modifican estado se protegen contra peticiones falsificadas desde otros sitios, según el mecanismo de autenticación aprobado. | Pruebas de origen cruzado. | Pendiente (P-01). |
| RNF-008 | Las cookies de sesión, si se usan, son `HttpOnly`, `Secure` en producción y con política `SameSite` adecuada. | Inspección de cabeceras y configuración. | Pendiente (P-01). |
| RNF-009 | Los secretos, credenciales y cadenas de conexión no se almacenan en el repositorio. | Revisión de archivos versionados y variables de entorno. | Aprobado. |
| RNF-010 | Los intentos de autenticación y recuperación están limitados para dificultar ataques de fuerza bruta. | Pruebas de intentos repetidos y revisión de la configuración. | Pendiente (P-01). |
| RNF-011 | Los errores no revelan contraseñas, tokens, trazas internas ni la existencia de cuentas. | Revisión de respuestas de error y pruebas con cuentas existentes e inexistentes. | Aprobado. |
| RNF-012 | Los logs no contienen contraseñas, tokens de sesión, tokens de recuperación ni datos sensibles completos. | Revisión de logs generados en flujos de autenticación. | Aprobado. |

## 3. Rendimiento

| ID | Requisito | Criterio de verificación | Estado |
|---|---|---|---|
| RNF-013 | La carga inicial de una vista principal debe completarse en un tiempo aceptable en banda ancha. | Medición con herramientas de navegador; objetivo propuesto: ≤ 3 s. | Propuesto, sujeto a P-13. |
| RNF-014 | Las operaciones de lectura de la API deben responder con baja latencia en condiciones normales. | Percentil 95 propuesto: ≤ 500 ms, excluyendo red del cliente. | Propuesto, sujeto a P-13. |
| RNF-015 | Las listas largas se paginan o limitan para evitar respuestas y renderizados excesivos. | Prueba con volumen alto; umbral propuesto: paginar a partir de 50 elementos. | Propuesto, sujeto a P-13. |
| RNF-016 | Las consultas frecuentes cuentan con índices adecuados. | Revisión del plan de consultas y pruebas con datos representativos. | Aprobado; detalle en fase de datos. |
| RNF-017 | El dashboard debe cargar con un volumen representativo de tareas, programaciones y bloques independientes sin bloquear la interfaz. | Objetivo propuesto: ≤ 2 s en condiciones normales; el volumen de referencia se define en P-13. | Propuesto, sujeto a P-13. |
| RNF-018 | Las operaciones del horario (crear, mover, redimensionar, eliminar) deben percibirse como inmediatas y confirmar el guardado. | Objetivo propuesto: ≤ 1 s para la respuesta del servidor. | Propuesto, sujeto a P-13. |
| RNF-019 | La interfaz debe evitar bloqueos por cálculos pesados o solicitudes redundantes en el dashboard, el panel semanal y el modal de cierre diario. | Revisión de comportamiento y pruebas de interacción en esos flujos. | Propuesto, sujeto a P-13. |

## 4. Mantenibilidad

| ID | Requisito | Criterio de verificación | Estado |
|---|---|---|---|
| RNF-020 | El código se escribe en TypeScript en modo estricto. | Configuración del compilador y compilación sin errores. | Aprobado por el stack. |
| RNF-021 | La arquitectura respeta capas con dependencias unidireccionales y sin lógica de negocio en la capa de presentación. | Revisión de estructura y dependencias entre capas. | Aprobado (A-03). |
| RNF-022 | Cada módulo expone responsabilidades delimitadas y evita acceder directamente a datos de otro módulo. | Revisión de imports, servicios y puntos de integración. | Aprobado (A-02). |
| RNF-023 | Las reglas de negocio críticas están documentadas y cubiertas por pruebas automatizadas. | Trazabilidad entre reglas y pruebas. | Aprobado; cobertura pendiente (P-13). |
| RNF-024 | La documentación se actualiza al cerrar cada módulo o cambiar una decisión. | Revisión documental al final de cada fase. | Aprobado. |
| RNF-025 | La documentación y la interfaz se mantienen en español, con terminología consistente entre documentos y producto. | Revisión de documentación e interfaz. | Aprobado (A-06). |
| RNF-026 | No se incorporan dependencias sin aprobación explícita. | Revisión de cambios en manifiestos de dependencias. | Aprobado. |

## 5. Escalabilidad

| ID | Requisito | Criterio de verificación | Estado |
|---|---|---|---|
| RNF-027 | El sistema se mantiene como monolito modular, con módulos que puedan evolucionar sin reescribir el resto. | Revisión de límites y dependencias entre módulos. | Aprobado (A-02). |
| RNF-028 | El modelo de datos y las consultas deben sostener el crecimiento de volumen dentro de los umbrales que se aprueben, sin degradación fuera de esos límites. | Pruebas de volumen con los valores de referencia definidos en P-13. | Pendiente (P-13). |
| RNF-029 | Los datos de usuario no dependen de estado exclusivo en memoria del proceso. | Prueba de reinicio del servidor y persistencia de datos. | Pendiente (P-01). |
| RNF-030 | Los módulos deben mantener bajo acoplamiento, de modo que un cambio interno no obligue a modificar las reglas de otro módulo. | Revisión de dependencias y análisis de impacto. | Aprobado (A-02). |

## 6. Accesibilidad

| ID | Requisito | Criterio de verificación | Estado |
|---|---|---|---|
| RNF-031 | La interfaz cumple un estándar de accesibilidad reconocido. | Auditoría con el estándar que se apruebe; propuesta: WCAG 2.1 AA. | Pendiente (P-09). |
| RNF-032 | Todas las funciones, incluido el planificador semanal y el modal de cierre diario, pueden operarse con teclado. | Recorrido completo de flujos sin ratón. | Propuesto. |
| RNF-033 | El foco es visible y el orden de tabulación es lógico. | Revisión visual y de teclado. | Propuesto. |
| RNF-034 | Los controles tienen etiquetas accesibles y los mensajes de error se asocian a sus campos. | Revisión con lector de pantalla y árbol de accesibilidad. | Propuesto. |
| RNF-035 | El contraste de texto y controles es suficiente. | Medición con herramienta de contraste según el estándar aprobado. | Pendiente (P-09). |
| RNF-036 | Las imágenes y elementos no textuales relevantes tienen alternativa textual. | Revisión de contenido y atributos accesibles. | Propuesto. |
| RNF-037 | Los cambios dinámicos importantes se anuncian de forma comprensible. | Pruebas con lector de pantalla en creación, edición y errores. | Propuesto. |

## 7. Diseño responsive

| ID | Requisito | Criterio de verificación | Estado |
|---|---|---|---|
| RNF-038 | La aplicación es exclusivamente web y se adapta a móvil, tableta y escritorio. | Pruebas en anchos representativos. | Aprobado (A-05). |
| RNF-039 | No aparece desplazamiento horizontal no intencional en anchos móviles. | Prueba en ancho mínimo propuesto de 360 px. | Propuesto. |
| RNF-040 | Los controles táctiles tienen un tamaño adecuado para su uso. | Objetivo propuesto: ≥ 44 × 44 px. | Propuesto. |
| RNF-041 | Las vistas de tareas, objetivos, planificador semanal, modal de cierre diario, dashboard y estadísticas son legibles y operables en móvil. | Recorrido de los flujos principales en dispositivo móvil. | Aprobado. |
| RNF-042 | El planificador debe ofrecer una alternativa verificable para mover y redimensionar bloques cuando el arrastre no sea viable en táctil; el mecanismo concreto queda pendiente (P-03). | Prueba de edición del horario en móvil. | Pendiente (P-03). |
| RNF-043 | La interfaz mantiene coherencia visual y funcional entre tamaños de pantalla. | Revisión de diseños y pruebas cruzadas. | Propuesto. |

## 8. Validación de datos

| ID | Requisito | Criterio de verificación | Estado |
|---|---|---|---|
| RNF-044 | Los datos se validan tanto en el cliente como en el servidor, con el servidor como autoridad final. | Pruebas con datos inválidos y peticiones manipuladas. | Aprobado. |
| RNF-045 | Los mensajes de validación son claros, en español y sin exponer detalles internos. | Revisión de formularios y respuestas de error. | Aprobado. |
| RNF-046 | Los datos inválidos se rechazan sin crear registros parciales ni corromper información existente. | Pruebas de fallo en operaciones de creación y edición. | Aprobado. |
| RNF-047 | Los límites de longitud, tamaño y formato se definen antes de implementar cada campo. | Revisión de especificación por módulo. | Pendiente (P-08). |
| RNF-048 | Las fechas y rangos horarios se validan de forma coherente con el modelo temporal aprobado. | Pruebas de rangos inválidos, límites de día y zonas horarias. | Pendiente (P-06). |

## 9. Integridad de la información

| ID | Requisito | Criterio de verificación | Estado |
|---|---|---|---|
| RNF-049 | Las relaciones entre entidades se respaldan con claves foráneas y restricciones de integridad. | Revisión del esquema y pruebas de borrado o actualización. | Aprobado. |
| RNF-050 | Las operaciones que afectan a varias entidades se ejecutan de forma atómica. | Pruebas de fallo parcial y revisión de transacciones. | Aprobado. |
| RNF-051 | No se permiten vínculos entre entidades de usuarios distintos, incluidas tareas, objetivos, programaciones y bloques independientes. | Pruebas cruzadas de tareas, objetivos, programaciones y bloques. | Aprobado. |
| RNF-052 | La eliminación o archivado respeta las relaciones existentes según la política aprobada, incluidas las programaciones y los bloques independientes. | Pruebas de eliminación de tareas, objetivos, programaciones y bloques vinculados. | Pendiente (P-10). |
| RNF-053 | Las operaciones concurrentes no producen pérdida silenciosa de cambios. | Pruebas de edición simultánea; estrategia pendiente. | Pendiente (P-13/P-08). |
| RNF-054 | Los totales y métricas derivadas coinciden con los datos de origen. | Pruebas de consistencia entre listados, dashboard y estadísticas. | Aprobado. |

## 10. Protección de datos entre usuarios

| ID | Requisito | Criterio de verificación | Estado |
|---|---|---|---|
| RNF-055 | Toda consulta de datos de usuario se filtra por el propietario autenticado. | Revisión de consultas y pruebas de aislamiento. | Aprobado (A-04). |
| RNF-056 | Un identificador de recurso ajeno no permite lectura, edición ni eliminación. | Pruebas con identificadores de otro usuario en todos los módulos. | Aprobado. |
| RNF-057 | Las estadísticas y agregados se calculan solo sobre datos del usuario. | Pruebas con dos usuarios con datos distintos. | Aprobado. |
| RNF-058 | Los vínculos tarea–objetivo y tarea–programación solo se permiten dentro del mismo usuario; los bloques independientes no requieren vínculo con tarea. | Pruebas cruzadas de vinculación. | Aprobado. |
| RNF-059 | Las pruebas de aislamiento forman parte de la aceptación de cada módulo. | Evidencia de pruebas por módulo. | Aprobado. |
| RNF-060 | No se comparten datos entre usuarios por caché, logs, respuestas agregadas ni mensajes de error. | Revisión de caché, logs y respuestas. | Aprobado. |

## 11. Operación y observabilidad

| ID | Requisito | Criterio de verificación | Estado |
|---|---|---|---|
| RNF-061 | El sistema registra errores técnicos suficientes para diagnosticar fallos sin incluir datos sensibles. | Revisión de logs y pruebas de error. | Aprobado. |
| RNF-062 | Las migraciones de base de datos son reproducibles y se aplican de forma controlada. | Prueba desde una base limpia. | Aprobado; herramienta pendiente (P-08). |
| RNF-063 | La aplicación puede verificarse mediante un mecanismo de salud cuando se implemente la infraestructura. | Comprobación del endpoint o mecanismo aprobado. | Propuesto. |

## 12. Requisitos complementarios

### 12.1 Confiabilidad

| ID | Requisito | Criterio de verificación | Estado |
|---|---|---|---|
| RNF-064 | Los cambios confirmados por el usuario deben persistir y no perderse silenciosamente ante un fallo del sistema. | Pruebas de fallo después de confirmar una operación, con recarga y reinicio. | Propuesto. |
| RNF-065 | Un fallo en una operación no debe dejar datos parciales ni estados inconsistentes, y debe informarse al usuario. | Pruebas de fallo parcial y revisión de transacciones y mensajes. | Propuesto. |
| RNF-066 | El sistema debe manejar errores recuperables sin bloquear la interfaz ni exponer detalles internos. | Pruebas de error en flujos principales y revisión de mensajes. | Propuesto. |
| RNF-067 | La disponibilidad y la recuperación exigidas deben definirse antes del cierre del MVP. | Revisión de la decisión aprobada y pruebas de recuperación. | Pendiente (P-15). |

### 12.2 Usabilidad

| ID | Requisito | Criterio de verificación | Estado |
|---|---|---|---|
| RNF-068 | Las operaciones de guardado deben confirmarse visualmente al usuario. | Revisión de flujos de creación, edición, movimiento, redimensionamiento y cierre. | Propuesto. |
| RNF-069 | Los estados vacíos, los errores y los resultados sin datos deben explicarse en español de forma comprensible. | Revisión de vistas y pruebas con conjuntos vacíos y errores. | Propuesto. |
| RNF-070 | El sistema debe advertir antes de descartar cambios no guardados. | Pruebas de navegación y cierre con cambios pendientes. | Propuesto. |
| RNF-071 | La navegación y los controles deben mantener patrones consistentes entre módulos. | Revisión de interfaz y recorrido de flujos principales. | Propuesto. |

### 12.3 Compatibilidad

| ID | Requisito | Criterio de verificación | Estado |
|---|---|---|---|
| RNF-072 | El sistema debe funcionar en la matriz de navegadores y versiones que se apruebe para escritorio y móvil. | Pruebas en la matriz aprobada. | Pendiente (P-16). |

### 12.4 Seguridad complementaria

| ID | Requisito | Criterio de verificación | Estado |
|---|---|---|---|
| RNF-073 | Todo el tráfico entre cliente y servidor debe usar conexión cifrada. | Inspección de configuración y pruebas de transporte. | Propuesto. |
| RNF-074 | La sesión debe expirar e invalidarse según la política aprobada, incluido el cierre de sesión. | Pruebas de expiración, cierre e invalidación. | Pendiente (P-01). |
| RNF-075 | Los tokens de recuperación deben almacenarse de forma segura, caducar y ser de un solo uso. | Revisión del almacenamiento y pruebas de reutilización y caducidad. | Pendiente (P-02). |

### 12.5 Privacidad

| ID | Requisito | Criterio de verificación | Estado |
|---|---|---|---|
| RNF-076 | Solo se recopilan los datos personales necesarios para las funcionalidades aprobadas. | Revisión de campos y justificación por módulo. | Propuesto. |
| RNF-077 | Los datos del usuario no deben quedar expuestos en almacenamiento local del navegador más allá de lo necesario para la sesión. | Revisión del almacenamiento del cliente y pruebas de cierre de sesión. | Pendiente (P-01). |

### 12.6 Consistencia temporal

| ID | Requisito | Criterio de verificación | Estado |
|---|---|---|---|
| RNF-078 | Las fechas, zonas horarias y límites diarios y semanales deben tratarse de forma consistente en tareas, programaciones, cierre diario y estadísticas. | Pruebas en cambios de zona horaria y límites de día y semana. | Pendiente (P-06). |
| RNF-079 | La presentación automática del modal de cierre diario no debe ejecutar escrituras ni cambios de estado por sí misma. | Pruebas de apertura automática y verificación de estados sin intervención. | Aprobado (alineado con RF-100 y RF-104). |

### 12.7 Rendimiento del planificador y cierre

| ID | Requisito | Criterio de verificación | Estado |
|---|---|---|---|
| RNF-080 | El panel semanal y el modal de cierre diario deben responder con tiempos aceptables y sin bloquear la interfaz con volúmenes representativos. | Medición con volúmenes de referencia definidos en P-13. | Pendiente (P-13). |

### 12.8 Accesibilidad del planificador y cierre

| ID | Requisito | Criterio de verificación | Estado |
|---|---|---|---|
| RNF-081 | El modal de cierre diario debe gestionar el foco de forma accesible y permitir su operación completa por teclado. | Pruebas con teclado y lector de pantalla. | Pendiente (P-09). |
| RNF-082 | Mover y redimensionar bloques debe tener una alternativa accesible cuando el arrastre no sea viable. | Pruebas de operación por teclado y en táctil. | Pendiente (P-09, P-03). |

## 13. Trazabilidad de decisiones

| Decisión | Requisitos afectados |
|---|---|
| P-01 | RNF-001, RNF-007, RNF-008, RNF-010, RNF-029, RNF-074, RNF-077 |
| P-02 | RNF-075 |
| P-03 | RNF-042, RNF-082 |
| P-06 | RNF-048, RNF-078 |
| P-08 | RNF-047, RNF-053, RNF-062 |
| P-09 | RNF-031, RNF-035, RNF-081, RNF-082 |
| P-10 | RNF-052 |
| P-13 | RNF-013, RNF-014, RNF-015, RNF-017, RNF-018, RNF-019, RNF-023, RNF-028, RNF-053, RNF-080 |
| P-15 | RNF-067 |
| P-16 | RNF-072 |

P-15 y P-16 se incorporan como decisiones pendientes nuevas en este documento. Su registro formal en `09-decisiones-arquitectonicas.md` queda pendiente y no se realizó por la restricción de alcance de esta edición.

## 14. Criterios globales de aceptación no funcional

Antes de cerrar el MVP se deberá demostrar:

1. aislamiento entre al menos dos usuarios con datos propios;
2. validación del servidor ante peticiones manipuladas;
3. ausencia de credenciales y secretos en el repositorio y en logs;
4. operación de los flujos principales con teclado;
5. uso de los flujos principales en un ancho móvil;
6. consistencia entre dashboard, estadísticas y datos de origen;
7. ausencia de errores de integridad en operaciones con vínculos;
8. cumplimiento de los umbrales de rendimiento que se aprueben;
9. persistencia de los cambios confirmados y ausencia de corrupción ante fallos;
10. operación del planificador semanal y del cierre diario en móvil, con teclado y con feedback comprensible;
11. funcionamiento en la matriz de navegadores que se apruebe (P-16);
12. cumplimiento de los criterios de disponibilidad y recuperación que se aprueben (P-15).
