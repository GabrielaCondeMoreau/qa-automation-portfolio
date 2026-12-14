# Entrega final – La Ruta de Transformación

**Alumna:** Gabriela Conde Moreau  
**Zona seleccionada:** Registro de estudiantes (`/registro`)  
**Requerimientos:** REQ-R01 a REQ-R07.  
**Tecnologías:** Playwright, TypeScript, GitHub Actions y automatización asistida por agentes de IA.

## 1. Enlaces de entrega

- [Repositorio – Rama entrega-final](https://github.com/GabrielaCondeMoreau/qa-automation-portfolio/tree/entrega-final)
- [Ejecución del pipeline en GitHub Actions](https://github.com/GabrielaCondeMoreau/qa-automation-portfolio/actions/runs/49182615575)
- [Log de ejecución de los tests](https://github.com/GabrielaCondeMoreau/qa-automation-portfolio/actions/runs/49182615575/job/151298856602)

## 2. Entregables

| Entregable | Evidencia |
|---|---|
| Estrategia de automatización | [estrategia-automatizacion.md](docs/estrategia-automatizacion.md) |
| Diseño de 32 casos de prueba | [casos-registro.md](docs/casos-registro.md) |
| Revisión mediante rúbrica | [revision-registro.md](docs/revision-registro.md) |
| Tests E2E | [registro-final.spec.ts](tests/e2e/registro-final.spec.ts) |
| Tests API | [registro.api.spec.ts](tests/api/registro.api.spec.ts) |
| Test integrado | [registro-duplicado.spec.ts](tests/integrado/registro-duplicado.spec.ts) |
| Contrato API | [contrato-api.md](docs/contrato-api.md) |
| Reporte de bug propio | [bugs-registro.md](reports/bugs-registro.md) |
| Pipeline CI/CD | [playwright.yml](.github/workflows/playwright.yml) |

## 3. Resultados de automatización

Se incorporaron 14 tests nuevos:

- 2 tests E2E.
- 11 tests API.
- 1 test integrado.

La ejecución completa, incluyendo los tests anteriores del proyecto, arrojó los siguientes resultados tanto en local como en GitHub Actions:

| Resultado | Cantidad |
|---|---:|
| Tests ejecutados | 44 |
| Passed (incluye fallos esperados) | 41 |
| Failed | 3 |

Los tres fallos corresponden a dos discrepancias de la API de registro, pendientes de confirmación por producto, y un defecto previamente identificado en el módulo de inscripción, fuera del alcance seleccionado.

| Caso | Resultado esperado | Resultado obtenido |
|---|---|---|
| CP-14 – REQ-R03 – Email sin dominio | HTTP 4xx | HTTP 201 |
| CP-09 – REQ-R04 – Contraseña de 65 caracteres | HTTP 4xx | HTTP 201 |
| Caso 5 – REQ-C06 – Inscripción con prerrequisito pendiente | HTTP 403 | HTTP 200 |

El pipeline conserva los fallos reales y publica el reporte de ejecución como artefacto.

## 4. Hallazgo propio

**REG-01 – Incumplimiento de REQ-R06.**

Después de un registro exitoso, el formulario conserva los datos ingresados en sus cuatro campos, incluida la contraseña.

El defecto fue identificado mediante exploración manual, reproducido mediante Playwright y documentado como fallo esperado utilizando `test.fail()`.

## 5. Uso de agentes de IA

Durante el desarrollo se utilizaron las skills del curso, con revisión humana de las propuestas, aprobación de planes, evaluación mediante rúbricas y documentación de las excepciones y decisiones de QA.

Los informes del trabajo realizado con los agentes se encuentran en:

- [Reporte de generación del Page Object](reports/pom-agent-report.md)
- [Reporte de automatización API](reports/api-agent-report-registro.md)
- [Reporte de automatización de casos](reports/automatizar-caso-report.md)

## 6. Consideraciones finales

Se mantuvo la distinción entre requerimientos documentados, comportamientos observados y criterios de QA.

El test integrado de email duplicado verifica el comportamiento dentro de una misma sesión. El alcance entre sesiones distintas queda pendiente de confirmación por producto (P-14).

Las pruebas de accesibilidad quedaron fuera del alcance por su carácter opcional.

**Estado del proyecto: finalizado y publicado.**
