import { randomUUID } from 'node:crypto';
import { test, expect } from '../fixtures';

// Datos base de docs/casos-registro.md §5; el email es único por test (estrategia §10.2).
const emailUnico = () => `qa.reg.${randomUUID()}@example.com`;

// Caso CP-01 · Ítem R1 · REQ-R01
// Alta con los cuatro campos válidos y un email nuevo. Que el alta se complete es inferencia de la HU.
// Fuente: docs/casos-registro.md CP-01 · HU: «crear mi cuenta con mis datos básicos».
test('R1 · REQ-R01 · CP-01 · alta con los cuatro campos válidos muestra la confirmación', async ({ registroPage }) => {
  // ACTUAR
  await registroPage.registrarse('Ana Perez', emailUnico(), 'pepito123', '25');

  // VERIFICAR
  await expect(registroPage.mensajeExito).toBeVisible();
});

// Caso CP-12 · Ítem R7 · REQ-R06 · bug REG-01
// Tras un alta exitosa, los cuatro campos quedan vacíos.
// Fuente: DOC REQ-R06: «Ningún campo debe conservar datos del registro anterior.»
test('R7 · REQ-R06 · CP-12 · tras el alta los cuatro campos quedan vacíos (REG-01)', async ({ registroPage }) => {
  // ACTUAR
  await registroPage.registrarse('Ana Perez', emailUnico(), 'pepito123', '25');

  // PRECONDICIÓN · el alta ocurrió; si no, el rojo no es de REG-01
  await expect(registroPage.mensajeExito).toBeVisible();

  // Fallo esperado desde 2026-12-12 · REG-01 (reports/bugs-registro.md) · REQ-R06. Quitar cuando REG-01 se corrija.
  test.fail(true, 'REG-01 · REQ-R06 · el formulario conserva los cuatro campos tras el alta · confirmado con Playwright el 2026-12-12');

  // VERIFICAR · soft y en paralelo: cada campo se informa aparte y sus esperas no se suman
  await Promise.all([
    expect.soft(registroPage.nombre).toHaveValue(''),
    expect.soft(registroPage.email).toHaveValue(''),
    expect.soft(registroPage.contrasena).toHaveValue(''),
    expect.soft(registroPage.edad).toHaveValue(''),
  ]);
});
