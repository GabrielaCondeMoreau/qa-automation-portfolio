# Estrategia de automatización — Academia sin Humo

**Sistema bajo prueba:** `https://playground.calidadsinhumo.com`
**Especificación:** `https://playground.calidadsinhumo.com/documentacion`
**Fecha de esta versión:**
**Responsable:**

> Este archivo **no es un ejercicio de clase**. Es el backlog que dirige lo que se construye desde
> C10: cuando abras Playwright, el primer test sale de la sección 5 de este archivo.
>
> Tres reglas que lo sostienen:
>
> 1. **Ningún ítem entra sin fuente.** Si no puedes decir de qué archivo, REQ o fila salió, no es un
>    candidato: es una idea. Las ideas van a la sección 6.
> 2. **Las columnas «decisión» y «razón» las escribes tú.** El score ordena la conversación; no la
>    cierra. Desde C7, quien propone los números puede ser una skill. Quien firma, no.
> 3. **«No automatizar» no significa «no probar».** Cada descarte dice qué se hace en su lugar.

---

## 0. De dónde salieron los candidatos

| Fuente | Qué aporta | Dónde vive |
|---|---|---|
| `docs/contrato-api.md` §4 y §5 | las discrepancias con su REQ y las incógnitas que escribiste ejecutando | C6 |
| `docs/contrato-api.md` §10 | **tu lista cruda**: todo lo que se te ocurrió probar, sin ordenar | tarea de C6 |
| `docs/mapa-selectores.md` | los elementos del login ya localizados y comprobados en el DOM real | C3 · C4 |
| Lo que sé de mi equipo | cada cuánto sale una versión, qué está por cambiar, qué datos puedo preparar | mi cabeza — y por eso ninguna IA lo tiene |

---

## 1. Contexto que hoy tengo (lo que la IA no puede saber)

> Rellena lo que sepas. Lo que no sepas, escríbelo como pregunta: también es información, y es la
> entrada nº 2 de la skill que prioriza. Si esta sección está vacía, la mitad de los puntajes va a
> volver marcada `SIN CONTEXTO` — y eso es correcto, no es un fallo.

- **Cada cuánto sale una versión nueva:**
- **Qué parte del producto está por cambiar o en construcción:**
- **Qué datos de prueba puedo preparar o resetear sin pedirle permiso a nadie:**
- **Qué falla dejaría a un usuario afuera del producto:**
- **Cuánto tiempo tengo por semana para mantener tests:**

---

## 2. Los cuatro criterios y la escala

Cada candidato se puntúa de **1 a 3** en cuatro criterios. **Los cuatro apuntan en la misma
dirección: más alto = mejor candidato a automatizar.**

| Criterio | La pregunta | 1 punto | 2 puntos | 3 puntos |
|---|---|---|---|---|
| **Frecuencia** | ¿cada cuánto habría que volver a correr esta prueba? | una sola vez | de vez en cuando, en alguna versión | en cada versión, o todos los días |
| **Estabilidad** | ¿cambia seguido lo que esta prueba verifica? | cambia cada semana o está en construcción | cambia a veces | estable desde hace meses |
| **Riesgo** | si esto falla en producción, ¿qué tan grave es? | cosmético: nadie se entera | molesta, pero se puede seguir trabajando | crítico: acceso, datos, dinero, seguridad |
| **Mantenimiento** | ¿cuánto trabajo cuesta mantener vivo este test? | caro: dato que se prepara a mano, espera fija, depende de terceros, selector frágil | mantenible con esfuerzo | barato: dato controlado, selector estable, respuesta textual |

> **Ojo con el cuarto.** Es el que se lee al revés: **3 es el más FÁCIL de mantener.** Está invertido
> a propósito para que los cuatro sumen en la misma dirección y el total se lea derecho.

**Total** = suma de los cuatro. Va de **4** a **12**.

| Total | Zona | Lectura |
|---|---|---|
| 10 – 12 | 🟢 verde | candidato claro |
| 7 – 9 | 🟡 amarillo | hay una tensión entre criterios: decides tú y lo argumentas |
| 4 – 6 | 🔴 rojo | no automatizar por ahora |

> **La zona es una lectura, no una sentencia.** Un total de 10 con **estabilidad = 1** puede ser un
> no: significa que el test se va a romper todas las semanas antes de haber encontrado un bug. Un
> criterio en 1 puede tumbar un puntaje alto, y eso se escribe en la columna «razón».
>
> Y al revés también: **tres candidatos pueden sacar 12 y terminar con tres decisiones distintas.**
> Eso pasó en C7 con las filas `L1`, `E2` y `CAT1` de la sección 3. El total no las separó; las
> separaron tres preguntas que los cuatro criterios no hacen:
>
> - **¿para qué está este test?** — si no puedes declarar su propósito, no entra;
> - **¿cuándo se escribe?** — un test contra un bug conocido y sin arreglar nace en rojo;
> - **¿qué bug atraparía que no atrape otro?** — si la respuesta es «ninguno», es redundante.

**Decisiones posibles** (no son solo dos):

`AUTOMATIZAR YA` · `AUTOMATIZAR DESPUÉS DE …` · `PROBAR A MANO` · `EXPLORATORIO` · `NO PROBAR`

| Decisión | Cuándo | Qué significa |
|---|---|---|
| `AUTOMATIZAR YA` | verde y sin condición pendiente | entra a la primera tanda |
| `AUTOMATIZAR DESPUÉS DE …` | el candidato vale, pero falta algo concreto | se escribe **qué** falta: un arreglo, un dato de prueba, que el rediseño termine |
| `PROBAR A MANO` | no vale el mantenimiento, pero sí la verificación | queda en el checklist de la versión |
| `EXPLORATORIO` | no hay expectativa definida todavía | se reserva tiempo para mirarlo sin guion |
| `NO PROBAR` | ni el riesgo ni la frecuencia lo justifican | se escribe igual, con su razón, para no volver a discutirlo el mes que viene |

---

## 3. El backlog priorizado

> Ordenado por decisión, no por total. Las dos primeras filas vienen resueltas como ejemplo: se
> conservan, se corrigen o se borran, pero **no se copian**: cada fila tiene que tener tu razón.

| # | Candidato | Fuente | Frec | Estab | Riesgo | Mant | Total | Zona | Decisión (mía) | Razón (mía) | Qué cambiaría mi decisión |
|---|---|---|---:|---:|---:|---:|---:|---|---|---|---|
| E1 | `POST /api/enroll` con body `{}` devuelve `400` y el mensaje `El campo courseId es obligatorio` | `contrato-api.md` §1 caso 2 · REQ-A03 | 3 | 2 | 2 | 3 | 10 | 🟢 | AUTOMATIZAR YA | Es el test más barato de todo el backlog: una request, un status y un texto exacto. Sirve de canario: si este endpoint se toca, se entera primero. | Si el mensaje vuelve a cambiar. Este mismo caso devolvía `500` el 11 de agosto y `400` el 17: seis días. Si cambia otra vez, la estabilidad baja a 1 y lo saco de la primera tanda. |
| V1 | El botón *Iniciar sesión* conserva el color de marca y el título queda centrado | `mapa-selectores.md` · ningún REQ lo respalda | 1 | 2 | 1 | 1 | 5 | 🔴 | NO PROBAR · se mira en la revisión visual de cada versión | Es cosmético y no hay ningún requerimiento que lo defina, así que el test no podría citar una fuente. Además, una aserción de color se rompe con cada retoque de marca. | Si apareciera un requerimiento de contraste accesible, dejaría de ser cosmético: riesgo pasa a 3 y se automatiza con la herramienta de accesibilidad de C18. |
| L1 | Login por pantalla con credenciales válidas muestra el mensaje de bienvenida con el nombre del usuario | `mapa-selectores.md` · REQ-L04 | 3 | 3 | 3 | 3 | 12 | 🟢 | AUTOMATIZAR YA | Es el arranque de la suite: si no se puede entrar, no sigue nada. Y es el único test del backlog que verifica REQ-L04, el saludo con el nombre: si el login entra pero saluda mal, ningún otro test se entera. | Si el equipo anuncia un rediseño del login, la estabilidad baja a 2 y lo reviso antes de escribirlo. |
|  |  |  |  |  |  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |  |  |  |  |  |

### Firma de esta versión del backlog

> **Esto no es una formalidad.** Firmar quiere decir que si dentro de un mes alguien pregunta por qué
> un ítem quedó afuera, la razón está escrita y tiene tu nombre al lado. Una tabla generada por una
> skill y sin firmar no es un backlog: es una propuesta.

- **Firmo yo:**
- **Fecha:**
- **Filas firmadas:** ___ de ___
- **Quién propuso los puntajes:** `.agents/skills/priorizar-automatizacion` · corrida del ___
- **Lo que NO firmo todavía, y qué dato me falta:**

---

## 4. Los descartes, con su razón

> Un descarte sin razón escrita se vuelve a discutir el mes que viene. Uno con razón escrita se
> defiende en treinta segundos.

| Candidato descartado | Por qué no se automatiza | Qué se hace en su lugar |
|---|---|---|
| El botón *Iniciar sesión* conserva el color de marca | cosmético y sin requerimiento que lo respalde | revisión visual en cada versión |
|  |  |  |
|  |  |  |

---

## 5. Los tres primeros

> Esta es la sección que se abre en **C10**. Lo que esté acá arriba es lo que se implementa primero.

| Orden | Candidato | Por qué va primero | Qué evidencia voy a producir |
|---|---|---|---|
| 1 |  |  |  |
| 2 |  |  |  |
| 3 |  |  |  |

**Lo que hoy no se puede verificar** (y por qué):

-

---

## 6. Ideas sin fuente

> Lo que se te ocurrió pero todavía no puedes rastrear a un archivo, un REQ o una observación
> propia. No entra al backlog hasta que tenga fuente. **Esta sección no es un fracaso: es la
> antesala.** Muchas veces una idea sin fuente es en realidad una pregunta que nadie hizo todavía.

-

---

## 7. Cómo se prioriza: la skill

> **La instrucción de priorización no está en este archivo.** Vive en un solo lugar:
> `.agents/skills/priorizar-automatizacion/SKILL.md`, la primera skill de este repositorio.
>
> La razón es práctica, no estética: cuando un procedimiento tiene dos copias, se corrige una y la
> otra sigue circulando vieja. Este archivo guarda **los criterios, la escala y las decisiones** —el
> formato del documento—. La skill guarda **el procedimiento** —qué se le pide, con qué límites y
> dónde para—.

Lo que hay que saber para trabajar con ella:

| | |
|---|---|
| **Qué necesita** | 1 · la lista de candidatos con fuente (`contrato-api.md` §10 o la sección 6 de acá) · 2 · el contexto de equipo de la sección 1 · 3 · los criterios de la sección 2 |
| **Qué devuelve** | una tabla con `# · candidato · fuente · Frec · Estab · Riesgo · Mant · Total · Zona · qué dato me falta` |
| **Qué NO devuelve** | las columnas «decisión» y «razón». Esas dos no aparecen en su salida, por diseño |
| **Cuándo para y pregunta** | cuando un puntaje depende de un dato que no está en el repositorio |

**El único pedido que hace falta escribir**, si tu herramienta lee el repositorio:

```text
Usa la skill priorizar-automatizacion sobre los candidatos de docs/contrato-api.md §10
y el contexto de docs/estrategia-automatizacion.md §1.
```

Si tu herramienta **no** ve tus archivos, la sección 8 del `SKILL.md` explica qué pegar a mano. No
cambian los pasos, ni los límites, ni el criterio de terminado: cambia dónde vive el contexto.

---

## 8. Gate humano

- [ ] Cada ítem del backlog tiene su fuente: archivo, REQ o fila. Ninguno dice "se me ocurrió".
- [ ] Cada ítem tiene decisión **y** razón escritas por mí, no por la skill.
- [ ] Cada celda que la skill marcó `SIN CONTEXTO` está resuelta, o dice qué dato falta y a quién se lo voy a pedir.
- [ ] Hay al menos un descarte con su razón y con qué se hace en su lugar.
- [ ] La columna «qué cambiaría mi decisión» está llena en los tres primeros.
- [ ] Puedo defender el orden de la sección 5 delante de alguien que proponga otro.
- [ ] La firma de la sección 3 está completa, con fecha y con el número de filas firmadas.
- [ ] No hay ni una línea de código de test en este archivo. Eso empieza en C10.

**La prueba de la reunión:** si alguien señala una fila y pregunta *"¿por qué esto va antes que
aquello?"*, la respuesta tiene que ser una razón escrita, no *"lo puso la IA"* ni *"sumó más"*.

---

## 9. Adónde va este archivo

- **C8** convierte este repositorio en un sistema de trabajo completo: las reglas de
  `.agents/rules/criterio-qa.md` cosechadas de verdad, `agents.md` entendido, la portabilidad a otras
  herramientas y una segunda skill empaquetada sin guía paso a paso.
- **C9** toma la fila `L1` de la sección 3 y le genera casos de prueba con un juez que los revisa.
- **C10** abre la sección 5 y toma el primer ítem: ese es el primer test de Playwright del curso.
- **C11 a C17** vuelven acá cada vez que hay que decidir qué se prueba a continuación.
- **C18 a C20** lo usan como estrategia del proyecto final: un backlog con razones escritas es la
  parte del portfolio que se puede defender en una entrevista.

Este archivo es **vivo**: se revisa cuando el producto cambia, cuando cambia el equipo o cuando una
decisión envejece. Una estrategia de hace seis meses que nadie tocó no es una estrategia: es un
documento.

---

## 10. Proyecto final · Registro de estudiantes (`/registro`)

> Sección exclusiva del proyecto final. No reemplaza las secciones 1 a 9.
> **Estado:** estrategia aprobada por la QA el 2026-12-11 · **firma pendiente**.

### 10.1 · Fuentes

| Fuente | Qué aporta |
|---|---|
| `https://playground.calidadsinhumo.com/documentacion` · módulo 1 | REQ-R01 a REQ-R07 |
| `docs/HU-registro.md` | criterios CA1 a CA7 y notas del equipo |
| `reports/bugs-registro.md` | REG-01 (REQ-R06) y el `201 Created` observado |
| `docs/contrato-api.md` §0 | `POST /api/register`: payload, tipos y `201` **observados** el 2026-12-11, no contractuales |
| `docs/mapa-selectores.md` | locators del formulario comprobados en el DOM real |

### 10.2 · Contexto

- **Cada cuánto se ejecutan las regresiones:** en cada versión (indicado por la QA el 2026-12-11).
- **Qué va a cambiar en el producto:** SIN CONTEXTO.
- **Qué datos de prueba se pueden preparar:** emails ficticios únicos generados en cada ejecución,
  bajo el dominio reservado `example.com` (decidido por la QA el 2026-12-11).
- **Qué datos se pueden resetear o borrar después:** SIN CONTEXTO.
- **Consigna del proyecto final:** E2E, cuatro tests de API y un test integrado, obligatorios.
  Accesibilidad es opcional y queda fuera.

### 10.3 · Riesgo principal

Registro es la puerta de entrada: si el alta válida falla, nadie llega al login ni a los cursos, y si
acepta datos inválidos o duplicados se crean cuentas corruptas (REQ-R01, REQ-R07). Además hay un defecto
conocido: tras el alta el formulario conserva los datos del registro anterior, contraseña incluida
(REG-01, REQ-R06).

### 10.4 · Backlog de Registro

> Frec = 3 en todas las filas: las regresiones se ejecutan en cada versión.
> Estab y Mant quedan `SIN CONTEXTO` hasta completar 10.2.
> Riesgo 3 = acceso, datos o seguridad · Riesgo 2 = molesta, pero se puede seguir trabajando.

| # | Candidato | Fuente | Capa | Frec | Estab | Riesgo | Mant | Total | Zona | Decisión (mía) | Razón (mía) | Qué cambiaría mi decisión |
|---|---|---|---|---:|---|---:|---|---|---|---|---|---|
| R1 | Alta con los cuatro campos válidos se completa | REQ-R01 · REQ-R06 · REG-01 | E2E | 3 | SIN CONTEXTO | 3 | SIN CONTEXTO | 6 + ? (8–12) | 🟡–🟢 | AUTOMATIZAR YA (2026-12-12; antes: AUTOMATIZAR DESPUÉS DE mapear la confirmación del alta en el DOM real) | Es la puerta de entrada: si el alta válida falla, nadie llega al login ni a los cursos. Es el único camino feliz por pantalla de la suite. Condición cumplida el 2026-12-12: confirmación del alta verificada en el DOM real | Si producto anuncia un rediseño del formulario: Estab baja y se revisa antes de escribirlo |
| R7 | Tras el alta, los cuatro campos quedan vacíos | REQ-R06 · REG-01 | E2E | 3 | SIN CONTEXTO | 2 | SIN CONTEXTO | 5 + ? (7–11) | 🟡–🟢 | AUTOMATIZAR YA para reproducir REG-01 (2026-12-12; antes: AUTOMATIZAR DESPUÉS DE reproducir REG-01 con Playwright). `test.fail()` vinculado a REG-01 solo después de reproducir el fallo con Playwright | Hay un bug abierto contra esta regla y el formulario conserva la contraseña. El test documenta el defecto y avisa cuando se arregle. La reproducción con Playwright es condición para usar `test.fail()`, no para implementar el test | Si Playwright no reproduce REG-01, no se marca `test.fail()`: se revisa el reporte. Si REG-01 se arregla, se quita `test.fail()` |
| R2 | Falta el campo `name` → rechazo `4xx` | REQ-R01 | API | 3 | SIN CONTEXTO | 3 | SIN CONTEXTO | 6 + ? (8–12) | 🟡–🟢 | AUTOMATIZAR YA | Una cuenta sin un dato obligatorio es un dato corrupto. Por API se omite un solo campo de forma controlada | Si producto aclara que la API no tiene que validar REQ-R01: se reclasifica como hallazgo sin fuente |
| R4 | Email `usuario@` / `usuario` → rechazo `4xx` | REQ-R03 | API | 3 | SIN CONTEXTO | 2 | SIN CONTEXTO | 5 + ? (7–11) | 🟡–🟢 | AUTOMATIZAR YA | La spec da los dos valores inválidos textuales; por API se prueban sin pasar por el formulario | Lo mismo que R2 |
| R5 | Contraseña de 7 y 65 → rechazo `4xx`; de 8 y 64 → alta | REQ-R04 | API | 3 | SIN CONTEXTO | 3 | SIN CONTEXTO | 6 + ? (8–12) | 🟡–🟢 | AUTOMATIZAR YA | La spec fija los cuatro valores y dice «inclusive». La longitud mínima protege la cuenta | Lo mismo que R2 |
| R6 | Edad 15 y 100 → rechazo `4xx`; 16 y 99 → alta | REQ-R05 | API | 3 | SIN CONTEXTO | 2 | SIN CONTEXTO | 5 + ? (7–11) | 🟡–🟢 | AUTOMATIZAR YA | Rango con «inclusive» escrito: los cuatro extremos tienen resultado esperado | Lo mismo que R2 |
| R8 | Un email ya existente no se puede registrar | REQ-R07 | Integrado (preparación por API, intento por UI) | 3 | SIN CONTEXTO | 3 | SIN CONTEXTO | 6 + ? (8–12) | 🟡–🟢 | AUTOMATIZAR YA, con alcance limitado al duplicado **dentro de la misma sesión** (2026-12-13; antes: AUTOMATIZAR DESPUÉS DE mapear la señal de rechazo en el DOM real) | Dos cuentas con el mismo email dejan datos y acceso en conflicto. Es el test integrado que pide la consigna. Condición cumplida el 2026-12-13: señal de rechazo verificada en el DOM real. La preparación por API comparte la sesión con la UI porque, entre sesiones distintas, el duplicado no se rechaza (AMBIGÜEDAD_DE_LA_FUENTE, pendiente de producto) | Si producto aclara que «el sistema» de CA7 es global: el comportamiento entre sesiones pasa a candidato a bug y se revisa el alcance. Si la UI deja de mostrar una señal de rechazo comprobable: se replantea la capa |
| R3 | Nombre de 2 y 50 caracteres | REQ-R02 | — | 3 | SIN CONTEXTO | 2 | SIN CONTEXTO | 5 + ? (7–11) | 🟡–🟢 | AUTOMATIZAR DESPUÉS DE que producto confirme si 2 y 50 están incluidos | REQ-R02 no dice si incluye los extremos; elegir una lectura sería inventar el resultado esperado | La respuesta de producto sobre la inclusividad |

**Justificación de los puntajes:**

- **Frecuencia = 3:** las regresiones se ejecutan en cada versión, que es el 3 de la escala.
- **Riesgo = 3:**
  - R1: si el alta válida falla, nadie entra al producto (acceso).
  - R2: se crean cuentas con campos que faltan (datos).
  - R5: la longitud mínima protege la cuenta (seguridad).
  - R8: dos cuentas con el mismo email dejan datos y acceso en conflicto.
- **Riesgo = 2:**
  - R3, R4 y R6: el dato queda fuera de regla, pero la cuenta se puede usar.
  - R7: severidad «Media» propuesta en REG-01.
- **Estabilidad y Mantenimiento:** `SIN CONTEXTO`. Falta saber qué parte del producto va a cambiar
  y si los datos se pueden resetear. Además, la confirmación y el rechazo en la UI todavía no están
  mapeados. Los emails únicos por ejecución resuelven cómo se preparan los datos, pero no alcanzan
  para puntuar Mant.

**Directrices de la QA del 2026-12-11** (ya trasladadas a las columnas de la tabla):

- R1, R2, R4, R5, R6 y R8 seleccionados para automatización, repartidos entre UI y API sin duplicar
  reglas.
- R7 se automatiza por REG-01 y se marca con `test.fail()` vinculado a REG-01 **únicamente después de
  reproducir el fallo con Playwright**.
- R3 se posterga hasta confirmar si los extremos 2 y 50 están incluidos.
- Accesibilidad queda fuera por ser opcional en la consigna.
- En R2, el campo obligatorio ausente es `name`.
- Los rechazos por API exigen un `4xx`, como criterio de QA adoptado para esta suite (10.6).
- Emails ficticios únicos en cada ejecución.

**Cambio de decisión de la QA del 2026-12-12** (R1 y R7; puntajes sin cambios):

- **R1 → AUTOMATIZAR YA.** La condición se cumplió: un alta enviada una vez con datos ficticios
  (`Ana Perez`, email único `@example.com`, `pepito123`, `25`) mostró un único
  `<div data-testid="register-success">` sin rol ni etiqueta accesible, y `POST /api/register` → `201`.
- **R7 → AUTOMATIZAR YA para reproducir REG-01.** La reproducción con Playwright es condición para
  usar `test.fail()`, no para implementar el test. En esa misma alta los cuatro campos conservaron sus
  valores (observación manual con Playwright, no todavía con el test).
- Para este proyecto, la sección 10.4 es el backlog autorizado de Registro.

**Cambio de decisión de la QA del 2026-12-13** (R8; puntajes sin cambios; REQ-R07 sin cambios):

- **R8 → AUTOMATIZAR YA, alcance: misma sesión.** La señal de rechazo se verificó en el DOM real:
  `<p data-testid="register-email-error">`, sin rol ni `aria-describedby`, con `POST /api/register` → `422`.
- **Por qué se limita el alcance.** Inspección con Playwright del 2026-12-13: `POST /api/register`
  devuelve la cookie `ash_session`, y el duplicado solo se rechaza dentro de esa sesión. Alta por API
  sin cookie y reintento por UI en un contexto nuevo → `201` y confirmación de alta; API → API en
  contextos distintos → `201`; misma sesión (API → API, UI → UI o API → UI con la cookie) → `422`.
- **Decisión:** la preparación usa `page.request`, que comparte cookies con el navegador. No se asume
  que compartir `ash_session` implique que la persona esté autenticada.
- **Comportamiento entre sesiones:** `AMBIGÜEDAD_DE_LA_FUENTE`. CA7 dice «un email que ya existe en el
  sistema» y no define si «el sistema» es global o por sesión. Pendiente de producto
  (`docs/casos-registro.md` P-14); no se reporta
  como bug hasta tener la respuesta.

### 10.5 · Reparto por capa

| Capa | Candidatos | Por qué en esa capa |
|---|---|---|
| E2E (UI) | R1, R7 | el camino feliz y la limpieza del formulario solo existen en la pantalla |
| API (4 tests) | R2, R4, R5, R6 | reglas por valor: cada valor se prueba una sola vez, sin pasar por el formulario |
| Integrado (1 test) | R8 | necesita un email existente: se crea por API y se intenta repetir por UI, compartiendo la sesión (decisión de la QA, 2026-12-13) |

Ninguna regla se verifica en dos capas.

### 10.6 · Criterio de rechazo en los tests negativos de API

**Límite de la spec:** la especificación **no establece** que `POST /api/register` aplique las mismas
validaciones que la UI. REQ-R01 a REQ-R07 son reglas del formulario, y no existe para registro un
equivalente de REQ-C06. Los tests de API verifican una expectativa derivada de los REQ-R, no una regla
contractual de la API. Si la API acepta lo que el formulario rechaza, la QA decide si se reporta como
bug o como hallazgo sin fuente.

**Criterio adoptado para esta suite:** un rechazo por API se acepta solo si el status es `4xx`. Es un
**criterio de QA**, no un requisito contractual: ningún REQ define códigos para el registro.

**No se espera un código concreto dentro de `4xx` ni ningún mensaje de error:** ningún REQ los define
y no hay errores observados (`docs/contrato-api.md` §0).

| Status recibido | Cómo se lee |
|---|---|
| `2xx` | el alta **no** fue rechazada → el test falla |
| `4xx` | rechazo aceptado según el criterio de esta suite |
| `5xx` | **no** cuenta como rechazo funcional: es un fallo del servidor → el test falla y se clasifica aparte |
| otro | no es un rechazo aceptado → el test falla |

**Datos de cada caso:**

- **R2:** payload válido sin la clave `name`.
- **R2, R4, R5 y R6:** emails ficticios únicos por ejecución (10.2), para que un rechazo no se
  confunda con un email duplicado (REQ-R07).

### 10.7 · Pendientes antes de implementar

- Mapear en el DOM real la confirmación del alta (R1, R7). Hoy no está en `docs/mapa-selectores.md`.
- ~~Mapear en el DOM real la señal de rechazo en la UI (R8).~~ Cumplido el 2026-12-13:
  `register-email-error`, observado en un duplicado dentro de la misma sesión (`pages/registro.page.ts`,
  `reports/pom-agent-report.md`). Tampoco está en `docs/mapa-selectores.md`.
- Reproducir REG-01 con Playwright. Solo si se reproduce, R7 se marca con `test.fail()` vinculado a
  REG-01.

### 10.8 · Alcance

**Entra:** R1, R2, R4, R5, R6, R7 y R8, en las capas de 10.5.

**Queda fuera:**

| Qué | Por qué | Qué se hace en su lugar |
|---|---|---|
| R3 · límites del nombre | no se sabe si 2 y 50 están incluidos (REQ-R02) | se pregunta a producto y se reevalúa con la respuesta |
| Accesibilidad | opcional en la consigna del proyecto final | — |
| Textos de los mensajes de error | producto no los definió (`docs/HU-registro.md`) | se verifica el rechazo por status `4xx` (10.6) |
| Códigos HTTP de error concretos dentro de `4xx` | ningún REQ los define | ídem |

**Lo que la suite no demuestra:**

- que no haya otros valores inválidos aceptados, fuera de los probados;
- que la UI valide por sí sola R2 a R6 (se prueban solo por API);
- que la cuenta no exista tras un rechazo por API: el `4xx` es la única evidencia;
- que la API deba aplicar esas validaciones: la spec no lo establece (10.6);
- el rechazo de un email duplicado entre sesiones distintas: R8 cubre solo la misma sesión, y si
  REQ-R07 aplica de forma global está pendiente de producto (`docs/casos-registro.md` P-14);
- cómo se guarda la contraseña ni la persistencia del alta;
- el comportamiento con dos altas simultáneas del mismo email;
- el comportamiento en navegadores no configurados.

### 10.9 · Firma

- **Firmo yo:** Gabriela Conde Moreau.
- **Fecha:** 2026-12-12
- **Filas firmadas:** _8__ de 8
- **Quién propuso los puntajes:** `.agents/skills/priorizar-automatizacion` · corrida del 2026-12-11
- **Lo que no firmo todavía, y qué dato me falta:** los puntajes de Estabilidad y Mantenimiento por falta de contexto, y la inclusividad de los límites de REQ-R02.
