# REG-01 — El formulario no se limpia después de un registro exitoso

- Requerimiento: REQ-R06
- Fecha: 2026-12-11
- Entorno: playground, Chrome en Windows
- Severidad propuesta: Media. El alta funciona, pero el formulario conserva
  los datos ingresados, incluida la contraseña enmascarada.

## Pasos para reproducir

1. Abrir `/registro`.
2. Completar nombre, un email de prueba nuevo, una contraseña válida y edad 25.
3. Hacer clic en «Crear cuenta» una vez.

## Resultado esperado

Después del alta, los cuatro campos —nombre, email, contraseña y edad—
quedan vacíos.

## Resultado observado

La pantalla confirma el alta y `POST /api/register` devuelve `201 Created`,
pero los cuatro campos conservan los valores ingresados.

## Test automatizado · 2026-12-12

- **Test:** `tests/e2e/registro-final.spec.ts` ›
  `R7 · REQ-R06 · CP-12 · tras el alta los cuatro campos quedan vacíos (REG-01)`
- **Estado:** marcado con `test.fail()` vinculado a REG-01 y REQ-R06 desde el 2026-12-12. Cuando el
  bug se corrija, el test se pondrá rojo y habrá que quitar `test.fail()`.
- **Reproducción con Playwright** (antes de `test.fail()`), los cuatro campos tras el alta:

  ```text
  Locator: getByLabel('Nombre completo')  Expected: ""  Received: "Ana Perez"
  Locator: getByLabel('Email')            Expected: ""  Received: "qa.reg.8e95f854-c5b9-4822-a986-0b1626c5113f@example.com"
  Locator: getByLabel('Contraseña')       Expected: ""  Received: "pepito123"
  Locator: getByLabel('Edad')             Expected: ""  Received: "25"
  ```

- **Con `test.fail()`:** tres corridas consecutivas, exit code `0`, `2 passed` en las tres.
- **Evidencia:** `reports/automatizar-caso-report.md` §4, §6 y §10. Con `test.fail()`, la corrida
  solo deja `error-context.md` en `test-results/`: la captura y el `trace.zip` se generaron en las
  corridas previas a `test.fail()` y ya no se conservan (artefactos locales, se limpian en cada corrida).