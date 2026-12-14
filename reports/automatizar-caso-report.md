# Reporte · automatizar-caso · Registro (CP-01 y CP-12)

> **Fecha:** 2026-12-12 · **Skill:** `.agents/skills/automatizar-caso` · **Reglas:** `.agents/rules/criterio-qa.md`
> **Decisión humana: PENDIENTE**

## 1. Filas del backlog y su decisión

Backlog autorizado de Registro: `docs/estrategia-automatizacion.md` §10.4 (decisión de la QA, 2026-12-12).

| Fila | Caso | Decisión (QA) | Razón escrita | Fuente |
|---|---|---|---|---|
| R1 | CP-01 | `AUTOMATIZAR YA` (antes: DESPUÉS DE mapear la confirmación; condición cumplida el 2026-12-12) | sí | REQ-R01 · REQ-R06 · REG-01 |
| R7 | CP-12 | `AUTOMATIZAR YA` para reproducir REG-01; `test.fail()` solo después de reproducirlo con Playwright | sí | REQ-R06 · REG-01 |

Bloque de firma §10.9: completo (8 de 8).

## 2. Plan aprobado

`PLAN APROBADO` por la QA con cuatro decisiones:

1. `tests/e2e/registro.spec.ts` no se modifica; los casos van en `tests/e2e/registro-final.spec.ts`.
2. CP-01 no afirma el `201`: es observado, no contractual.
3. CP-12 lleva una precondición (`mensajeExito` visible) y cuatro soft assertions, una por campo.
4. `mensajeExito` (`getByTestId('register-success')`) se acepta con 11/12 como excepción de QA
   (`reports/pom-agent-report.md`).

| Caso | Ítem · REQ | Pasos | Dato | Esperado | Fuente textual |
|---|---|---|---|---|---|
| CP-01 | R1 · REQ-R01 | `registrarse(…)` | `Ana Perez` · `qa.reg.<uuid>@example.com` · `pepito123` · `25` | `mensajeExito` visible. Alta completa = inferencia de la HU | HU: «crear mi cuenta con mis datos básicos» |
| CP-12 | R7 · REQ-R06 | `registrarse(…)` → precondición `mensajeExito` visible | ídem, otro email único | los cuatro campos con valor `''` | DOC: «Ningún campo debe conservar datos del registro anterior.» |

## 3. Trazabilidad · 8/8

| # | Punto | Resultado |
|---|---|---|
| 1 | cada test cita ítem y REQ | sí: `R1 · REQ-R01 · CP-01 …` y `R7 · REQ-R06 · CP-12 …` |
| 2 | el REQ existe en la fuente | sí: REQ-R01 y REQ-R06, documentación módulo 1 |
| 3 | lo esperado sale de la fuente, no de la pantalla | sí: CP-01 no afirma el texto; CP-12 afirma `''`, de REQ-R06 |
| 4 | el test usa la fixture | sí: `registroPage` de `tests/fixtures.ts` |
| 5 | ningún locator fuera del Page Object | sí |
| 6 | ninguna espera fija | sí: sin `waitForTimeout`, `sleep` ni milisegundos; timeouts sin cambios |
| 7 | ninguna aserción sobre un valor ya leído | sí: todas sobre locators |
| 8 | nada fuera del archivo objetivo | sí, con lo autorizado aparte: POM (vía `generar-pom`), §10.4 y este reporte |

## 4. Ejecución

**Comando objetivo:** `npx playwright test tests/e2e/registro-final.spec.ts`

**Corrida 1** (versión inicial de CP-12, soft assertions en secuencia) · exit code `1` · 1 passed · 1 failed · 22.8s

```text
  ✓  1 …P-01 · alta con los cuatro campos válidos muestra la confirmación (3.9s)
  ✘  2 … · CP-12 · tras el alta los cuatro campos quedan vacíos (REG-01) (15.7s)
    Locator:  getByLabel('Nombre completo')   Received: "Ana Perez"
    Locator:  getByLabel('Email')             Received: "qa.reg.32f82bc8-0085-430a-9c3a-52a99b97eec0@example.com"
    Test timeout of 15000ms exceeded.
    Locator:  getByLabel('Contraseña')        Received: "pepito123"   (- Test ended.)
    Locator:  getByLabel('Edad')              Received: serializes to the same string
```

**Diagnóstico** (`diagnosticar-fallo-playwright`):

```text
LECTURA:          1 en nombre, email y contraseña; en edad ninguna, porque la aserción no llegó a evaluarse
CAUSA:            las cuatro soft assertions esperaban una detrás de otra (hasta 5s cada una) y agotaron los 15s del test
EVIDENCIA:        "Test timeout of 15000ms exceeded." · edad: "Received: serializes to the same string", sin call log
ARCHIVO Y LÍNEA:  tests/e2e/registro-final.spec.ts:29-32 (versión inicial)
CAMBIO MÍNIMO:    las cuatro soft assertions dentro de Promise.all; sin tocar timeouts ni lo esperado
CÓMO SE COMPRUEBA: npx playwright test tests/e2e/registro-final.spec.ts -g "CP-12"
```

Clasificación: `DEFECTO_DEL_TEST` (de diseño, no de lo esperado). Se corrigió y se volvió a correr.

**Corrida 2** · `-g "CP-12"` · exit code `1` · 1 failed · 7.7s · sin timeout, los cuatro campos evaluados:

```text
    Locator:  getByLabel('Nombre completo')   Expected: ""   Received: "Ana Perez"
    Locator:  getByLabel('Email')             Expected: ""   Received: "qa.reg.de6f3acd-2bdf-412e-8396-cf41e89d2d70@example.com"
    Locator:  getByLabel('Contraseña')        Expected: ""   Received: "pepito123"
    Locator:  getByLabel('Edad')              Expected: ""   Received: "25"
```

**Corrida 3 · comando objetivo, versión final** · exit code `1` · **1 passed · 1 failed** · 11.2s

```text
    Locator:  getByLabel('Nombre completo')   Received: "Ana Perez"
    Locator:  getByLabel('Email')             Received: "qa.reg.8e95f854-c5b9-4822-a986-0b1626c5113f@example.com"
    Locator:  getByLabel('Contraseña')        Received: "pepito123"
    Locator:  getByLabel('Edad')              Received: "25"
  1 failed
  1 passed (11.2s)
```

Evidencia en `test-results/e2e-registro-final-R7-·-RE-4be46-ampos-quedan-vacíos-REG-01-/`:
`test-failed-1.png`, `error-context.md`, `trace.zip`.

Suite del POM sin cambios: `npx playwright test tests/e2e/registro.spec.ts` → exit code `0`, `2 passed`.

## 5. Prueba de control

No aplica según la skill: CP-01 es positivo y CP-12 es rojo. Antes de enviar el formulario, el DOM
real no contenía `register-success` (inspección del 2026-12-12), así que la aserción de CP-01 no
pasaría sin el alta.

## 6. Fallos clasificados

| Test | Clasificación | Por qué |
|---|---|---|
| CP-12, corrida 1 | `DEFECTO_DEL_TEST` | el timeout del test cortó la cuarta aserción; corregido sin cambiar lo esperado ni los timeouts |
| CP-12, corridas 2 y 3 | `DISCREPANCIA_FUENTE_PRODUCTO` | **coincide con REG-01**: la precondición pasó (el alta ocurrió, no es entorno), y los cuatro `Received` son los datos enviados, igual que en «Resultado observado» de REG-01. Lectura 1 en los cuatro campos, sin `element(s) not found` (no es locator) y sin timeout |

**Reproducción de REG-01 con Playwright: lograda**, en dos corridas consecutivas. Según §10.4 R7, esa
es la condición para marcar `test.fail()` vinculado a REG-01. **No se marcó**: lo decide la QA.

## 7. No puedo cubrir

Nada del plan aprobado.

## 8. Archivos tocados

| Archivo | Cambio | Autorización |
|---|---|---|
| `tests/e2e/registro-final.spec.ts` | nuevo: CP-01 y CP-12 | plan aprobado, decisión 1 |
| `pages/registro.page.ts` | `mensajeExito` y comentario de origen | `generar-pom` · excepción de QA |
| `reports/pom-agent-report.md` | corrida del 2026-12-12 y gate de la QA, agregados al final | `generar-pom` |
| `docs/estrategia-automatizacion.md` | §10.4: decisión de R1 y R7 y su justificación | decisión de la QA |
| `reports/automatizar-caso-report.md` | este reporte | QA |

Además: `npm ci` (no había `node_modules`; lockfile sin cambios). Sin commit ni push.

## 9. Pendiente de la QA

- ~~Decidir si CP-12 se marca con `test.fail()` vinculado a REG-01.~~ Decidido el 2026-12-12 (sección 10).
- Firmar este reporte.

## 10. `test.fail()` en CP-12 · 2026-12-12

**Decisión de la QA:** aprueba la implementación y el diagnóstico; REG-01 queda confirmado con
Playwright; CP-12 se marca como fallo esperado vinculado a REG-01 y REQ-R06.

**Cambio** (`tests/e2e/registro-final.spec.ts:28-29`), después de la precondición y antes de las
cuatro aserciones:

```ts
// Fallo esperado desde 2026-12-12 · REG-01 (reports/bugs-registro.md) · REQ-R06. Quitar cuando REG-01 se corrija.
test.fail(true, 'REG-01 · REQ-R06 · el formulario conserva los cuatro campos tras el alta · confirmado con Playwright el 2026-12-12');
```

Sin cambios en expectativas, locators ni timeouts.

**Cómo se lee:** si la precondición falla, el test es rojo normal (el alta no ocurrió; no es
REG-01). Si las aserciones fallan, el runner lo cuenta como `passed` (fallo esperado). Si REG-01 se
corrige y los cuatro campos quedan vacíos, el test se pone rojo: es la señal para quitar `test.fail()`.

**Tres corridas consecutivas** de `npx playwright test tests/e2e/registro-final.spec.ts`:

| Corrida | Exit code | CP-01 | CP-12 (fallo esperado) | Resumen |
|---|---|---|---|---|
| 1 | `0` | ✓ (8.7s) | ✘ (12.8s) | `2 passed (25.6s)` |
| 2 | `0` | ✓ (4.3s) | ✘ (9.7s) | `2 passed (20.7s)` |
| 3 | `0` | ✓ (2.6s) | ✘ (8.5s) | `2 passed (13.9s)` |

El `✘` del reporter `list` en CP-12 es el fallo esperado; el resumen lo cuenta como `passed`. Ninguna
corrida reportó `failed` ni `flaky`.

**Evidencia que queda:** tras estas corridas, `test-results/` solo contiene `.last-run.json` y
`error-context.md`. La captura y el `trace.zip` citados en la sección 4 eran de las corridas previas
a `test.fail()` y ya no se conservan; la evidencia textual de la reproducción queda en la sección 4.

**Decisión humana: PENDIENTE** (firma del reporte)

---

# Reporte · automatizar-caso · Registro (CP-10, integrado)

> **Fecha:** 2026-12-13 · **Skill:** `.agents/skills/automatizar-caso` · **Reglas:** `.agents/rules/criterio-qa.md`
> Se agrega debajo para no pisar el reporte de CP-01 y CP-12.
> **Decisión humana: APROBADO por la QA el 2026-12-13** (sección 13)

## 1. Fila del backlog y su decisión

| Fila | Caso | Decisión (QA) | Razón escrita | Fuente |
|---|---|---|---|---|
| R8 | CP-10 | `AUTOMATIZAR YA`, alcance: misma sesión (2026-12-13; antes: DESPUÉS DE mapear la señal de rechazo) | sí, §10.4 y «Cambio de decisión de la QA del 2026-12-13» | REQ-R07 · HU CA7 |

**Regla 0, corrida inicial:** `FILA_NO_HABILITADA` (la decisión era `AUTOMATIZAR DESPUÉS DE …`). La
QA autorizó la inspección y, con la señal verificada, cambió la decisión. Firma §10.9: completa.

## 2. Inspección en runtime (autorizada por la QA, 2026-12-13)

Datos base de `docs/casos-registro.md` §5, emails `qa.reg.dup.<uuid>@example.com`. Scripts fuera del
repositorio. Siete cuentas ficticias.

| Flujo | 1.ª alta | 2.º intento | UI |
|---|---|---|---|
| API sin cookie → UI en contexto nuevo (navegador con cookies `[]`) | `201` | **`201`** `{"message":"Registro exitoso",…}` | `register-success` visible |
| API → API, mismo contexto | `201` | `422` `{"errors":{"email":"Este email ya está registrado"}}` | — |
| API → API, contextos distintos | `201` | **`201`** | — |
| UI → UI, misma página | `201` | `422` | `register-email-error` visible; `register-success` ausente |
| API → UI con la cookie `ash_session` de la API | `201` | `422` | `register-email-error` visible; `register-success` ausente |

`POST /api/register` responde `Set-Cookie: ash_session=…; Max-Age=14400; Secure; HttpOnly; SameSite=lax`.

**Clasificación del comportamiento entre sesiones:** `AMBIGÜEDAD_DE_LA_FUENTE`. CA7: «No se puede
registrar un email que ya existe en el sistema.» No define si «el sistema» es global o por sesión.
El aviso del playground dice que el formulario «tiene bugs intencionales». Pendiente de producto; no
se escribió reporte de bug.

## 3. Plan aprobado

`PLAN APROBADO` (2026-12-13), con la opción B como decisión de QA:

1. Preparación por `page.request`, que comparte la sesión con la UI. No se asume que compartir
   `ash_session` implique una persona autenticada.
2. Sin la aserción «dónde sigo» (`SIN FUENTE`, P-11).
3. Status `4xx` de la respuesta que dispara la UI, como criterio QA complementario (§10.6).
4. Archivo objetivo `tests/integrado/registro-duplicado.spec.ts`; comando
   `npx playwright test tests/integrado/registro-duplicado.spec.ts`.
5. Locator del rechazo vía `generar-pom`: `mensajeErrorEmail` = `getByTestId('register-email-error')`,
   11/12 (`reports/pom-agent-report.md`, corrida del 2026-12-13). Excepción pendiente de la QA.

| Caso | Ítem · REQ | Pasos | Dato | Esperado | Fuente textual |
|---|---|---|---|---|---|
| CP-10 | R8 · REQ-R07 | `registro.registrar(datos)` por `page.request` → `registroPage.registrarse(…)` con el mismo email | `Ana Perez` · `qa.reg.dup.<uuid>@example.com` · `pepito123` · `25` | `mensajeErrorEmail` visible · respuesta de la UI `4xx` · `mensajeExito` oculto | HU CA7: «No se puede registrar un email que ya existe en el sistema.» |

## 4. Trazabilidad entre API y UI

| Qué | Cómo |
|---|---|
| **Dato que conecta las capas** | el **email**, generado una sola vez con `randomUUID()`, enviado a la API y escrito tal cual en la UI. Nombre, contraseña y edad son los de CP-01: el email repetido es la única diferencia con un alta que se acepta |
| **Estado que conecta las capas** | la cookie `ash_session`: `page.request` la guarda en el contexto del navegador y el `POST /api/register` de la UI la envía. Sin ella, el duplicado no se rechaza (sección 2) |
| **Señal de la preparación** | status `2xx` de la API (criterio §10.6; `201` es Obs., contrato §0). Si falla, el test se corta antes de la UI |
| **Señal del rechazo** | `register-email-error` visible (DOM) **y** `4xx` en la respuesta que dispara la UI. La ausencia de `register-success` se verifica después, como complemento, no como evidencia suficiente |

## 5. Trazabilidad · 8/8

| # | Punto | Resultado |
|---|---|---|
| 1 | el test cita ítem y REQ | sí: `R8 · REQ-R07 · CP-10 …` y cabecera `// Caso CP-10 · Ítem R8 · REQ-R07` |
| 2 | el REQ existe en la fuente | sí: REQ-R07, HU CA7 |
| 3 | lo esperado sale de la fuente, no de la pantalla | sí: no se afirma el texto del mensaje; el `4xx` es criterio QA declarado |
| 4 | el test usa la fixture | sí: `registroPage`. Desvío declarado: `RegistroService` se instancia en el test con `registroPage.page.request`, porque la fixture `registro` usa el `request` aislado y no se tocó `tests/fixtures.ts` |
| 5 | ningún locator fuera del Page Object | sí: ningún `getBy…` en el test (control con `Select-String`: sin coincidencias) |
| 6 | ninguna espera fija | sí: `waitForResponse` es una espera por evento, sin milisegundos |
| 7 | ninguna aserción sobre un valor ya leído | sí en los locators. Los `status()` son valores de una respuesta ya terminada, como en `tests/api/registro.api.spec.ts` |
| 8 | nada fuera de lo autorizado | `tests/integrado/registro-duplicado.spec.ts` (nuevo) · `pages/registro.page.ts` vía `generar-pom` · §10.4 por decisión de la QA · este reporte y `reports/pom-agent-report.md` |

## 6. Ejecución

**Corrida 1 · comando objetivo** · exit code `0` · 1 passed · 3.4s

```text
  ✓  1 …l ya registrado por API en la misma sesión es rechazado por la UI (1.9s)
  1 passed (3.4s)
```

**Corrida 2 · comando objetivo, tras retirar el control** · exit code `0` · 1 passed · 3.3s

```text
  ✓  1 …l ya registrado por API en la misma sesión es rechazado por la UI (1.8s)
  1 passed (3.3s)
```

Suite del POM: `npx playwright test tests/e2e/registro.spec.ts` → exit code `0`, `2 passed (7.1s)`.

## 7. Prueba de control

CP-01 no se modificó. Como pidió la QA, el control fue un test **temporal** en el archivo objetivo:
email **nuevo, nunca registrado**, sin preparación por API, el mismo envío por UI y las mismas
aserciones de VERIFICAR como `expect.soft` para que cada una informe por separado. Se corrió con
`-g "CONTROL TEMPORAL"` y **se borró**. Exit code `1`, 1 failed:

```text
    Error: CP-10: se esperaba 4xx y llegó 201. Un 4xx no prueba por sí solo la causa (P-13).
    Expected: >= 400
    Received:    201
    Error: expect(locator).toBeVisible() failed
    Locator: getByTestId('register-email-error')
    Error: element(s) not found
    Error: expect(locator).toBeHidden() failed
    Locator:  getByTestId('register-success')
    Expected: hidden
    Received: visible
```

| Aserción | En el alta exitosa | ¿Distingue? |
|---|---|---|
| `mensajeErrorEmail` visible | rojo (`element(s) not found`) | sí |
| respuesta de la UI `4xx` | rojo (`Received: 201`) | sí |
| `mensajeExito` oculto | rojo (`Received: visible`) | sí |

## 8. Fallos clasificados

Ninguno en el comando objetivo. El rojo de la sección 7 es el esperado del control.

| Hallazgo | Clasificación | Estado |
|---|---|---|
| Entre sesiones distintas, el duplicado se acepta (`201`) | `AMBIGÜEDAD_DE_LA_FUENTE` | escalado a producto; fuera del alcance de CP-10 |

## 9. Lo que CP-10 no demuestra

- Que el rechazo se deba al duplicado y no a otra causa: no hay texto ni código contractual (P-09, P-13).
  Lo reduce que solo cambia el email respecto de CP-01, y que el control con email nuevo da `201`.
- El comportamiento entre sesiones (sección 2), ni que «el sistema» de CA7 sea la sesión.
- Que la persona esté autenticada por compartir `ash_session`: no se afirma ni se verifica.
- Que no exista una segunda cuenta en el servidor, ni que la primera persista (§10.8).
- El duplicado con otras mayúsculas (CP-11, P-08), altas simultáneas, ni el texto del mensaje.
- Limpieza: no hay forma conocida de borrar las cuentas (§10.2, R-13). Cada corrida deja una cuenta.

## 10. No puedo cubrir

Nada del plan aprobado.

## 11. Archivos tocados

| Archivo | Cambio | Autorización |
|---|---|---|
| `tests/integrado/registro-duplicado.spec.ts` | nuevo: CP-10 | plan aprobado |
| `pages/registro.page.ts` | `mensajeErrorEmail` y comentario de origen | `generar-pom` · excepción pendiente |
| `reports/pom-agent-report.md` | corrida del 2026-12-13, agregada al final | `generar-pom` |
| `docs/estrategia-automatizacion.md` | §10.4: decisión y razón de R8, y bloque «Cambio de decisión de la QA del 2026-12-13»; puntajes y REQ-R07 sin cambios | decisión de la QA |
| `reports/automatizar-caso-report.md` | esta sección | QA |

Tests existentes, fixtures, configuración y skills sin cambios. Sin commit ni push.

## 12. Pendiente de la QA

- ~~Aceptar o rechazar `mensajeErrorEmail` con 11/12 (`reports/pom-agent-report.md`).~~ Decidido el 2026-12-13 (sección 13).
- Preguntar a producto si «el sistema» de CA7 es global o por sesión. **Sigue abierta** (sección 13).
- ~~Firmar este reporte.~~ Aprobado el 2026-12-13 (sección 13).

## 13. Aprobación de la QA · 2026-12-13

| Decisión | Registro |
|---|---|
| **CP-10 y su ejecución** | Aprobados: el test, las dos corridas del comando objetivo (sección 6) y la prueba de control (sección 7) |
| **`mensajeErrorEmail` con 11/12** | Excepción aceptada: el test id fue verificado en runtime y no existe un locator semántico adecuado. Transcrita en `reports/pom-agent-report.md` |
| **`RegistroService` con `page.request` dentro del test** | Aceptado (desvío del punto 4 de la sección 5): hace falta compartir la sesión entre API y UI |
| **REQ-R07, global o por sesión** | Pregunta abierta para producto. Mientras no se responda, el comportamiento entre sesiones sigue como `AMBIGÜEDAD_DE_LA_FUENTE` y no se reporta como bug |

Tras la aprobación no se modificó código ni se volvieron a ejecutar los tests.

**Decisión humana: APROBADO por la QA el 2026-12-13** (transcrito; la firma es de la QA)
