import { randomUUID } from 'node:crypto';
import { test, expect } from '../fixtures';
import { RegistroService, type DatosRegistro } from '../../services/registro.service';

// Caso CP-10 · Ítem R8 · REQ-R07
// Fuente: HU CA7 · REQ-R07: «No se puede registrar un email que ya existe en el sistema.»
// Alcance (QA, 2026-12-13): duplicado dentro de la misma sesión ash_session. Entre sesiones distintas
// el producto acepta el duplicado: AMBIGÜEDAD_DE_LA_FUENTE, pendiente de producto (estrategia §10.4).
// No demuestra: que el rechazo se deba al duplicado y no a otra causa (P-09, P-13), que no exista una
// segunda cuenta en el servidor, el duplicado con otras mayúsculas (P-08) ni altas simultáneas.
test('R8 · REQ-R07 · CP-10 · un email ya registrado por API en la misma sesión es rechazado por la UI', async ({ registroPage }) => {
  // Dato que conecta API y UI: el email, generado una sola vez. El resto son los datos base de CP-01.
  const datos: DatosRegistro = { name: 'Ana Perez', email: `qa.reg.dup.${randomUUID()}@example.com`, password: 'pepito123', age: '25' };
  // page.request comparte cookies con el navegador; la fixture `registro` usa un contexto aparte.
  const registro = new RegistroService(registroPage.page.request);

  // PREPARAR · 2xx: criterio QA §10.6; el 201 es Obs. (contrato §0)
  const alta = await registro.registrar(datos);
  const mensajeAlta = `preparación: se esperaba 2xx y llegó ${alta.status()}; sin alta previa no hay duplicado`;
  expect(alta.status(), mensajeAlta).toBeGreaterThanOrEqual(200);
  expect(alta.status(), mensajeAlta).toBeLessThan(300);

  // ACTUAR
  const respuestaUi = registroPage.page.waitForResponse(
    (r) => new URL(r.url()).pathname === '/api/register' && r.request().method() === 'POST',
  );
  await registroPage.registrarse(datos.name, datos.email, datos.password, datos.age);
  const intento = await respuestaUi;

  // VERIFICAR · lo que sí pasa: la señal de rechazo (sin afirmar su texto, que producto no definió)
  await expect(registroPage.mensajeErrorEmail).toBeVisible();
  // Lo que sí pasa: el servidor rechazó el alta (criterio QA §10.6, complementario)
  const mensajeRechazo = `CP-10: se esperaba 4xx y llegó ${intento.status()}. Un 4xx no prueba por sí solo la causa (P-13).`;
  expect(intento.status(), mensajeRechazo).toBeGreaterThanOrEqual(400);
  expect(intento.status(), mensajeRechazo).toBeLessThan(500);
  // Lo que no pasa: la confirmación. Va después de la señal, cuando la UI ya procesó la respuesta.
  await expect(registroPage.mensajeExito).toBeHidden();
});
