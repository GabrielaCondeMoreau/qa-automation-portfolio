import { test, expect } from '../fixtures';
import { type DatosRegistro } from '../../services/registro.service';

// POST /api/register · backlog firmado R2, R4, R5 y R6 (docs/estrategia-automatizacion.md §10.4).
// Casos: docs/casos-registro.md §5 · ruta: docs/contrato-api.md §0.
// Requisito (Spec): REQ-R01, R03, R04 y R05 describen el FORMULARIO.
// Hipótesis API: que el endpoint aplique esas reglas es POR CONFIRMAR → P-10.
// Criterio QA (§10.6, no contractual): rechazo = 4xx; alta no rechazada = 2xx. Sin código ni mensaje concreto.
// Un 4xx es condición necesaria, no suficiente: no prueba qué validación lo causó → P-13.

function emailUnico(caso: string) {
    return `reg-api-${caso}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@example.com`;
}

// Datos base (casos-registro.md §5). Los cuatro como string: Obs. 2026-12-11, contrato §0, no regla.
function datosBase(caso: string): DatosRegistro {
    return { name: 'Ana Perez', email: emailUnico(caso), password: 'pepito123', age: '25' };
}

function esperarRechazo4xx(status: number, queSeProbaba: string) {
    const mensaje = `${queSeProbaba}: se esperaba 4xx (criterio QA §10.6) y llegó ${status}. ` +
        'Un 4xx tampoco probaría que el rechazo se debe a esta regla (P-13).';
    expect(status, mensaje).toBeGreaterThanOrEqual(400);
    expect(status, mensaje).toBeLessThan(500);
}

function esperarAlta2xx(status: number, queSeProbaba: string) {
    const mensaje = `${queSeProbaba}: se esperaba 2xx, alta no rechazada (criterio QA §10.6), y llegó ${status}. ` +
        'Un 2xx no prueba que la API valide la regla (P-10).';
    expect(status, mensaje).toBeGreaterThanOrEqual(200);
    expect(status, mensaje).toBeLessThan(300);
}

test.describe('R2 · campo obligatorio ausente', () => {
    test('CP-02 · REQ-R01 · sin la clave name, la API rechaza con 4xx', async ({ registro }) => {
        const { name: _omitido, ...sinNombre } = datosBase('cp02');

        const respuesta = await registro.registrarSinNombre(sinNombre);

        // HU CA1 · REQ-R01: «Los cuatro campos son obligatorios.»
        esperarRechazo4xx(respuesta.status(), 'CP-02, alta sin la clave name');
    });
});

test.describe('R4 · email inválido', () => {
    test('CP-13 · REQ-R03 · email sin @ es rechazado con 4xx', async ({ registro }) => {
        const datos = { ...datosBase('cp13'), email: `usuario-${Date.now()}-${Math.random().toString(36).slice(2, 8)}` };

        const respuesta = await registro.registrar(datos);

        // DOC REQ-R03: «Emails como `usuario@` o `usuario` no son válidos.»
        esperarRechazo4xx(respuesta.status(), `CP-13, email sin @ (${datos.email})`);
    });

    test('CP-14 · REQ-R03 · email sin dominio es rechazado con 4xx', async ({ registro }) => {
        const datos = { ...datosBase('cp14'), email: `usuario-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@` };

        const respuesta = await registro.registrar(datos);

        // DOC REQ-R03: «Emails como `usuario@` o `usuario` no son válidos.»
        esperarRechazo4xx(respuesta.status(), `CP-14, email sin dominio (${datos.email})`);
    });
});

test.describe('R5 · límites de la contraseña', () => {
    test('CP-06 · REQ-R04 · contraseña de 7 caracteres es rechazada con 4xx', async ({ registro }) => {
        const datos = { ...datosBase('cp06'), password: 'abc1234' };
        expect(datos.password).toHaveLength(7);

        const respuesta = await registro.registrar(datos);

        // DOC REQ-R04: «Una contraseña de 7 caracteres debe ser rechazada.»
        esperarRechazo4xx(respuesta.status(), 'CP-06, contraseña de 7 caracteres');
    });

    test('CP-07 · REQ-R04 · contraseña de 8 caracteres no impide el alta (2xx)', async ({ registro }) => {
        const datos = { ...datosBase('cp07'), password: 'abcd1234' };
        expect(datos.password).toHaveLength(8);

        const respuesta = await registro.registrar(datos);

        // HU CA4 · REQ-R04: «La contraseña debe tener entre 8 y 64 caracteres (inclusive).»
        esperarAlta2xx(respuesta.status(), 'CP-07, contraseña de 8 caracteres');
    });

    test('CP-08 · REQ-R04 · contraseña de 64 caracteres no impide el alta (2xx)', async ({ registro }) => {
        const datos = { ...datosBase('cp08'), password: 'abcdefgh12345678abcdefgh12345678abcdefgh12345678abcdefgh12345678' };
        expect(datos.password).toHaveLength(64);

        const respuesta = await registro.registrar(datos);

        // HU CA4 · REQ-R04: «La contraseña debe tener entre 8 y 64 caracteres (inclusive).»
        esperarAlta2xx(respuesta.status(), 'CP-08, contraseña de 64 caracteres');
    });

    test('CP-09 · REQ-R04 · contraseña de 65 caracteres es rechazada con 4xx', async ({ registro }) => {
        const datos = { ...datosBase('cp09'), password: 'abcdefgh12345678abcdefgh12345678abcdefgh12345678abcdefgh123456789' };
        expect(datos.password).toHaveLength(65);

        const respuesta = await registro.registrar(datos);

        // DOC REQ-R04: «Una de 65 también.»
        esperarRechazo4xx(respuesta.status(), 'CP-09, contraseña de 65 caracteres');
    });
});

test.describe('R6 · límites de la edad', () => {
    test('CP-19 · REQ-R05 · edad 15 es rechazada con 4xx', async ({ registro }) => {
        const datos = { ...datosBase('cp19'), age: '15' };

        const respuesta = await registro.registrar(datos);

        // HU CA5 · REQ-R05: «La edad debe estar entre 16 y 99 (inclusive).»
        esperarRechazo4xx(respuesta.status(), 'CP-19, edad 15');
    });

    test('CP-20 · REQ-R05 · edad 16 no impide el alta (2xx)', async ({ registro }) => {
        const datos = { ...datosBase('cp20'), age: '16' };

        const respuesta = await registro.registrar(datos);

        // HU CA5 · REQ-R05: «La edad debe estar entre 16 y 99 (inclusive).»
        esperarAlta2xx(respuesta.status(), 'CP-20, edad 16');
    });

    test('CP-21 · REQ-R05 · edad 99 no impide el alta (2xx)', async ({ registro }) => {
        const datos = { ...datosBase('cp21'), age: '99' };

        const respuesta = await registro.registrar(datos);

        // HU CA5 · REQ-R05: «La edad debe estar entre 16 y 99 (inclusive).»
        esperarAlta2xx(respuesta.status(), 'CP-21, edad 99');
    });

    test('CP-22 · REQ-R05 · edad 100 es rechazada con 4xx', async ({ registro }) => {
        const datos = { ...datosBase('cp22'), age: '100' };

        const respuesta = await registro.registrar(datos);

        // HU CA5 · REQ-R05: «La edad debe estar entre 16 y 99 (inclusive).»
        esperarRechazo4xx(respuesta.status(), 'CP-22, edad 100');
    });
});
