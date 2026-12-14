# Reporte del Agente POM

## 1. Resultado
`VERIFICACIÓN SUPERADA` (12/12 en rúbrica y exit code 0).

## 2. Datos
- **Intento:** 1 de 3
- **POM:** `pages/registro.page.ts`
- **TEST:** `tests/e2e/registro.spec.ts`
- **EVIDENCIA_HTML:** `evidence/registro-form.html`
- **MAPA:** `docs/mapa-selectores.md`
- **URL:** `/registro`
- **REFERENCIA:** `pages/login.page.ts`

## 3. Rúbrica
| Criterio | Puntaje | Detalle / Líneas citadas |
|---|---|---|
| Locators | 3/3 | Todos semánticos (`getByLabel`, `getByRole`); todos con origen en HTML y trazabilidad al mapa o declarado como `SIN FILA`. |
| Aserciones fuera | 3/3 | Cero `expect`, ningún método `verificarX`, todos los locators expuestos como propiedades `readonly`. |
| Estructura | 3/3 | Molde completo: `readonly page: Page` (L13), locators `readonly` (L14-18) inicializados en constructor (L20-27), clase única para la página. |
| Acciones | 3/3 | `goto()` independiente con ruta relativa `'/registro'` (L29-31), método `registrarse` con parámetros (L33-41) sin navegación interna. |
| **Total** | **12/12** | **Superada** |

## 4. Origen de los locators
| Propiedad | Locator | Línea HTML | Fila del mapa |
|---|---|---|---|
| `nombre` | `page.getByLabel('Nombre completo')` | Línea 7 | `SIN FILA` |
| `email` | `page.getByLabel('Email')` | Línea 11 | Fila Campo email |
| `contrasena` | `page.getByLabel('Contraseña')` | Línea 15 | Fila Campo contraseña |
| `edad` | `page.getByLabel('Edad')` | Línea 19 | `SIN FILA` |
| `botonCrearCuenta` | `page.getByRole('button', { name: 'Crear cuenta' })` | Línea 22 | `SIN FILA` |

## 5. Evidencia ejecutable
- **Comando:** `npx playwright test tests/e2e/registro.spec.ts`
- **Exit code:** `0`
- **Pasados:** `2`
- **Fallidos:** `0`
- **Duración:** `4.3s`
- **Salida del runner:**
```text
Running 2 tests using 1 worker

     1 …gistro.spec.ts:11:5 › línea base: los tres campos del page object a mano
  ✓  1 …spec.ts:11:5 › línea base: los tres campos del page object a mano (1.7s)     2 …s/e2e/registro.spec.ts:19:5 › completo: los cinco controles del registro
  ✓  2 …egistro.spec.ts:19:5 › completo: los cinco controles del registro (1.6s)
  2 passed (4.3s)
```
- **Control que no opina:**
`grep -rn "new RegistroPage(page)" tests/e2e/registro.spec.ts tests/fixtures.ts`
```text
tests/fixtures.ts:12:        const registroPage = new RegistroPage(page);
```
*(Exactamente una línea, en la fixture `tests/fixtures.ts`)*.

## 6. Cambios por intento
- **Intento 1:** Se modificó únicamente `pages/registro.page.ts`:
  - Se agregó la propiedad `readonly edad: Locator;` (L17).
  - Se inicializó en constructor `this.edad = page.getByLabel('Edad');` (L25).
  - Se actualizó el método `registrarse` para incluir el parámetro opcional `edad?: string` y completar el campo si se proporciona (L33, L37-39).
  - No se modificó ningún otro archivo de código, test ni fixture.

## 7. Alcance
- **Qué no demuestra este verde:**
  - No demuestra que el formulario registre exitosamente un usuario en el backend (`tests/e2e/registro.spec.ts` solo comprueba la presencia y visibilidad de los 5 controles).
  - No valida las reglas de negocio ni validaciones de campos (errores de validación, edad mínima/máxima, email duplicado, etc.).
  - No demuestra la estabilidad a largo plazo de los locators marcados como `SIN FILA` en el DOM hasta que la QA los evalúe y confirme en el gate de su mapa de selectores.

## 8. Estado
- **Estado:** `CANDIDATO`
- **Decisión humana:** `PENDIENTE` (la palabra `ACEPTADO` no la firma el agente, la firma la QA).

## Estado del workflow · gate de la QA (2026-10-28)

Gate con las cuatro dimensiones de `revisar-con-rubrica` (C9), sobre este reporte. Fuentes: el HTML,
el mapa y el test.

| Dimensión | Resultado |
|---|---|
| **Trazabilidad** | cada locator cita su línea del HTML (7, 11, 15, 19, 22) y su fila del mapa o `SIN FILA`. Los tres `SIN FILA` están decididos al final de `docs/mapa-selectores.md` |
| **Cobertura** | están los cinco controles que pide el test: nombre, email, contraseña, edad y botón |
| **Claridad ejecutable** | muestra el comando exacto, exit code `0` y `2 passed`, literales |
| **Honestidad** | la sección 7 dice qué **no** demuestra este verde: ni el alta en el backend ni las validaciones |

Comprobado, no creído:

1. **Archivos escritos:** solo `pages/registro.page.ts` y este reporte. El test y la fixture no se tocaron.
2. **Suite e2e completa:** `npx playwright test tests/e2e` → `8 passed`.
3. **Prueba de control de la edad:** `await expect(loginPage.page.getByLabel('Edad')).toBeVisible();`
   pegada al final de L1 → rojo: `Locator: getByLabel('Edad')` · `element(s) not found`. Borrada después.

**Firma:**

```text
ACEPTADO. Escribió solo el page object y el reporte.
Agregó edad y no borró nada de lo que tenía. Los locators citan su línea del HTML
y su fila del mapa. La suite e2e da verde y la línea de la edad se puso roja en el
login. Puedo explicar este código en una entrevista.
```

---

# Corrida del 2026-12-12 · `mensajeExito` (confirmación del alta)

> Se agrega debajo para no pisar el intento de C14 ni su firma.

## 1. Resultado
`VERIFICACIÓN NO SUPERADA` — rúbrica **11/12**, exit code `0`. El punto que falta es el criterio
Locators (ver 3). Lo decide la QA en el gate.

## 2. Datos
- **Intento:** 1 de 3
- **POM:** `pages/registro.page.ts`
- **TEST:** `tests/e2e/registro.spec.ts`
- **EVIDENCIA_HTML:** `outerHTML` capturado del DOM real con Playwright el 2026-12-12, después de un
  alta enviada una vez con datos ficticios autorizados por la QA (`Ana Perez`,
  `qa.reg.1797096760050@example.com`, `pepito123`, `25`; `POST /api/register` → `201`). No hay
  archivo en `evidence/`: la QA no autorizó crear uno. Copia literal:

  ```html
  <div class="mb-6 rounded-md bg-success/10 p-4 text-sm text-success" data-testid="register-success">¡Registro exitoso! Tu cuenta ha sido creada.</div>
  ```

  Comprobado en la misma página: `getByTestId('register-success')` → 1 coincidencia, visible;
  `getByRole('status')` → 0; el único `role="alert"` es el anunciador de rutas de Next.js.
- **MAPA:** `docs/mapa-selectores.md`
- **URL:** `/registro`
- **REFERENCIA:** `pages/login.page.ts`

## 3. Rúbrica
| Criterio | Puntaje | Detalle / Líneas citadas |
|---|---|---|
| Locators | 2/3 | L30 `getByTestId('register-success')` no es semántico. Orden del paso 5: no hay etiqueta, rol ni placeholder; `getByText('¡Registro exitoso! Tu cuenta ha sido creada.')` existiría (1 coincidencia), pero ata el locator a un texto que `docs/casos-registro.md` marca como **Obs., no contractual**. Razón del test id en L29. |
| Aserciones fuera | 3/3 | Cero `expect`; `mensajeExito` expuesto como propiedad `readonly` (L20). |
| Estructura | 3/3 | `readonly page` (L14), locators `readonly` (L15-20) inicializados en el constructor (L22-31). |
| Acciones | 3/3 | `goto()` con ruta relativa (L33-35); `registrarse` sin cambios (L37-45). |
| **Total** | **11/12** | |

## 4. Origen de los locators
| Propiedad | Locator | Línea HTML | Fila del mapa |
|---|---|---|---|
| `mensajeExito` | `page.getByTestId('register-success')` | `outerHTML` de la sección 2 (única línea) | `SIN FILA`. Antecedente del mismo tipo: fila «Mensaje de error del login» (`login-error`, sin rol ni etiqueta accesible) |

Los cinco locators anteriores no cambiaron.

## 5. Evidencia ejecutable
- **Previo, entorno:** el primer intento de ejecutar se detuvo porque `node_modules` no existía
  (`npx` pidió instalar `playwright@1.66.0`; se canceló). Se corrió `npm ci` (lockfile sin cambios,
  `@playwright/test` 1.62.1). Causa `ENTORNO`; el POM no se tocó por eso.
- **Comando:** `npx playwright test tests/e2e/registro.spec.ts`
- **Exit code:** `0`
- **Pasados:** `2`
- **Fallidos:** `0`
- **Duración:** `11.0s`
- **Salida del runner:**
```text
Running 2 tests using 1 worker

  ✓  1 …spec.ts:11:5 › línea base: los tres campos del page object a mano (5.1s)
  ✓  2 …egistro.spec.ts:19:5 › completo: los cinco controles del registro (1.4s)

  2 passed (11.0s)
```
- **Control que no opina** (equivalente PowerShell de `grep -rn "new RegistroPage(page)" tests/e2e/registro.spec.ts tests/fixtures.ts`):
```text
.\tests\fixtures.ts:15:        const registroPage = new RegistroPage(page);
```

## 6. Cambios por intento
- **Intento 1:** solo `pages/registro.page.ts` (L6 comentario de origen, L20 propiedad, L29-30
  razón e inicialización) y este reporte.

## 7. Alcance
- Este verde **no ejercita** `mensajeExito`: ningún test existente lo usa. Lo ejercitará CP-01.
- No demuestra que `register-success` sea estable: depende de que el equipo mantenga el test id.
- No demuestra el texto de la confirmación: es Obs., no contractual.

## 8. Estado
- **Estado:** `CANDIDATO`
- **Decisión humana:** `PENDIENTE`

## Gate de la QA · 2026-12-12 · excepción

| Qué | Registro |
|---|---|
| **Decisión** | Acepta `mensajeExito` con la rúbrica en **11/12**, como **excepción de QA**. El puntaje no se modifica. |
| **Motivo (de la QA)** | El `data-testid="register-success"` fue verificado en runtime, es único y evita depender de un texto no contractual. |
| **Ejercitado después** | `tests/e2e/registro-final.spec.ts` CP-01 y la precondición de CP-12, en verde (ver `reports/automatizar-caso-report.md`). |

La firma de esta excepción es de la QA; este bloque solo la transcribe.

---

# Corrida del 2026-12-13 · `mensajeErrorEmail` (rechazo por email duplicado)

> Se agrega debajo para no pisar las corridas anteriores ni sus firmas.

## 1. Resultado
`VERIFICACIÓN NO SUPERADA` — rúbrica **11/12**, exit code `0`. Falta un punto en Locators (ver 3).
No hubo segundo intento: la única corrección que subiría el puntaje es `getByText` sobre un texto que
producto no definió, el mismo motivo por el que se descartó en la corrida del 2026-12-12. Lo decide
la QA en el gate.

## 2. Datos
- **Intento:** 1 de 3
- **POM:** `pages/registro.page.ts`
- **TEST:** `tests/e2e/registro.spec.ts`
- **EVIDENCIA_HTML:** `outerHTML` capturado del DOM real con Playwright el 2026-12-13, inspección
  autorizada por la QA: alta por UI con `Ana Perez`,
  `qa.reg.dup.b3026488-4cc3-40bd-bb44-9e0e9eaedf1c@example.com`, `pepito123`, `25` (`201`) y segundo
  envío del mismo email en la misma página (`POST /api/register` → `422`). No se creó archivo en
  `evidence/`. Copia literal del nodo, dentro del `<div>` del campo email:

  ```html
  <p class="mt-1.5 text-xs text-danger" data-testid="register-email-error">Este email ya está registrado</p>
  ```

  En la misma página: `register-success` → 0 coincidencias. El `<input id="email">` no tiene
  `aria-describedby` ni `aria-invalid`; el `<p>` no tiene rol. El único `role="alert"` es el
  anunciador de rutas de Next.js.
- **MAPA:** `docs/mapa-selectores.md`
- **URL:** `/registro`
- **REFERENCIA:** `pages/login.page.ts`

## 3. Rúbrica
| Criterio | Puntaje | Detalle / Líneas citadas |
|---|---|---|
| Locators | 2/3 | L34 `getByTestId('register-email-error')` no es semántico. Orden del paso 5: no hay etiqueta ni rol (el `<p>` no está asociado al campo); no hay placeholder; `getByText('Este email ya está registrado')` existiría, pero `docs/HU-registro.md` dice «Los textos de los mensajes de error todavía no están definidos por producto». Razón del test id en L33. |
| Aserciones fuera | 3/3 | Cero `expect`; `mensajeErrorEmail` expuesto como propiedad `readonly` (L22). |
| Estructura | 3/3 | `readonly page` (L15), locators `readonly` (L16-22) inicializados en el constructor (L24-35). |
| Acciones | 3/3 | `goto()` y `registrarse` sin cambios (L37-49). |
| **Total** | **11/12** | |

## 4. Origen de los locators
| Propiedad | Locator | Línea HTML | Fila del mapa |
|---|---|---|---|
| `mensajeErrorEmail` | `page.getByTestId('register-email-error')` | `outerHTML` de la sección 2 (única línea) | `SIN FILA`. Antecedentes del mismo tipo: `login-error` y `register-success` |

Los seis locators anteriores no cambiaron.

## 5. Evidencia ejecutable
- **Comando:** `npx playwright test tests/e2e/registro.spec.ts`
- **Exit code:** `0`
- **Pasados:** `2`
- **Fallidos:** `0`
- **Duración:** `7.1s`
- **Salida del runner:**
```text
Running 2 tests using 1 worker

  ✓  1 …spec.ts:11:5 › línea base: los tres campos del page object a mano (4.1s)
  ✓  2 …egistro.spec.ts:19:5 › completo: los cinco controles del registro (1.1s)

  2 passed (7.1s)
```
- **Control que no opina** (equivalente PowerShell: `Select-String -Path tests/e2e/registro.spec.ts, tests/fixtures.ts -Pattern "new RegistroPage\(page\)"`):
```text
tests\fixtures.ts:16:        const registroPage = new RegistroPage(page);
```

## 6. Cambios por intento
- **Intento 1:** solo `pages/registro.page.ts` (L7 comentario de origen, L22 propiedad, L33-34
  razón e inicialización) y este reporte.

## 7. Alcance
- Este verde **no ejercita** `mensajeErrorEmail`: lo ejercita CP-10
  (`tests/integrado/registro-duplicado.spec.ts`).
- Solo se observó el nodo en un rechazo **por email duplicado dentro de la misma sesión**. No se
  observó qué muestra la UI en otros rechazos del campo email (formato, vacío).
- No demuestra el texto del mensaje: Obs., no contractual.

## 8. Estado
- **Estado:** `CANDIDATO`
- **Decisión humana:** `PENDIENTE` (excepción 11/12, como en la corrida del 2026-12-12)

## Gate de la QA · 2026-12-13 · excepción

| Qué | Registro |
|---|---|
| **Decisión** | Acepta `mensajeErrorEmail` con la rúbrica en **11/12**, como **excepción de QA**. El puntaje no se modifica. |
| **Motivo (de la QA)** | El test id fue verificado en runtime y no existe un locator semántico adecuado. |
| **Ejercitado después** | `tests/integrado/registro-duplicado.spec.ts` CP-10, en verde, y en la prueba de control, en rojo como se esperaba (ver `reports/automatizar-caso-report.md`, CP-10 §6 y §7). |

La firma de esta excepción es de la QA; este bloque solo la transcribe.