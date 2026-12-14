# Casos de prueba — Registro · Academia sin Humo

**Sistema bajo prueba:** `https://playground.calidadsinhumo.com/registro`
**Historia:** `docs/HU-registro.md` (HU-REG-01, criterios CA1 a CA7)
**Especificación:** `https://playground.calidadsinhumo.com/documentacion`, módulo 1 (REQ-R01 a REQ-R07), consultada el 2026-12-12
**Otras fuentes:** `docs/estrategia-automatizacion.md` §10 · `docs/contrato-api.md` §0 · `reports/bugs-registro.md` (REG-01) · `tests/e2e/registro.spec.ts` (cobertura existente, §6)
**Fecha:** 2026-12-12
**Responsable:** QA dueña del repositorio

> Derivado capa por capa con la skill `derivar-casos-de-hu`. Reglas aplicadas:
> `.agents/rules/criterio-qa.md`. Cada capa fue revisada por la QA antes de pasar a la siguiente.
>
> **Estado:** capas 1 a 5 aprobadas por la QA · revisión con rúbrica hecha el 2026-12-12 (10/12,
> `docs/revision-registro.md`) · correcciones aceptadas aplicadas, sin repuntuar · **firma pendiente**.

**Convenciones de fuente**

| Marca | Significa |
|---|---|
| **HU** | fragmento literal de `docs/HU-registro.md` |
| **DOC** | fragmento literal de la documentación oficial, módulo 1 |
| **Spec** | expectativa documentada (CA o REQ) |
| **Inf.** | inferencia explícita de la HU; no es un requisito textual |
| **QA** | criterio de QA adoptado para esta suite (estrategia §10.6); no es contractual |
| **Obs.** | comportamiento observado con fecha; no es contractual |
| `POR CONFIRMAR` | el resultado depende de una pregunta abierta (sección 3) |
| `SIN CONTEXTO` | falta un dato del equipo o del producto para fijar el nivel |

---

## 1. Contexto

| | Contenido | Origen |
|---|---|---|
| **Objetivo** | HU: «crear mi cuenta con mis datos básicos, para poder iniciar sesión e inscribirme en los cursos» | Spec · HU |
| **Quién lo usa** | HU: «persona interesada en los cursos de la academia» | Spec · HU |
| **Camino feliz** | Completa los cuatro campos con valores válidos y un email no registrado → se crea la cuenta. Ningún CA lo dice textualmente: se infiere del objetivo de la HU. | Inf. · HU (objetivo) · CA1 · CA6 · CA7 |
| **Qué entra** | Nombre completo, email, contraseña y edad, los cuatro obligatorios, con las reglas de CA2 a CA5 y CA7. | Spec · REQ-R01 |
| **Qué sale** | La cuenta creada. HU: «crear mi cuenta con mis datos básicos». | Inf. · HU (objetivo) |
| | El formulario limpio. DOC: «Ningún campo debe conservar datos del registro anterior.» | Spec · REQ-R06 |
| | La pantalla muestra «¡Registro exitoso! Tu cuenta ha sido creada.». Falta identificar su locator en el DOM (estrategia §10.7). | Obs. 2026-12-11 · no contractual |
| | `POST /api/register` → `201 Created` en un alta válida. | Obs. 2026-12-11 · contrato §0 · REG-01 |
| | Tras el alta, los cuatro campos conservan sus valores (defecto conocido REG-01). | Obs. · `reports/bugs-registro.md` |

---

## 2. Reglas

| ID | Regla (una condición comprobable) | CA | REQ | Fragmento literal | Tipo |
|---|---|---|---|---|---|
| RG-01 | El formulario pide el nombre completo | CA1 | REQ-R01 | HU: «El formulario pide nombre completo, email, contraseña y edad.» | documentada |
| RG-02 | El formulario pide el email | CA1 | REQ-R01 | ídem | documentada |
| RG-03 | El formulario pide la contraseña | CA1 | REQ-R01 | ídem | documentada |
| RG-04 | El formulario pide la edad | CA1 | REQ-R01 | ídem | documentada |
| RG-05 | Sin nombre, no hay alta | CA1 | REQ-R01 | HU: «Los cuatro campos son obligatorios.» | documentada |
| RG-06 | Sin email, no hay alta | CA1 | REQ-R01 | ídem | documentada |
| RG-07 | Sin contraseña, no hay alta | CA1 | REQ-R01 | ídem | documentada |
| RG-08 | Sin edad, no hay alta | CA1 | REQ-R01 | ídem | documentada |
| RG-09 | El nombre tiene una longitud mínima de 2. Si 2 está incluido: `POR CONFIRMAR` (P-01). | CA2 | REQ-R02 | HU: «El nombre debe tener entre 2 y 50 caracteres.» | documentada |
| RG-10 | El nombre tiene una longitud máxima de 50. Si 50 está incluido: `POR CONFIRMAR` (P-01). | CA2 | REQ-R02 | ídem | documentada |
| RG-11 | El email contiene un `@` | CA3 | REQ-R03 | HU: «debe contener un `@` seguido de un dominio con punto» | documentada |
| RG-12 | Después del `@` hay un dominio | CA3 | REQ-R03 | ídem · DOC: «Emails como `usuario@` o `usuario` no son válidos.» | documentada |
| RG-13 | El dominio contiene un punto | CA3 | REQ-R03 | HU: «seguido de un dominio con punto» | documentada |
| RG-14 | La contraseña tiene 8 caracteres o más | CA4 | REQ-R04 | HU: «La contraseña debe tener entre 8 y 64 caracteres (inclusive).» · DOC: «Una contraseña de 7 caracteres debe ser rechazada.» | documentada |
| RG-15 | La contraseña tiene 64 caracteres o menos | CA4 | REQ-R04 | HU: ídem · DOC: «Una de 65 también.» | documentada |
| RG-16 | La edad es 16 o más | CA5 | REQ-R05 | HU: «La edad debe estar entre 16 y 99 (inclusive).» | documentada |
| RG-17 | La edad es 99 o menos | CA5 | REQ-R05 | ídem | documentada |
| RG-18 | Con los cuatro campos válidos y un email no registrado, el registro se completa | CA1 · CA6 · CA7 | REQ-R01 · REQ-R06 · REQ-R07 | HU (objetivo): «crear mi cuenta con mis datos básicos» · CA6 lo presupone: «Tras un registro exitoso» | **inferida de la HU** · no es requisito textual |
| RG-19 | Tras el alta, el campo nombre queda vacío | CA6 | REQ-R06 | HU: «el formulario se limpia completamente.» · DOC: «Ningún campo debe conservar datos del registro anterior.» | documentada |
| RG-20 | Tras el alta, el campo email queda vacío | CA6 | REQ-R06 | ídem | documentada |
| RG-21 | Tras el alta, el campo contraseña queda vacío | CA6 | REQ-R06 | ídem | documentada |
| RG-22 | Tras el alta, el campo edad queda vacío | CA6 | REQ-R06 | ídem | documentada |
| RG-23 | Un email que ya existe en el sistema no se puede registrar | CA7 | REQ-R07 | HU: «No se puede registrar un email que ya existe en el sistema.» | documentada |

**Fuera de alcance:** que una cuenta creada permita iniciar sesión. Es la motivación de la HU, no un criterio de aceptación de Registro.

### Lo que no es regla de la spec

| Dato | Clase | Fuente | Toca a |
|---|---|---|---|
| `POST /api/register` → `201 Created` en un alta válida | Obs. 2026-12-11 | contrato §0 · REG-01 | RG-18 |
| «¡Registro exitoso! Tu cuenta ha sido creada.» | Obs. 2026-12-11; locator pendiente | precisión de la QA, capa 1 | RG-18 |
| Payload `name` / `email` / `password` / `age`, todos como string | Obs. 2026-12-11 | contrato §0 | RG-05…RG-17 por API |
| Rechazo por API = status `4xx` | QA, no contractual. Condición necesaria, no suficiente para atribuir el rechazo a una validación concreta (5.0) | estrategia §10.6 | RG-05…RG-17 · RG-23 por API |
| Que la API aplique las reglas del formulario | La spec no lo establece: hipótesis `POR CONFIRMAR` → P-10 | estrategia §10.6 · contrato §0 | todas las reglas verificadas por API |
| Cuerpo y códigos de las respuestas de error | `SIN FUENTE` (no observados) | contrato §0 | atribución de los rechazos por API → P-13 |
| Tras el alta, los cuatro campos conservan sus valores | Obs. · defecto conocido REG-01 | `reports/bugs-registro.md` | RG-19…RG-22 |

---

## 3. Preguntas abiertas

> Las catorce preguntas quedan registradas para producto. Ninguna tiene respuesta todavía. P-14 se agregó el 2026-12-13.

| ID | Pregunta | Fragmento que la origina | Qué deja sin resolver | Reglas afectadas |
|---|---|---|---|---|
| P-01 | ¿Los extremos 2 y 50 están incluidos en el rango válido del nombre? | HU: «El nombre debe tener entre 2 y 50 caracteres.» CA4 y CA5 dicen «(inclusive)»; CA2 no lo dice. | El resultado de los casos con 2 y con 50 caracteres | RG-09 · RG-10 |
| P-02 | ¿Qué cuenta como «carácter» en el nombre: espacios, tildes, ñ, otros alfabetos? | HU: «entre 2 y 50 caracteres» | Cómo armar un nombre de longitud exacta N sin que el dato cambie el resultado | RG-09 · RG-10 |
| P-03 | ¿«Nombre completo» exige más de una palabra, o un nombre de una sola palabra es válido? | HU: «El formulario pide nombre completo» | Si un nombre como `Ana` se acepta | RG-01 · RG-09 |
| P-04 | ¿Un campo con solo espacios cuenta como completo? ¿Se recortan los espacios de los extremos antes de validar y medir la longitud? | HU: «Los cuatro campos son obligatorios.» | El resultado de los campos con solo espacios, y la longitud de un nombre con espacios en los extremos | RG-05…RG-10 |
| P-05 | ¿Dónde tiene que estar el punto del dominio? ¿Son válidos `a@.com` o `a@dominio.`? | HU: «seguido de un dominio con punto» | El resultado de los emails con el punto al inicio o al final del dominio | RG-12 · RG-13 |
| P-06 | ¿Hay reglas para lo que va antes del `@`? ¿Es válido `@dominio.com`? ¿Y un email con dos `@`? | HU: «debe contener un `@` seguido de un dominio con punto» | El resultado de un email sin parte local o con más de un `@` | RG-11 · RG-12 |
| P-07 | ¿La edad tiene que ser un número entero? ¿Qué pasa con `16.5` o con un texto no numérico? | HU: «La edad debe estar entre 16 y 99 (inclusive).» | El resultado de una edad no entera o no numérica. Que `age` viaje como string es Obs., no una regla. | RG-16 · RG-17 |
| P-08 | ¿La comparación del email duplicado distingue mayúsculas? | HU: «No se puede registrar un email que ya existe en el sistema.» | El resultado de un duplicado que difiere solo en mayúsculas | RG-18 · RG-23 |
| P-09 | En la UI, ¿qué señal observable indica que un alta fue rechazada? | Notas del equipo: «Los textos de los mensajes de error todavía no están definidos por producto.» | El resultado esperado por UI de los rechazos. Para RG-23, en la misma sesión, hay una señal **observada** el 2026-12-13 (`register-email-error`, Obs., no contractual); su texto sigue sin definir. Para RG-05…RG-17, la señal y su locator siguen pendientes (estrategia §10.7). | RG-05…RG-17 · RG-23 |
| P-10 | ¿La API tiene que aplicar las mismas validaciones que el formulario? | `SIN FRAGMENTO` en la HU. Origen: ausencia señalada en estrategia §10.6: «la especificación **no establece** que `POST /api/register` aplique las mismas validaciones que la UI» | Si un `2xx` ante datos inválidos es un bug o un hallazgo sin fuente | RG-05…RG-17 · RG-23 por API |
| P-11 | Tras un alta rechazada, ¿el formulario conserva los datos o se limpia? | HU: «Tras un registro exitoso, el formulario se limpia completamente.» | El estado del formulario después de un rechazo | RG-19…RG-22 (por contraste) |
| P-12 | ¿La contraseña tiene requisitos de composición además de la longitud de REQ-R04? | HU: «La contraseña debe tener entre 8 y 64 caracteres (inclusive).» | Si una contraseña de longitud válida puede rechazarse por su composición. No bloquea los casos: el resultado sale de la longitud; solo condiciona la elección del dato. | RG-14 · RG-15 |
| P-13 | En un rechazo por API, ¿qué evidencia identifica la validación que lo causó (cuerpo de error, código concreto)? | `SIN FRAGMENTO` en la HU. Origen: contrato §0, fila «Respuestas de error»: «SIN FUENTE (no observadas)» | Si un `4xx` se debe a la regla que prueba el caso o a otra causa | CP-02 · CP-06 · CP-09 · CP-13 · CP-14 · CP-19 · CP-22 |
| P-14 | ¿«El sistema» de REQ-R07 es global o por sesión? ¿Un email registrado en una sesión tiene que rechazarse en otra? | HU: «No se puede registrar un email que ya existe en el sistema.» | Si aceptar un duplicado entre sesiones distintas es un bug. **Obs. 2026-12-13:** entre sesiones distintas → `201`; en la misma sesión (`ash_session`) → `422`. **QA:** `AMBIGÜEDAD_DE_LA_FUENTE`, no se reporta como bug hasta la respuesta (estrategia §10.4) | RG-23 · CP-10 · CP-11 |

---

## 4. Riesgos

> De dónde sale cada nivel: las notas del equipo de `HU-registro.md` y el Riesgo firmado en
> estrategia §10.3 y §10.4. Riesgo 3 = ALTO; Riesgo 2 = MEDIO. Sin fuente, el nivel queda `SIN CONTEXTO`.

### 4.1 Riesgos del producto

| ID | Qué puede salir mal | Daño concreto | Nivel | Fuente del nivel | Reglas |
|---|---|---|---|---|---|
| R-01 | Un alta con los cuatro campos válidos y un email nuevo no se completa | Nota del equipo: «si falla, nadie llega al login ni a los cursos.» | **ALTO** | Nota del equipo · §10.4 R1 | RG-18 |
| R-02 | Se acepta un alta con un campo obligatorio vacío | Se crea una cuenta con un dato faltante. §10.3: «se crean cuentas corruptas» | **ALTO** | §10.3 · §10.4 R2. La automatización priorizada solo cubre `name`. | RG-05…RG-08 |
| R-03a | **Límite mínimo:** se acepta una contraseña de 7 caracteres o se rechaza una de 8 | Una contraseña demasiado corta deja la cuenta menos protegida. §10.4: «la longitud mínima protege la cuenta (seguridad)». Si se rechaza la de 8, una persona con un dato válido no puede registrarse. | **ALTO** | §10.4 R5 | RG-14 |
| R-03b | **Límite máximo:** se acepta una contraseña de 65 caracteres o se rechaza una de 64 | Incumplimiento de REQ-R04. Más allá de eso, el daño es `SIN CONTEXTO`: falta saber qué consecuencia tiene una contraseña de más de 64 caracteres. Si se rechaza la de 64, una persona con un dato válido no puede registrarse. | **ALTO** | §10.4 R5 (se conserva el nivel firmado) | RG-15 |
| R-04 | Se registra un email que ya existe | §10.4: «dos cuentas con el mismo email dejan datos y acceso en conflicto» | **ALTO** | §10.4 R8 | RG-23 |
| R-05 | Tras el alta, el formulario conserva los datos. **Ya ocurre** (REG-01). | Se incumple DOC: «Ningún campo debe conservar datos del registro anterior.» REG-01 observa que se conservan los cuatro campos, «incluida la contraseña enmascarada». | **MEDIO** | §10.4 R7 · REG-01, severidad propuesta «Media» | RG-19…RG-22 |
| R-06 | Se acepta un email sin `@`, sin dominio o con un dominio sin punto | Un email inválido puede dificultar la recuperación de la cuenta. No hay evidencia sobre el uso normal de la cuenta. | **MEDIO** | §10.4 R4 | RG-11…RG-13 |
| R-07 | Se acepta una edad de 15 o de 100, o se rechaza 16 o 99 | El dato queda fuera de regla (§10.4) | **MEDIO** | §10.4 R6 | RG-16 · RG-17 |
| R-08 | El nombre se acepta o se rechaza mal cerca de 2 y de 50 | El dato queda fuera de regla (§10.4). Qué es «mal» depende de P-01. | **MEDIO** | §10.4 R3 | RG-09 · RG-10 |
| R-09 | La API acepta datos que el formulario rechaza | Se crean cuentas con datos inválidos sin pasar por la UI | `SIN CONTEXTO` — falta P-10. Sin esa respuesta, la QA decide si es bug o hallazgo (§10.6). | — | RG-05…RG-17 · RG-23 por API |
| R-10 | Un rechazo en la UI no muestra una señal comprobable | La persona no sabe por qué no se creó su cuenta | `SIN CONTEXTO` — falta P-09 y saber si producto definirá los mensajes antes de la versión. Para RG-23 en la misma sesión hay señal observada (Obs. 2026-12-13); para RG-05…RG-17, no | — | RG-05…RG-17 · RG-23 por UI |

### 4.2 Riesgos de la prueba

| ID | Qué puede salir mal | Daño concreto | Nivel | Dato que falta / fuente |
|---|---|---|---|---|
| R-11 | Un rechazo por API se atribuye a la regla probada cuando se debe a otra causa (por ejemplo, un email duplicado) | Falso verde en R2, R4, R5 y R6 | Mitigado parcialmente | §10.6: emails ficticios únicos por ejecución, también en los emails inválidos de CP-13 a CP-18 y CP-32. Sin cuerpo ni códigos de error, el `4xx` no identifica la validación: P-13 (5.0). |
| R-12 | Una contraseña de 8 o de 64 caracteres se rechaza por una regla de composición no documentada | Falso rojo en el extremo válido de R5 | `SIN CONTEXTO` | P-12 |
| R-13 | Las cuentas de prueba se acumulan en el playground | El entorno arrastra datos de ejecuciones anteriores | `SIN CONTEXTO` | §10.2: «Qué datos se pueden resetear o borrar después: SIN CONTEXTO» |
| R-14 | Los locators del formulario se rompen | Los tests E2E e integrados fallan sin que haya un defecto | `SIN CONTEXTO` — la nota «el diseño del formulario no se va a tocar» dice que no hay cambios de diseño previstos, pero no garantiza que los locators sean estables. Estabilidad sigue en `SIN CONTEXTO` (§10.4). | Nota del equipo · §10.2 |
| R-15 | P-01 a P-12 siguen sin respuesta cuando sale la versión | R3 sigue fuera de la suite y sus casos quedan `POR CONFIRMAR` | `SIN CONTEXTO` — falta la fecha de la versión y el plazo de respuesta de producto. Nota: «Producto quiere salir con esto en la próxima versión» | Nota del equipo |

---

## 5. Casos

> Numerados por riesgo. **Datos base (DB):** nombre `Ana Perez` · email `<único>@example.com` ·
> contraseña `pepito123` (Obs., contrato §0) · edad `25`. Cada caso cambia un solo dato respecto de DB.
>
> `<único>` = identificador generado en cada ejecución (estrategia §10.2).
> PE = partición de equivalencia · VL = valores límite.
>
> **Canal:** `API`, `E2E` e `Integrado` = seleccionados en la primera tanda (§7). `UI manual` = no
> seleccionados; se ejecutan a mano en el formulario (decisión de la QA, 2026-12-12). No amplían el
> backlog firmado.
>
> El `201` de la tabla fue **observado en un alta válida con datos como los de DB** (contrato §0,
> REG-01), **no en los valores límite**. Para CP-07, CP-08, CP-20 y CP-21 es la señal de referencia,
> no un resultado ya visto con esos valores.

### 5.0 Cómo se lee un caso por API

1. **Regla funcional (Spec):** sale del CA y del REQ, que describen el **formulario**.
2. **Hipótesis de aplicación:** que `POST /api/register` aplique esa misma regla no lo establece la
   spec (estrategia §10.6). Queda `POR CONFIRMAR` → P-10 en cada caso por API.
3. **Evidencia:** el `4xx` es el criterio de QA de §10.6 y es **condición necesaria, no suficiente**.
   No hay cuerpo ni códigos de error definidos ni observados (contrato §0), así que un `4xx` no
   demuestra que el rechazo se deba a la validación que prueba el caso → P-13. Reducen la ambigüedad,
   sin resolverla: un solo dato cambia respecto de DB, el email es único y, en R5 y R6, el valor
   límite válido se prueba junto al inválido.

### 5.1 Riesgo ALTO

| # | Caso | Canal | Datos | Resultado esperado | Fuente (CA · REQ · fragmento) | Técnica | Riesgo |
|---|---|---|---|---|---|---|---|
| CP-01 | Alta con los cuatro campos válidos y un email nuevo | E2E | DB | **Inf. (HU):** el registro se completa; no es requisito textual (RG-18). **Obs.:** se muestra «¡Registro exitoso! Tu cuenta ha sido creada.» (locator pendiente) y la API responde `201`. No verifica la limpieza del formulario: eso es CP-12. | CA1 · CA6 · CA7 · REQ-R01 · REQ-R06 · REQ-R07 · HU: «crear mi cuenta con mis datos básicos» · «Tras un registro exitoso» · «No se puede registrar un email que ya existe en el sistema.» | PE, clase válida | R-01 |
| CP-02 | Alta sin el campo `name` | API | DB sin la clave `name` (§10.6) | **Regla (Spec):** sin nombre no hay alta. **API:** que el endpoint aplique la regla, y que la clave ausente equivalga al campo vacío, `POR CONFIRMAR` → P-10. **QA:** `4xx`, sin atribuirlo por sí solo a la regla (5.0). | CA1 · REQ-R01 · HU: «Los cuatro campos son obligatorios.» | PE, clase inválida (campo ausente) | R-02 |
| CP-03 | Alta con el email vacío | UI manual | DB con email vacío | **Spec:** no hay alta. **Señal en la UI:** `POR CONFIRMAR` → P-09; locator pendiente (§10.7). | ídem | PE, clase inválida | R-02 |
| CP-04 | Alta con la contraseña vacía | UI manual | DB con contraseña vacía | **Spec:** no hay alta. **Señal en la UI:** `POR CONFIRMAR` → P-09; locator pendiente (§10.7). | ídem | PE, clase inválida | R-02 |
| CP-05 | Alta con la edad vacía | UI manual | DB con edad vacía | **Spec:** no hay alta. **Señal en la UI:** `POR CONFIRMAR` → P-09; locator pendiente (§10.7). | ídem | PE, clase inválida | R-02 |
| CP-06 | Contraseña de 7 caracteres | API | `abc1234` | **Regla (Spec):** no hay alta. **API:** aplicación por el endpoint `POR CONFIRMAR` → P-10. **QA:** `4xx`, sin atribuirlo por sí solo a la longitud (5.0). | CA4 · REQ-R04 · DOC: «Una contraseña de 7 caracteres debe ser rechazada.» | VL, mínimo − 1 | R-03a |
| CP-07 | Contraseña de 8 caracteres | API | `abcd1234` | **Regla (Spec):** 8 está dentro del rango (inclusive); la longitud no impide el alta. **Alta completa:** Inf. (HU), RG-18. **API:** aplicación por el endpoint `POR CONFIRMAR` → P-10. **Obs. de referencia:** `201` visto en un alta válida, no con este valor. | CA4 · REQ-R04 · HU: «La contraseña debe tener entre 8 y 64 caracteres (inclusive).» | VL, mínimo | R-03a |
| CP-08 | Contraseña de 64 caracteres | API | `abcdefgh12345678abcdefgh12345678abcdefgh12345678abcdefgh12345678` (64) | **Regla (Spec):** 64 está dentro del rango (inclusive); la longitud no impide el alta. **Alta completa:** Inf. (HU), RG-18. **API:** aplicación por el endpoint `POR CONFIRMAR` → P-10. **Obs. de referencia:** `201` visto en un alta válida, no con este valor. | ídem | VL, máximo | R-03b |
| CP-09 | Contraseña de 65 caracteres | API | `abcdefgh12345678abcdefgh12345678abcdefgh12345678abcdefgh123456789` (65) | **Regla (Spec):** no hay alta. **API:** aplicación por el endpoint `POR CONFIRMAR` → P-10. **QA:** `4xx`, sin atribuirlo por sí solo a la longitud (5.0). | CA4 · REQ-R04 · DOC: «Una de 65 también.» | VL, máximo + 1 | R-03b |
| CP-10 | Alta con un email que ya existe | Integrado | email de un alta previa creada por API **en la misma sesión** que la UI (`ash_session` compartida; **QA**, 2026-12-13) | **Spec:** no hay una segunda alta. **Obs. 2026-12-13, misma sesión:** la UI muestra `register-email-error` y `POST /api/register` → `422`; el texto no es contractual (P-09). **QA:** `4xx` como criterio complementario (estrategia §10.6). **Entre sesiones distintas:** `POR CONFIRMAR` → P-14 (Obs. 2026-12-13: se acepta con `201`). | CA7 · REQ-R07 · HU: «No se puede registrar un email que ya existe en el sistema.» | PE, clase inválida | R-04 |
| CP-11 | Email que ya existe, escrito con otras mayúsculas | UI manual | `<Único>@Example.com` sobre un alta previa en minúsculas | `POR CONFIRMAR` → P-08 | ídem | PE | R-04 |

### 5.2 Riesgo MEDIO

| # | Caso | Canal | Datos | Resultado esperado | Fuente (CA · REQ · fragmento) | Técnica | Riesgo |
|---|---|---|---|---|---|---|---|
| CP-12 | Después de un alta exitosa, los cuatro campos quedan vacíos | E2E | DB | **Spec:** nombre, email, contraseña y edad quedan vacíos. **Obs.:** los cuatro conservan su valor (**defecto conocido REG-01**). | CA6 · REQ-R06 · HU: «el formulario se limpia completamente.» · DOC: «Ningún campo debe conservar datos del registro anterior.» | PE, clase válida (estado posterior) | R-05 |
| CP-13 | Email sin `@` | API | `usuario-<único>` (conserva la clase de `usuario`) | **Regla (Spec):** no hay alta. **API:** aplicación por el endpoint `POR CONFIRMAR` → P-10. **QA:** `4xx`, sin atribuirlo por sí solo al formato (5.0). | CA3 · REQ-R03 · DOC: «Emails como `usuario@` o `usuario` no son válidos.» | PE, clase inválida | R-06 |
| CP-14 | Email sin dominio | API | `usuario-<único>@` (conserva la clase de `usuario@`) | **Regla (Spec):** no hay alta. **API:** aplicación por el endpoint `POR CONFIRMAR` → P-10. **QA:** `4xx`, sin atribuirlo por sí solo al formato (5.0). | ídem | PE, clase inválida | R-06 |
| CP-15 | Email con un dominio sin punto | UI manual | `usuario-<único>@dominio` | **Spec:** no hay alta. **Señal en la UI:** `POR CONFIRMAR` → P-09; locator pendiente (§10.7). | CA3 · REQ-R03 · HU: «seguido de un dominio con punto» | PE, clase inválida | R-06 |
| CP-16 | Email con el punto al inicio del dominio | UI manual | `usuario-<único>@.com` | `POR CONFIRMAR` → P-05 | ídem | PE | R-06 |
| CP-17 | Email con el punto al final del dominio | UI manual | `usuario-<único>@dominio.` | `POR CONFIRMAR` → P-05 | ídem | PE | R-06 |
| CP-18 | Email sin nada antes del `@` | UI manual | `@dominio-<único>.com` | `POR CONFIRMAR` → P-06 | CA3 · REQ-R03 · HU: «debe contener un `@` seguido de un dominio con punto» | PE | R-06 |
| CP-19 | Edad 15 | API | `"15"` | **Regla (Spec):** no hay alta. **API:** aplicación por el endpoint `POR CONFIRMAR` → P-10. **QA:** `4xx`, sin atribuirlo por sí solo a la edad (5.0). | CA5 · REQ-R05 · HU: «La edad debe estar entre 16 y 99 (inclusive).» | VL, mínimo − 1 | R-07 |
| CP-20 | Edad 16 | API | `"16"` | **Regla (Spec):** 16 está dentro del rango (inclusive); la edad no impide el alta. **Alta completa:** Inf. (HU), RG-18. **API:** aplicación por el endpoint `POR CONFIRMAR` → P-10. **Obs. de referencia:** `201` visto en un alta válida, no con este valor. | ídem | VL, mínimo | R-07 |
| CP-21 | Edad 99 | API | `"99"` | **Regla (Spec):** 99 está dentro del rango (inclusive); la edad no impide el alta. **Alta completa:** Inf. (HU), RG-18. **API:** aplicación por el endpoint `POR CONFIRMAR` → P-10. **Obs. de referencia:** `201` visto en un alta válida, no con este valor. | ídem | VL, máximo | R-07 |
| CP-22 | Edad 100 | API | `"100"` | **Regla (Spec):** no hay alta. **API:** aplicación por el endpoint `POR CONFIRMAR` → P-10. **QA:** `4xx`, sin atribuirlo por sí solo a la edad (5.0). | ídem | VL, máximo + 1 | R-07 |
| CP-23 | Edad no entera | UI manual | `16.5` | `POR CONFIRMAR` → P-07 | ídem | PE | R-07 |
| CP-24 | Nombre de 1 carácter | UI manual | `A` | **Spec:** no hay alta. Queda fuera del rango con cualquier lectura de «entre». **Señal en la UI:** `POR CONFIRMAR` → P-09. | CA2 · REQ-R02 · HU: «El nombre debe tener entre 2 y 50 caracteres.» | VL | R-08 |
| CP-25 | Nombre de 2 caracteres | UI manual | `Al` | `POR CONFIRMAR` → P-01. **Aceptación como nombre completo** (una sola palabra): `POR CONFIRMAR` → P-03. | ídem | VL | R-08 |
| CP-26 | Nombre de 3 caracteres | UI manual | `Ana` | **Spec, longitud:** dentro del rango con cualquier lectura. **Aceptación como nombre completo** (una sola palabra): `POR CONFIRMAR` → P-03. | ídem · HU: «El formulario pide nombre completo» | VL | R-08 |
| CP-27 | Nombre de 49 caracteres | UI manual | `AbcdefghijAbcdefghijAbcdefghijAbcdefghijabcdefghi` (49, una sola palabra) | **Spec, longitud:** dentro del rango con cualquier lectura. **Aceptación como nombre completo** (una sola palabra): `POR CONFIRMAR` → P-03. | ídem | VL | R-08 |
| CP-28 | Nombre de 50 caracteres | UI manual | `AbcdefghijAbcdefghijAbcdefghijAbcdefghijabcdefghij` (50, una sola palabra) | `POR CONFIRMAR` → P-01. **Aceptación como nombre completo** (una sola palabra): `POR CONFIRMAR` → P-03. | CA2 · REQ-R02 · HU: «El nombre debe tener entre 2 y 50 caracteres.» | VL | R-08 |
| CP-29 | Nombre de 51 caracteres | UI manual | `AbcdefghijAbcdefghijAbcdefghijAbcdefghijabcdefghijk` (51, una sola palabra) | **Spec:** no hay alta. Queda fuera del rango con cualquier lectura. **Señal en la UI:** `POR CONFIRMAR` → P-09. | ídem | VL | R-08 |

### 5.3 Casos adicionales — pendientes o fuera de alcance

> Salen de «Qué falta» de la revisión (`docs/revision-registro.md`). No amplían el backlog firmado.

| # | Caso | Canal | Datos | Resultado esperado | Fuente (CA · REQ · fragmento) | Riesgo | Estado | Justificación |
|---|---|---|---|---|---|---|---|---|
| CP-30 | Alta con el nombre vacío | UI manual | DB con nombre vacío | **Spec:** no hay alta. **Señal en la UI:** `POR CONFIRMAR` → P-09. | CA1 · REQ-R01 · HU: «Los cuatro campos son obligatorios.» | R-02 | Pendiente | CP-02 prueba la clave ausente por API; desde el formulario, «sin nombre» es el campo vacío. La señal de rechazo sigue sin definir (P-09). |
| CP-31 | Edad no numérica | UI manual | `veinte` | `POR CONFIRMAR` → P-07 | CA5 · REQ-R05 · HU: «La edad debe estar entre 16 y 99 (inclusive).» | R-07 | Pendiente | P-07 pregunta por un texto no numérico y no tenía caso. Sin resultado hasta que se responda. |
| CP-32 | Email con dos `@` | UI manual | `usuario-<único>@dominio@example.com` | `POR CONFIRMAR` → P-06 | CA3 · REQ-R03 · HU: «debe contener un `@` seguido de un dominio con punto» | R-06 | Pendiente | P-06 pregunta por dos `@`; CP-18 solo cubre la parte local vacía. |
| FA-01 | Validación por la UI de los valores de CP-02, CP-06 a CP-09, CP-13, CP-14 y CP-19 a CP-22 | UI | — | — | CA1 · CA3 · CA4 · CA5 · REQ-R01 · REQ-R03 a REQ-R05 | R-02 · R-03a · R-03b · R-06 · R-07 | Fuera de alcance | Estrategia §10.5: «Ninguna regla se verifica en dos capas.» §10.8: «que la UI valide por sí sola R2 a R6 (se prueban solo por API)». Esos casos están seleccionados por API. |

**Sin caso propio:**
- R-09 y R-10 son transversales: condicionan el resultado de todos los casos por API y de todos los rechazos por UI.
- P-10 y P-13 son transversales a los casos por API (5.0).
- P-04 y P-11 no tienen caso porque no hay resultado esperado que derivar.

**Elección de datos:**
- Las contraseñas usan letras y dígitos para no depender de P-12.
- Los nombres usan solo letras, sin espacios ni tildes, para no depender de P-02 ni de P-04.
- Los datos largos (CP-08, CP-09, CP-27 a CP-29) van literales, con su longitud entre paréntesis.
- Todos los emails inválidos llevan `<único>` (CP-13 a CP-18, CP-32), para que un rechazo no se confunda con un duplicado (R-11).

---

## 6. Cobertura por criterio de aceptación

| CA | Cobertura existente | Cobertura nueva (este documento) | Nota |
|---|---|---|---|
| CA1 | `tests/e2e/registro.spec.ts` › «completo: los cinco controles del registro»: comprueba que nombre, email, contraseña, edad y el botón de crear cuenta están visibles (RG-01 a RG-04). | CP-02 · CP-03 · CP-04 · CP-05 · CP-30 (pendiente) | El test existente cubre la presencia de los campos, no su obligatoriedad. Es el test del page object (C14), no una fila del backlog firmado. No se ejecutó en esta corrección. |
| CA2 | — | CP-24 a CP-29 | CP-25 y CP-28 `POR CONFIRMAR` (P-01) · CP-25 a CP-28 condicionados por P-03 |
| CA3 | — | CP-13 a CP-18 · CP-32 (pendiente) | CP-16 y CP-17 dependen de P-05 · CP-18 y CP-32 dependen de P-06 |
| CA4 | — | CP-06 a CP-09 | Solo por API; por UI, FA-01 (fuera de alcance) |
| CA5 | — | CP-19 a CP-23 · CP-31 (pendiente) | CP-23 y CP-31 dependen de P-07 |
| CA6 | — | CP-01 · CP-12 | CP-12 = REG-01 |
| CA7 | — | CP-10 · CP-11 · CP-01 (email nuevo) | CP-11 depende de P-08 · CP-10 cubre solo la misma sesión; entre sesiones, P-14 |

---

## 7. Selección para automatización — primera tanda

> Traslada las decisiones firmadas en estrategia §10.4, §10.5 y §10.8. Ninguna regla se verifica en
> dos capas.

| Fila del backlog | Casos | Capa | Test | Decisión firmada | Condición antes de implementar |
|---|---|---|---|---|---|
| R1 | CP-01 | E2E | test independiente | AUTOMATIZAR DESPUÉS DE | mapear en el DOM la confirmación del alta |
| R7 | CP-12 | E2E | test independiente de CP-01 | AUTOMATIZAR DESPUÉS DE | reproducir REG-01 con Playwright; solo entonces se marca `test.fail()` vinculado a REG-01 |
| R2 | CP-02 | API | grupo API 1 · 1 variante | AUTOMATIZAR YA | — |
| R4 | CP-13 · CP-14 | API | grupo API 2 · 2 variantes | AUTOMATIZAR YA | — |
| R5 | CP-06 · CP-07 · CP-08 · CP-09 | API | grupo API 3 · 4 variantes | AUTOMATIZAR YA | — |
| R6 | CP-19 · CP-20 · CP-21 · CP-22 | API | grupo API 4 · 4 variantes | AUTOMATIZAR YA | — |
| R8 | CP-10 | Integrado: alta previa por API, intento por UI, en la misma sesión | test independiente | AUTOMATIZAR YA (2026-12-13; alcance: misma sesión; antes: AUTOMATIZAR DESPUÉS DE) | cumplida el 2026-12-13: señal de rechazo mapeada en el DOM real (`register-email-error`). Entre sesiones: P-14 |

**Tests de API:** cuatro grupos, uno por fila del backlog (R2, R4, R5, R6). Cada variante se ejecuta
como un test propio con su resultado individual: **11 tests de API ejecutables** en total. Un fallo
en una variante no oculta el resultado de las demás.

**Lectura de los resultados de API:** un `4xx` cumple el criterio de §10.6, pero no demuestra que el
rechazo se deba a la regla que prueba cada variante (5.0 · P-13), ni que el endpoint tenga que
aplicarla (P-10). Los tests no afirman más que eso.

**Documentados, pero fuera de la primera tanda** (decisión de la QA, 2026-12-12: no amplían el backlog firmado):

| Casos | Canal | Por qué |
|---|---|---|
| CP-24 a CP-29 | UI manual | R3 queda fuera de la automatización hasta que se responda P-01 (§10.8) |
| CP-03 · CP-04 · CP-05 · CP-11 · CP-15 a CP-18 · CP-23 | UI manual | no están en el backlog firmado. Si entran, se priorizan con `priorizar-automatizacion`. |
| CP-30 · CP-31 · CP-32 | UI manual | pendientes (5.3) |
| FA-01 | — | fuera de alcance (5.3 · §10.8) |

---

## 8. Pendientes

### 8.1 Decisiones abiertas de la QA

- **Inconsistencia en §10.4.** La justificación de R4 dice «el dato queda fuera de regla, pero la cuenta se puede usar». Eso contradice el ajuste de R-06. No se modificó §10.4.
- **Antes de implementar** (estrategia §10.7):
  - mapear el locator de la confirmación del alta;
  - ~~mapear el locator de la señal de rechazo~~: cumplido para R8 el 2026-12-13 (`register-email-error`, duplicado en la misma sesión). Para RG-05…RG-17 no se mapeó (P-09);
  - reproducir REG-01 con Playwright.

### 8.2 Criterio de terminado de la skill

| Check | Estado |
|---|---|
| Cada criterio de aceptación tiene al menos un caso | cumplido (sección 6) |
| Cada caso cita criterio, requerimiento y fragmento literal | cumplido · los fragmentos salen de la HU o de la DOC |
| Todo rango tiene sus valores límite | cumplido · en 2–50, los extremos quedan `POR CONFIRMAR` (P-01) |
| Ningún resultado esperado trae un texto que la historia no dice | cumplido · el texto de confirmación figura solo como Obs. · el alta completa figura como Inf. |
| Cada `POR CONFIRMAR` apunta a una pregunta de la lista | cumplido · P-01, P-03, P-05, P-06, P-07, P-08, P-09, P-10, P-14 |
| La QA puede decir, caso por caso, de dónde salió | **pendiente: lo verifica quien firma** |

### 8.3 Revisión con rúbrica

**Hecha** el 2026-12-12 con `revisar-con-rubrica`: 10/12. Hallazgos, decisiones de la QA y
correcciones en `docs/revision-registro.md`. No se repuntuó tras las correcciones.

### 8.4 Firma

- **Firma:** pendiente
- **Fecha:** pendiente
- **Casos revisados:** ___ de 32
