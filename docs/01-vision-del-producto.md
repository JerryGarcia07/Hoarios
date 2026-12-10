# Visión del producto

## 1. Resumen

**Personal Productivity Manager** es una aplicación web responsive para organizar tareas, dar seguimiento a objetivos personales anuales y planificar el uso del tiempo mediante un horario de actividades.

El sistema se concibe como un **monolito modular organizado por capas**, con datos privados por usuario y una interfaz inicial en español.

## 2. Problema que resuelve

Las personas suelen dispersar su planificación entre listas de tareas, hojas de cálculo, calendarios y notas sueltas. Esa dispersión produce problemas frecuentes:

- tareas sin fecha ni contexto que terminan olvidándose;
- objetivos anuales que no se traducen en acciones concretas;
- dificultad para saber qué hacer hoy y qué viene después;
- horarios que no reflejan el trabajo real;
- poca visibilidad sobre avances y pendientes;
- sensación de esfuerzo sin una medición clara.

Personal Productivity Manager reúne esos elementos en un solo lugar, manteniendo separados los conceptos que suelen confundirse: **período de planificación**, **frecuencia de repetición**, **fecha de vencimiento**, **ocurrencia** y **estado de finalización**.

## 3. Propósito

Ofrecer una herramienta personal, clara y confiable que permita:

1. capturar tareas y decidir cuándo trabajarlas;
2. convertir objetivos anuales en un marco de seguimiento;
3. reservar bloques de tiempo en un horario diario y semanal;
4. consultar el estado actual del trabajo y del avance personal;
5. mantener toda la información aislada por usuario.

## 4. Usuarios del sistema

| Actor | Descripción | Necesidad principal |
|---|---|---|
| Visitante | Persona sin sesión iniciada. | Conocer la aplicación, registrarse o iniciar sesión. |
| Usuario registrado | Persona con cuenta propia. | Gestionar únicamente sus tareas, objetivos, actividades y preferencias. |

No se ha aprobado un rol de administrador ni funciones de administración. Cualquier rol adicional queda registrado como decisión pendiente (P-11).

## 5. Objetivo general

Proporcionar una aplicación web que integre la gestión de tareas, el seguimiento de objetivos anuales y la planificación de horarios, con aislamiento estricto de los datos de cada usuario.

## 6. Objetivos específicos

- Permitir que un usuario se registre, inicie sesión y cierre sesión de forma segura.
- Permitir crear, editar, organizar, completar y consultar tareas propias.
- Diferenciar con claridad el período de planificación, la recurrencia, el vencimiento, la ocurrencia y el estado de finalización.
- Permitir registrar objetivos anuales y consultar su avance.
- Permitir crear actividades independientes en el horario y vincularlas opcionalmente a una tarea.
- Ofrecer vistas de día y semana, con edición, movimiento y redimensionamiento de bloques.
- Mostrar un dashboard con la información relevante del día y del avance general.
- Ofrecer estadísticas básicas sobre tareas y objetivos.
- Permitir configurar preferencias personales, incluida la zona horaria cuando se apruebe su modelo.
- Garantizar que ningún usuario pueda leer ni modificar datos de otro.
- Mantener una experiencia usable en dispositivos móviles y de escritorio.

## 7. Beneficios esperados

| Beneficio | Descripción |
|---|---|
| Centralización | Tareas, objetivos y horario en una sola aplicación. |
| Claridad conceptual | Separación explícita entre planificación, repetición y vencimiento. |
| Visibilidad | Dashboard y estadísticas para entender pendientes y avances. |
| Control del tiempo | Bloques de horario editables y persistentes. |
| Privacidad | Cada usuario accede únicamente a sus propios datos. |
| Coherencia | Monolito modular con capas diferenciadas y responsabilidades claras. |
| Accesibilidad | Interfaz operable por teclado y adaptable a distintos tamaños de pantalla, con estándar pendiente de aprobación. |

## 8. Principios rectores

1. **Privacidad por diseño:** toda consulta y operación se limita al usuario autenticado.
2. **Claridad conceptual:** los cinco conceptos temporales se modelan y comunican por separado.
3. **Simplicidad primero:** el MVP resuelve necesidades básicas sin anticipar integraciones complejas.
4. **Modularidad:** cada módulo tiene responsabilidades delimitadas y se comunica mediante interfaces claras.
5. **Web responsive:** la aplicación se diseña exclusivamente para navegador, sin aplicación móvil nativa.
6. **Idioma inicial español:** la interfaz se redacta en español; la extensión a otros idiomas no forma parte del MVP.
7. **Decisiones explícitas:** lo no aprobado se documenta como pendiente, no se implementa por suposición.

## 9. Alcance de alto nivel

El producto se organiza en siete módulos funcionales:

1. Autenticación y usuarios.
2. Gestión de tareas.
3. Objetivos anuales.
4. Planificador de horarios.
5. Dashboard.
6. Estadísticas.
7. Configuración.

El detalle de responsabilidades se encuentra en `07-modulos-del-sistema.md`; el alcance funcional, en `02-alcance-del-proyecto.md`.

## 10. Fuera de alcance

No forman parte del alcance aprobado:

- notificaciones y recordatorios;
- correo electrónico transaccional, salvo que se apruebe para recuperación de contraseña;
- aplicación móvil nativa;
- colaboración, cuentas compartidas o visibilidad entre usuarios;
- integraciones con calendarios externos;
- importación o exportación de datos;
- inteligencia artificial o recomendaciones automáticas;
- roles administrativos;
- despliegue en producción.

## 11. Criterio de éxito del producto

El producto se considerará útil para el MVP cuando un usuario pueda registrarse, iniciar sesión y, sin acceder a datos de otras personas:

1. crear y organizar sus tareas;
2. distinguir claramente cuándo una tarea vence, cuándo está planificada y cómo se repite;
3. registrar y seguir objetivos anuales;
4. crear actividades en su horario y vincularlas opcionalmente a tareas;
5. consultar su dashboard y estadísticas básicas;
6. ajustar sus preferencias.

Los umbrales cuantitativos de rendimiento y capacidad quedan pendientes de aprobación (P-13).

## 12. Relación con las decisiones del proyecto

Las decisiones aprobadas y pendientes se registran en `09-decisiones-arquitectonicas.md`. Este documento no resuelve por sí mismo ninguna decisión técnica pendiente.
