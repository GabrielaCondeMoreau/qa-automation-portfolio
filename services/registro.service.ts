// POST /api/register · docs/contrato-api.md §0 (endpoint y payload observados, no contractuales).
// Como CursosService: habla con la API y devuelve la respuesta. Ningún expect.

import { type APIRequestContext } from '@playwright/test';

export type DatosRegistro = {
  name: string;
  email: string;
  password: string;
  age: string;
};

export class RegistroService {
  readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async registrar(datos: DatosRegistro) {
    return this.request.post('/api/register', { data: datos });
  }

  async registrarSinNombre(datos: Omit<DatosRegistro, 'name'>) {
    return this.request.post('/api/register', { data: datos });
  }
}
