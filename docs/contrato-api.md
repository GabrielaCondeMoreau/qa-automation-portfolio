# Contrato de la API — Academia sin Humo

> **Este documento te lo dan.** No lo escribes tú.
>
> Es la documentación del producto, exportada tal como la entrega el equipo que construyó la API.
> En tu trabajo llega igual: como un PDF, una página de Confluence, un Swagger o un mensaje de un
> desarrollador. Cambia el formato, no cambia lo que tienes que hacer con él: **leerlo, usarlo y
> verificarlo.**

**Base URL:** `https://playground.calidadsinhumo.com`
**Fuente del documento:** `https://playground.calidadsinhumo.com/documentacion` — secciones 3, 5 y 6
**Entregado por:** equipo de producto de Academia sin Humo


---

## Cómo se lee este archivo


| Sección                              | Quién la escribe | Qué contiene                                                                                 |
| ------------------------------------ | ---------------- | -------------------------------------------------------------------------------------------- |
| 0 a 3                                | **el producto**  | lo que la API **promete**. Llega escrito. No lo edites.                                      |
| **4 · Discrepancias observadas**     | **tú, QA**       | el registro mínimo de los cinco casos y, cuando no coinciden, las dos versiones del hallazgo |
| **5 · Lo que el contrato no define** | **tú, QA**       | los huecos: casos que ocurren y que este documento no cubre                                  |
| 6 a 9                                | procedimiento    | cómo organizarlo con IA, el gate, qué hacer si no te dan contrato, adónde va                 |


**Las tres advertencias que hay que decir en voz alta:**

1. Todo lo que dicen las secciones 0 a 3 es una **promesa**. Nadie verificó todavía que el producto
 la cumpla.
2. Un contrato dado **no prueba nada**. Prueba que alguien escribió lo que debería pasar.
3. La única forma de saber si el producto cumple es **ejecutar**. Eso es lo tuyo, y por eso las dos
 únicas secciones que escribes son la 4 y la 5.

---

## 0. Superficie declarada de la API


| Método | Ruta            | De dónde salió                                                                                      | Para qué                                         |
| ------ | --------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| POST   | `/api/login`    | documentación · sección 2                                                                           | iniciar sesión; devuelve la cookie `ash_session` |
| POST   | `/api/enroll`   | documentación · REQ-A01                                                                             | inscribirse a un curso                           |
| GET    | `/api/courses`  | **observación en Network** — REQ-C01 define qué muestra el catálogo, no el endpoint que lo alimenta | listar cursos con cupos y prerequisitos          |
| GET    | `/api/auth/me`  | **observación en Network** — no está documentado                                                    | quién es la sesión actual                        |
| GET    | `/api/progress` | **observación en Network** — no está documentado                                                    | inscripciones y progreso                         |
| POST   | `/api/register` | **observación en Network** (2026-12-11) — REQ-R01 a REQ-R07 definen el formulario, no el endpoint   | alta de estudiante desde `/registro`             |


> **Ya hay una lección acá.** De los seis endpoints que existen, **la documentación nombra dos**.
> Los otros cuatro aparecieron mirando la pestaña Network mientras alguien usaba la aplicación. Un
> contrato dado casi nunca cubre toda la superficie real: cubre lo que alguien se acordó de escribir.

**`POST /api/register` — documentado vs. observado** (agregado por QA el 2026-12-11)

| | Documentado | Observado |
|---|---|---|
| Fuente | documentación · módulo 1, REQ-R01 a REQ-R07 (reglas del **formulario** `/registro`) | inspección manual con Chrome DevTools → Network, 2026-12-11 |
| Endpoint | **no lo nombra** | `POST /api/register`, disparado al enviar el formulario |
| Body de la request | **no lo define** | JSON con `name`, `email`, `password` y `age`, los cuatro como **string** (ejemplo abajo) |
| Status | **no lo define** | `201 Created` en un alta válida (ver `reports/bugs-registro.md`, REG-01) |
| Body de la respuesta | SIN FUENTE | SIN FUENTE (no se registró) |
| Respuestas de error | SIN FUENTE | SIN FUENTE (no observadas) |
| Validaciones en la API | **no lo establece**: REQ-R01 a REQ-R07 son reglas del formulario; a diferencia de REQ-C06 para inscripción, ningún REQ dice que la API aplique las mismas validaciones que la UI | SIN FUENTE (no observadas) |

Payload observado en Chrome DevTools → Network el 2026-12-11 (datos ficticios):

```json
{
  "name": "Pepe Diaz",
  "email": "pepe.qa.20261211.01@example.com",
  "password": "pepito123",
  "age": "25"
}
```

> El esquema, los tipos y el `201` son **observaciones con fecha**, no promesas del contrato: ningún
> REQ fija payload, tipos ni códigos HTTP para el registro. Un test que los use debe citarlos como
> observados. Que `age` viaje como string es lo que se vio, no una regla.

Rutas que **no existen** aunque aparezcan en materiales viejos: `/api/reservas`, `/api/perfil`,
`/api/users`. Las tres devuelven `404`.

---

## 1. POST /api/enroll — el endpoint del día

**Qué envía (REQ-A01):** un body JSON con el campo `courseId`.

**Qué debe validar (REQ-A02):** que el curso exista, que haya cupos y que el prerequisito esté
completado. Textual del documento: *"Las mismas reglas que la UI"*.

**Las cinco respuestas esperadas (REQ-A03):**


| #   | Caso                       | Body que se envía                | Status que promete la spec | Respuesta documentada              | REQ                         |
| --- | -------------------------- | -------------------------------- | -------------------------- | ---------------------------------- | --------------------------- |
| 1   | Inscripción exitosa        | `{"courseId":"fundamentos"}`     | `200`                      | `status: "inscrito"`               | REQ-A03                     |
| 2   | Falta el campo obligatorio | `{}`                             | `400`                      | `El campo courseId es obligatorio` | REQ-A03 · REQ-A01           |
| 3   | Curso que no existe        | `{"courseId":"no-existe"}`       | `404`                      | `Curso no encontrado`              | REQ-A03                     |
| 4   | Sin cupos                  | `{"courseId":"api-testing"}`     | `200`                      | `status: "lista-espera"`           | REQ-A03 · REQ-C02           |
| 5   | Prerequisito no completado | `{"courseId":"playwright-cero"}` | `403`                      | rechazo por prerequisito pendiente | REQ-A03 · REQ-C03 · REQ-C06 |


**Tabla de decisión de REQ-C02** — así llega escrita en la documentación:


| Prerequisito completado | Cupo disponible | Resultado esperado                 |
| ----------------------- | --------------- | ---------------------------------- |
| Sí                      | Sí              | Inscrito                           |
| Sí                      | No              | Lista de espera                    |
| No                      | Sí              | Rechazado (prerequisito pendiente) |
| No                      | No              | Rechazado                          |


**Regla que conecta las dos capas (REQ-C06):** *"La API de inscripción (`POST /api/enroll`) debe
aplicar las mismas reglas de validación que la UI. Un curso con prerequisito pendiente debe ser
rechazado tanto en la UI como en la API."*

**Regla que define "completado" (REQ-C03):** *"Un curso solo se desbloquea cuando el estudiante ha
completado su prerequisito. Estar inscrito o en progreso no cuenta como completado."*

**Regla sobre cómo se muestra la lista de espera (REQ-C05):** *"Si el estudiante queda en lista de
espera, el badge debe mostrar 'Lista de espera' (no 'Inscrito')."* Aplica al caso 4: conviene mirar
**todo** el body de la respuesta, no solo el campo `status`.

**Mapa de prerequisitos documentado:**

```text
Fundamentos de Testing          ← sin prerequisito
  ↳ Playwright desde cero       ← requiere Fundamentos
  ↳ Diseño de casos de prueba   ← requiere Fundamentos
      ↳ API Testing             ← requiere Playwright desde cero
      ↳ CI/CD para QA           ← requiere Playwright desde cero
      ↳ Liderazgo QA            ← requiere Diseño de casos
```

---

## 2. POST /api/login


|                         |                                                                                             |
| ----------------------- | ------------------------------------------------------------------------------------------- |
| Qué envía               | `{ "email": "...", "password": "..." }`                                                     |
| Status esperado         | `200` con credenciales válidas · `401` con credenciales inválidas · `400` si falta un campo |
| REQ que lo respalda     | REQ-L01 (ambos campos obligatorios) · REQ-L02 (credenciales inválidas → error)              |
| Qué devuelve            | mensaje de éxito y los datos del usuario                                                    |
| Cómo mantiene la sesión | header `set-cookie` con `ash_session`                                                       |


**Reglas de negocio que le aplican:**

- **REQ-L01** — El login requiere email y contraseña. Ambos son obligatorios.
- **REQ-L02** — Las credenciales se validan contra los usuarios registrados. Un email no registrado o
una contraseña incorrecta muestran un mensaje de error.
- **REQ-L03** — *Rate limiting*: después de 5 intentos fallidos consecutivos, la cuenta se bloquea por
30 segundos.
- **REQ-L04** — Tras un login exitoso, el sistema muestra un mensaje de bienvenida con el nombre del
usuario.

> **Cuidado en clase y en la tarea:** REQ-L03 es una regla del producto, no un error. Si te bloqueas,
> el sistema está funcionando como está escrito.

---

## 3. GET /api/courses


|                      |                                                                                                        |
| -------------------- | ------------------------------------------------------------------------------------------------------ |
| Status esperado      | `200`                                                                                                  |
| REQ que lo respalda  | REQ-C01 define el **contenido** del catálogo; el endpoint no está documentado aparte                   |
| Qué devuelve         | `{"courses":[...],"total":N}`                                                                          |
| Campos de cada curso | `id`, `title`, `description`, `level`, `duration`, `prerequisiteId`, `maxStudents`, `enrolled`, `icon` |
| ¿Necesita sesión?    | **el documento no lo dice**                                                                            |


**Regla asociada (REQ-C04):** *"Al inscribirse exitosamente, el número de cupos disponibles debe
reducirse en 1."*

---

## 4. Discrepancias observadas

> **Esta sección la escribes tú.** El resto de este archivo llegó escrito.
>
> Una discrepancia **no es un error tuyo**. Es un hallazgo: la spec dice una cosa y el producto hace
> otra. Se escriben **las dos versiones** y se cita el REQ. No se elige la que conviene, no se
> corrige el documento para que cierre, y no se decide quién tiene razón. Esa decisión no es de QA.
> **La detección sí.**

**Verificación:** ejecutada por `________` el `________` con `curl / DevTools / Postman`.
Casos ejecutados: `___` de 5.

**Registro mínimo de ejecución:** marca cada caso que ejecutes. Si coincide, no copies otra vez la
regla completa; registra el caso, la fecha y el resultado.


| Caso | Fecha | Resultado               |
| ---- | ----- | ----------------------- |
| 1    |       | coincide / discrepancia |
| 2    |       | coincide / discrepancia |
| 3    |       | coincide / discrepancia |
| 4    |       | coincide / discrepancia |
| 5    |       | coincide / discrepancia |



| #   | Endpoint y dato | Lo que dice el contrato (REQ) | Lo que respondió el producto | Cómo lo verifiqué | Fecha |
| --- | --------------- | ----------------------------- | ---------------------------- | ----------------- | ----- |
|     |                 |                               |                              |                   |       |


**Formato de una fila bien escrita** — es un ejemplo, no es tu hallazgo:

```text
POST /api/<endpoint> con <dato exacto>
  contrato : <status> — REQ-XXX, <frase textual del requerimiento>
  producto : <status> — <fragmento textual del body>
  verificado: curl, 2026-08-XX
```

Las cinco piezas que no pueden faltar: **endpoint exacto · dato exacto · respuesta exacta · fuente
citada con número · fecha.** Ninguna de las cinco es opinión.

---

## 5. Lo que el contrato no define — incógnitas

> También la escribes tú. Y **no es una falla**: es el mapa de los huecos del documento que te dieron.
> Un QA que dice *"esto no está definido"* está haciendo su trabajo.
>
> **Discrepancia** = la spec dice una cosa y el producto hace otra.
> **Incógnita** = la spec no dice nada y tú observaste algo.

- 
- 
- 

Si te cuesta arrancar, estas preguntas suelen destapar algo:

- ¿El documento dice si `/api/enroll` necesita sesión?
- ¿Qué debería responder el endpoint ante un método que no acepta?
- ¿Qué debería responder si el body llega mal formado?
- ¿Qué prometen `/api/auth/me` y `/api/progress`, que existen y no están documentados?

**Observaciones del 2026-11-02**, de la corrida del repositorio de demostración:

- Sin sesión, `POST /api/enroll` responde `200` y entrega una cookie `ash_session` nueva. El contrato no define si necesita sesión.
- Repetir la inscripción con la misma sesión devuelve `409` con `{"error":"Ya estás inscrito en este curso"}`. No está documentado.
- Un pedido sin cuerpo devuelve `500` con el body vacío. El contrato no define el body mal formado.
- `GET /api/enroll` devuelve `405`. El contrato no define los métodos que no acepta.
- El contrato se contradice: el caso 4 promete lista de espera para `api-testing`, y la tabla de REQ-C02 dice rechazado si el prerequisito no está completado. No lo decide QA.

---

## 6. Cómo organizar este contrato con IA

La IA puede localizar y organizar los casos escritos en este contrato. No puede decidir si el
producto cumple mientras no tenga evidencia de una ejecución.

```text
Trabaja únicamente con el contrato que te proporcioné.

Busca los casos documentados para POST /api/enroll y devuelve una tabla con:
- número del caso;
- dato que se envía;
- status esperado;
- texto o estado esperado;
- requerimiento que respalda la respuesta.

No agregues casos que no estén escritos en el contrato.
Si falta un dato, escribe "no definido".
Después de cada fila, cita la sección o el REQ exacto que usaste.
```

**El gate:**

1. Elige una fila de la respuesta.
2. Ubica con tus ojos el REQ citado en este archivo.
3. Si la cita no existe, mezcla casos o completa un dato ausente, marca la salida como **no respaldada**.
4. Ejecuta el caso para obtener evidencia del producto.

**La IA localiza y organiza. La fuente respalda. La ejecución produce evidencia. QA autoriza la
conclusión.**

---

## 7. Gate humano

- [ ] Leí el contrato antes de ejecutar: sé qué debía pasar en cada uno de los cinco casos.
- [ ] Ejecuté yo, hoy, y sé con qué comando o desde qué pantalla.
- [ ] Cada fila de la sección 4 tiene **las dos versiones** y el REQ que la respalda.
- [ ] No corregí ninguna línea de las secciones 0 a 3 para que la tabla cerrara.
- [ ] La sección 5 no está vacía.
- [ ] Ninguna afirmación mía sale de una IA sin que yo haya visto la línea citada.
- [ ] No hay tests escritos en este archivo. Eso es C15.

**La prueba de la reunión:** si alguien señala una fila de la sección 4 y pregunta *"¿por qué acá
dice 403?"*, la respuesta tiene que ser *"REQ-A03, sección 1, caso 5; la abro ahora"*. No *"lo puso la
IA"*, no *"me parece"*.

---

## 8. Cuando no te dan contrato: explorar

Va a pasar, y más seguido de lo que te gustaría. No hay documentación, o la hay y quedó vieja. **No
te quedas sin trabajo: cambias de fuente.** El procedimiento es este, y es el mismo en cualquier
producto.


| Paso | Qué haces                                                                                          | Qué produce                                 |
| ---- | -------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 1    | Abre DevTools → Network → filtro Fetch/XHR y **usa la aplicación como un usuario**                 | la lista de endpoints que existen de verdad |
| 2    | Anota método, ruta y para qué sirve cada uno                                                       | la sección 0 escrita por observación        |
| 3    | Ejecuta el camino feliz de cada endpoint y guarda status y body textuales                          | el comportamiento base                      |
| 4    | Repite cambiando **un** dato por vez: falta un campo, dato inexistente, método distinto, body roto | los bordes                                  |
| 5    | Escribe cada resultado como **observación con fecha**, nunca como regla                            | un registro de observaciones                |
| 6    | Lleva las preguntas que quedaron abiertas a quien pueda responderlas                               | las definiciones que faltan                 |


**La regla que no se puede saltear:** lo que observaste es una **muestra**, no una regla. Que hoy
haya devuelto `400` no significa que la regla sea `400`: significa que hoy devolvió `400`. Por eso
cada línea lleva fecha, y por eso lo que sale de acá se escribe como observación, no como promesa.

**Y el aporte más valioso de esta situación es el paso 6.** En un equipo sin documentación, tu lista
de preguntas abiertas suele ser el primer documento que alguien escribió sobre cómo funciona el
producto.

---

## 9. Adónde va este archivo

- **C7** lo lee para decidir qué vale la pena automatizar. Las filas de la sección 4 son candidatas
fuertes: ya tienen endpoint, dato y resultado esperado.
- **C15** lo abre para escribir los tests de API: cada caso con fuente se convierte en un test.
- **C16** se lo entrega a un agente que genera tests de API. El agente **no puede inventar
endpoints**: solo conoce los que están acá.
- Un caso que hoy no tiene fuente es un test que en C15 no vas a poder escribir. Y decirlo también es
una respuesta profesional: *"no puedo verificar esto porque el contrato no lo define"*.

