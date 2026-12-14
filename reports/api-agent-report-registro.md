# Reporte de @api-agent — POST /api/register (Registro · proyecto final)

- **Fecha:** 2026-12-13
- **Modo:** `CONTINUAR`. Ya había base: Service Objects en `services/`, fixtures en `tests/fixtures.ts` y el estilo `caso · REQ · …`.
- **Objetivo:** automatizar por API las filas R2, R4, R5 y R6 del backlog firmado. Son 11 variantes, una por test.
- **Fuentes:**
  - `docs/contrato-api.md` §0: lista blanca, endpoint y payload observados;
  - `docs/casos-registro.md` §5 y §7;
  - `docs/estrategia-automatizacion.md` §10.4 y §10.6;
  - REQ-R01, REQ-R03, REQ-R04 y REQ-R05, citados a través de `docs/HU-registro.md` y de la DOC transcrita en `casos-registro.md`.
- **Alcance (archivos):** `services/registro.service.ts` (nuevo) · `tests/fixtures.ts` (fixture `registro`, cambio aditivo) · `tests/api/registro.api.spec.ts` (nuevo) · este reporte.
- **Estado:** `APROBADO POR QA` (2026-12-13). Los 2 rojos se aceptan como `AMBIGÜEDAD_DEL_CONTRATO`, pendientes de P-10 (ver §8).
- **Intentos de corrección:** 0 de 3. No hubo ningún `DEFECTO_DEL_TEST`.

---

## 1. Lista blanca de rutas (contrato §0)

`POST /api/login` · `POST /api/enroll` · `GET /api/courses` · `GET /api/auth/me` · `GET /api/progress` · `POST /api/register`

La suite solo usa `POST /api/register`.

## 2. Excepción autorizada por QA (no modifica la rúbrica de la skill)

La skill exige que el status esperado salga del contrato §0–§3. Para `POST /api/register`, §0 dice
«Status: **no lo define**» y «Respuestas de error: SIN FUENTE». Por eso, con la regla original, el
punto 4 de la rúbrica no se cumple.

**Excepción autorizada por la QA el 2026-12-13** (respuesta `PLAN APROBADO`, decisiones ①, ②, ③ y ④b):

| # | Decisión | Fuente |
|---|---|---|
| ① | En los negativos se espera un status entre `400` y `499` | estrategia §10.6. Es un criterio de QA, no contractual. |
| ② | En los límites válidos se espera un status entre `200` y `299`. **No** se espera `201` en concreto, porque es solo una observación. | estrategia §10.6: «`2xx` → el alta no fue rechazada» · backlog R5/R6: «→ alta» |
| ③ | No se afirma ningún campo, código ni mensaje del body | contrato §0: «SIN FUENTE» · P-13 |
| ④b | Este reporte se escribe en un archivo propio. `reports/api-agent-report.md` queda intacto. | QA |

## 3. Trazabilidad

| Test | Método + ruta | Dato (un solo cambio respecto de DB) | Esperado | Clase del esperado | REQ | Línea textual |
|---|---|---|---|---|---|---|
| CP-02 | `POST /api/register` | DB sin la clave `name` | 4xx | QA §10.6 | REQ-R01 | HU CA1: «Los cuatro campos son obligatorios.» |
| CP-13 | ídem | email `usuario-<único>` | 4xx | QA §10.6 | REQ-R03 | DOC: «Emails como `usuario@` o `usuario` no son válidos.» |
| CP-14 | ídem | email `usuario-<único>@` | 4xx | QA §10.6 | REQ-R03 | ídem |
| CP-06 | ídem | password `abc1234` (7) | 4xx | QA §10.6 | REQ-R04 | DOC: «Una contraseña de 7 caracteres debe ser rechazada.» |
| CP-07 | ídem | password `abcd1234` (8) | 2xx | QA §10.6 | REQ-R04 | HU CA4: «entre 8 y 64 caracteres (inclusive).» |
| CP-08 | ídem | password de 64 caracteres (literal de CP-08) | 2xx | QA §10.6 | REQ-R04 | ídem |
| CP-09 | ídem | password de 65 caracteres (literal de CP-09) | 4xx | QA §10.6 | REQ-R04 | DOC: «Una de 65 también.» |
| CP-19 | ídem | age `"15"` | 4xx | QA §10.6 | REQ-R05 | HU CA5: «entre 16 y 99 (inclusive).» |
| CP-20 | ídem | age `"16"` | 2xx | QA §10.6 | REQ-R05 | ídem |
| CP-21 | ídem | age `"99"` | 2xx | QA §10.6 | REQ-R05 | ídem |
| CP-22 | ídem | age `"100"` | 4xx | QA §10.6 | REQ-R05 | ídem |

**Datos base (DB):**
- `name: "Ana Perez"`, `password: "pepito123"`, `age: "25"`. Los valores van como string, tal como se observaron en §0 (Obs., no es regla).
- El email es ficticio y único en cada test: `reg-api-<cp>-<timestamp>-<aleatorio>@example.com` (§10.2). Los emails inválidos también llevan una parte única.
- Las longitudes de 7, 8, 64 y 65 se comprueban con `toHaveLength` antes de enviar.

**Las tres capas, separadas en el código:**
- **Requisito (Spec):** el REQ y el fragmento, en el comentario encima de la aserción.
- **Hipótesis API:** POR CONFIRMAR → P-10.
- **Criterio QA:** §10.6, en el mensaje de la aserción.

Cada mensaje de error recuerda el límite de lo que prueba:
- un `4xx` no prueba qué validación lo causó (P-13);
- un `2xx` no prueba que la API valide la regla (P-10).

### Rúbrica de trazabilidad: 7/8 + 1 excepción autorizada

| Punto | Resultado |
|---|---|
| Cada test cita un REQ | ✓ |
| El REQ existe en la fuente | ✓ REQ-R01/R03/R04/R05, según la HU y la DOC transcrita en casos-registro.md |
| La ruta está en la lista blanca | ✓ `POST /api/register` (§0) |
| El status sale de §0–§3 | ✗ → **excepción autorizada por QA (§2)**: sale de estrategia §10.6 |
| Las aserciones dicen qué se rompió | ✓ cada `expect` lleva su mensaje con el caso, el dato y el status recibido |
| Los datos dinámicos no están fijados | ✓ emails únicos; no se afirma ningún id ni campo de la respuesta |
| Se respetan las convenciones | ✓ `RegistroService` + fixture `registro`; ningún `request` directo en el test; títulos `CP · REQ · …` |
| Nada fuera del alcance | ✓ no se tocaron los tests E2E, la configuración ni los documentos |

## 4. Ejecución

```text
Comando  : npx playwright test tests/api/registro.api.spec.ts
Exit code: 1
Pasados  : 9
Fallidos : 2
Primer error:
  tests\api\registro.api.spec.ts:55:9 › R4 · email inválido › CP-14 · REQ-R03 · email sin dominio es rechazado con 4xx
  Error: CP-14, email sin dominio (usuario-1797178143675-9j41we@): se esperaba 4xx (criterio QA §10.6) y llegó 201.
  Un 4xx tampoco probaría que el rechazo se debe a esta regla (P-13).
  Expected: >= 400
  Received:    201
Segundo error:
  tests\api\registro.api.spec.ts:96:9 › R5 · límites de la contraseña › CP-09 · REQ-R04 · contraseña de 65 caracteres es rechazada con 4xx
  Error: CP-09, contraseña de 65 caracteres: se esperaba 4xx (criterio QA §10.6) y llegó 201.
  Expected: >= 400
  Received:    201
```

Las trazas quedan en `test-results/api-registro.api-R4-·-emai-361f8-ominio-es-rechazado-con-4xx/trace.zip`
y en `test-results/api-registro.api-R5-·-lími-bc36d-cteres-es-rechazada-con-4xx/trace.zip`.

### Lectura de los verdes (sin ir más allá de lo que prueban)

| Tests | Qué demuestran | Qué **no** demuestran |
|---|---|---|
| CP-02, CP-13, CP-06, CP-19, CP-22 (4xx) | Cumplen el criterio QA §10.6: la API no aceptó el alta | Que el rechazo se deba a la regla probada (P-13). No se afirmó ningún código ni mensaje. |
| CP-07, CP-08, CP-20, CP-21 (2xx) | La longitud o la edad en el límite no impidió el alta | Que la API valide la regla (P-10), ni que el alta persista (§10.8) |

El par válido/inválido de los límites deja este resultado:
- **Edad:** 15 → 4xx · 16 → 2xx · 99 → 2xx · 100 → 4xx. Es coherente con REQ-R05, aunque no prueba la causa del rechazo.
- **Contraseña, límite mínimo:** 7 → 4xx · 8 → 2xx. Es coherente con REQ-R04.
- **Contraseña, límite máximo:** 64 → 2xx · **65 → 2xx**. Ver §5.

## 5. Fallos clasificados (no se corrigen; se escalan)

| Test | Clasificación | REQ | Evidencia | Por qué esta clasificación |
|---|---|---|---|---|
| CP-14 | `AMBIGÜEDAD_DEL_CONTRATO` (P-10) | REQ-R03 | `POST /api/register` con email `usuario-1797178143675-9j41we@` → `201` (2026-12-13) | REQ-R03 declara inválido `usuario@`, pero es una regla **del formulario**. Ninguna fuente establece que la API la aplique (§10.6, P-10). Según §10.6, decides tú si es un bug o un hallazgo sin fuente. |
| CP-09 | `AMBIGÜEDAD_DEL_CONTRATO` (P-10) | REQ-R04 | `POST /api/register` con password de 65 caracteres → `201` (2026-12-13) | Igual que CP-14: DOC: «Una de 65 también [debe ser rechazada]», aplicada al formulario. Que la API la aplique es POR CONFIRMAR (P-10). |

Si producto confirma que la API debe aplicar REQ-R01 a REQ-R07, los dos rojos pasan a
`DISCREPANCIA_CONTRATO_PRODUCTO`. Esa reclasificación la decide la QA.

**Efecto secundario:** según el `201`, quedaron creadas en el playground dos cuentas con datos que
el formulario declara inválidos. La limpieza es `SIN CONTEXTO` (§10.2, R-13).

**No se hizo:** cambiar la expectativa, usar `test.fail()` ni reintentar. Los dos rojos se dejan tal cual.

## 6. No puedo cubrir

| Pregunta | Motivo |
|---|---|
| ¿El 4xx de cada negativo se debe a la regla probada? | Ninguna fuente define el body ni los códigos de error (contrato §0 · P-13) |
| ¿Debe la API aplicar las reglas del formulario? | La spec no lo establece (§10.6 · P-10) |
| ¿La cuenta no existe tras un rechazo, y persiste tras un 2xx? | §10.8: fuera de lo que la suite demuestra |
| ¿Algún campo del body de respuesta? | Contrato §0: «SIN FUENTE (no se registró)» |
| ¿Es válida la clave `name` ausente como equivalente al campo vacío? | POR CONFIRMAR (casos-registro CP-02, P-10) |

## 7. Archivos tocados

- `services/registro.service.ts`: nuevo. Contiene `RegistroService.registrar()` y `registrarSinNombre()`, sin ningún expect.
- `tests/fixtures.ts`: agrega la fixture `registro`. Las demás no cambian.
- `tests/api/registro.api.spec.ts`: nuevo, con 11 tests.
- `reports/api-agent-report-registro.md`: este reporte.

No se hizo commit ni push.

## 8. Decisión humana

**Decisión humana: TOMADA. La QA aprobó la implementación el 2026-12-13.**

| Punto | Decisión de la QA |
|---|---|
| Implementación | Se aprueban los 11 tests de API |
| Resultados | Se aceptan: 9 PASS y 2 FAIL (ejecución del §4) |
| CP-14 · REQ-R03 | Queda como `AMBIGÜEDAD_DEL_CONTRATO`, pendiente de que producto responda P-10 |
| CP-09 · REQ-R04 | Queda como `AMBIGÜEDAD_DEL_CONTRATO`, pendiente de que producto responda P-10 |
| Tests y expectativas | Se conservan sin cambios |
| `test.fail()` | **Todavía no** se marca en CP-14 ni en CP-09 |
| Reejecución | No se reejecutó tras la decisión |

**Pendientes que dependen de esta decisión:**

- [ ] Producto responde P-10: si la API debe aplicar las reglas REQ-R01 a REQ-R07.
  - Si responde «sí», la QA reclasifica CP-14 y CP-09 como `DISCREPANCIA_CONTRATO_PRODUCTO` y decide si los reporta como bug.
  - Si responde «no», la QA los reclasifica como hallazgos sin fuente, según §10.6, y revisa las filas R4 y R5 del backlog.
- [ ] La QA decide si marca CP-14 y CP-09 con `test.fail()`, y con qué vínculo, una vez resuelto P-10.
- [ ] Producto responde P-13: qué evidencia identifica la validación que causa un rechazo. Hasta entonces, los verdes con 4xx no atribuyen el rechazo a la regla probada.
- [ ] Limpieza de las dos cuentas creadas con datos inválidos (`SIN CONTEXTO`, R-13).
