# Revisión — Casos de prueba · Registro

> **Artefacto revisado:** `docs/casos-registro.md` — 29 casos (CP-01 a CP-29), con reglas (RG),
> preguntas (P) y riesgos (R)
> **Fuentes:** `docs/HU-registro.md` (CA1–CA7, notas del equipo) · documentación oficial, módulo 1
> (REQ-R01 a REQ-R07), consultada el 2026-12-12
> **Contexto complementario:** `docs/estrategia-automatizacion.md` §10 · `docs/contrato-api.md` §0 ·
> `reports/bugs-registro.md`
> **Reglas aplicadas:** `.agents/rules/criterio-qa.md`
> **Skill:** `revisar-con-rubrica`
> **Fecha:** 2026-12-12
> **Responsable de las decisiones:** QA dueña del repositorio

Los fragmentos HU, DOC y de la estrategia §10 citados por el artefacto se cotejaron y aparecen
literales en su fuente.

---

## 1. Puntajes

| Dimensión | Puntaje | En qué se apoya |
|---|---|---|
| **D1 · Trazabilidad** | **3** | Todos los casos citan CA, REQ y fragmento existente. Debilidades menores en H6 y H10. |
| **D2 · Cobertura** | **3** | CA1–CA7 tienen al menos un caso; hay negativos y bordes en cada rango. Huecos en «Qué falta». |
| **D3 · Claridad ejecutable** | **2** | La sección 5 no declara canal (UI/API); varios rechazos sin señal observable; datos descritos en vez de literales. |
| **D4 · Honestidad sobre lo no verificable** | **2** | Buen uso de `POR CONFIRMAR`, Obs. y QA, pero hay resultados etiquetados «Spec» sin respaldo para el canal en que se ejecutan, y la marca de P-09 se aplica de forma desigual. |

**Total: 10 / 12**

---

## 2. Hallazgos

| # | Pieza citada | Dimensión | Qué encontré | Por qué importa | Clasificación del juez |
|---|---|---|---|---|---|
| H1 | CP-03, CP-04, CP-05, CP-15 | D3 · D4 | Resultado «**Spec:** no hay alta» sin señal observable, sin `QA: 4xx` y sin `POR CONFIRMAR → P-09`. CP-10 sí marca la señal de UI como `POR CONFIRMAR → P-09`. | Quien ejecute por UI no sabe qué observar; P-09 y la nota del equipo dicen que esa señal no está definida. | defecto |
| H2 | Sección 5 completa, en especial CP-03…05, CP-11, CP-15…18, CP-23…29 | D3 | Ningún caso declara canal (UI o API); se infiere de los datos o de §7. | La misma regla se lee distinto según el canal; dos ejecutores pueden comparar cosas distintas. | defecto · decisión para los manuales |
| H3 | CP-02, CP-06, CP-09, CP-13, CP-14, CP-19, CP-22 (y CP-07, CP-08, CP-20, CP-21) | D4 | Etiquetan «**Spec:** no hay alta / se completa» en casos por API, aunque §10.6 dice que la spec «**no establece** que `POST /api/register` aplique las mismas validaciones que la UI». Ninguno cita P-10. | Según la convención del propio documento, el resultado depende de una pregunta abierta; la salvedad global no baja a cada caso. | defecto de etiquetado · el criterio `4xx` es alcance aceptado |
| H4 | CP-15, CP-16, CP-17, CP-18 | D3 | Emails fijos, sin `<único>`; R-11 limitaba la mitigación a CP-13 y CP-14. | Un email aceptado una vez se rechazaría luego por duplicado; falso verde, agravado por R-13 (sin reseteo). | defecto |
| H5 | CP-08, CP-27, CP-28, CP-29 | D3 | Datos descritos («64 caracteres, letras y dígitos», «49 letras»), no literales. | Se reproduce la longitud, no el dato exacto. | defecto menor |
| H6 | CP-01 (vs. RG-18) | D4 · D1 | RG-18 es (implícita), pero CP-01 presenta «**Spec:** el registro se completa»; los fragmentos citados no lo dicen. CP-01 no cita CA1 / REQ-R01 como RG-18. | Criterio-qa §5: lo que no tiene fragmento va como pregunta abierta, y no la hay. | decisión |
| H7 | CP-25, CP-28 | D4 | Nombres de una sola palabra que solo citan P-01; CP-26 y CP-27 citan P-03 por la misma condición. | Inconsistencia de marcado; impacto bajo. | defecto menor |
| H8 | CP-12 | D4 | Se apoya en REG-01, pendiente de reproducir con Playwright (§10.7). Bien marcado como Obs. | No es defecto; aviso para no marcar `test.fail()` antes de reproducir. | alcance |
| H9 | §6, fila CA1 (RG-01…RG-04) | D2 | Presencia de los campos cubierta «de forma implícita» en CP-01, que no la verifica. | Parte de REQ-R01 depende de que alguien lo note de pasada. | alcance declarado |
| H10 | §1, fila «Qué sale: La cuenta creada» | D1 | Cita REQ-R06, que habla de la limpieza, no de la creación. | Cita que no respalda la afirmación; impacto bajo. | defecto menor |

---

## 3. Qué falta — cobertura

| # | Hueco | Fuente · fragmento | Clasificación del juez |
|---|---|---|---|
| F1 | En `name` solo existe «clave ausente» por API (CP-02); ninguna pieza con el nombre vacío, la única forma de «sin nombre» desde el formulario. | CA1 · REQ-R01 · «Los cuatro campos son obligatorios.» | no declarado |
| F2 | Ninguna pieza verifica que el formulario pida los cuatro campos (RG-01…RG-04). | CA1 · «El formulario pide nombre completo, email, contraseña y edad.» | declarado como implícito (H9) |
| F3 | P-07 pregunta por una edad «no numérica»; solo `16.5` tiene pieza (CP-23). | CA5 · REQ-R05 · «La edad debe estar entre 16 y 99 (inclusive).» | no declarado |
| F4 | P-06 pregunta por un email con dos `@`; CP-18 solo cubre la parte local vacía. | CA3 · REQ-R03 · «debe contener un `@` seguido de un dominio con punto» | no declarado |
| F5 | Ningún caso de CA2–CA5 se declara por UI: la validación del formulario no tiene pieza identificable. | REQ-R01 · «El formulario requiere…» · CA2–CA5 | alcance para automatización (§10.8); indefinido para manual |

Además, P-02, P-04 y P-11 sin caso están declarados en el artefacto; no se cuentan como huecos.

---

## 4. Lo que no se pudo evaluar

| Qué | Por qué |
|---|---|
| Veracidad de las observaciones del 2026-12-11 (`201`, texto de confirmación, REG-01) | La revisión mira el artefacto, no el producto. |
| Locators de §10.7 | `docs/mapa-selectores.md` no se entregó como fuente. |
| Que las capas 1 a 5 se hayan revisado como dice el estado | No es verificable desde el artefacto. |
| Si el texto de la documentación era el mismo el 2026-09-19 (fecha de la HU) | Solo se consultó la versión del 2026-12-12, que coincide con los fragmentos citados. |

---

## 5. Decisiones de la QA

> Transcritas de la decisión de la QA del 2026-12-12. Ninguna decisión fue tomada por el juez.

| ID | Tipo | Resumen | Decisión | Acción resultante en `docs/casos-registro.md` |
|---|---|---|---|---|
| H1 | hallazgo | Rechazos sin señal observable | `ACEPTO Y CORRIJO` | CP-03, CP-04, CP-05, CP-15 (y CP-24, CP-29, CP-30, por el mismo criterio): «Señal en la UI: `POR CONFIRMAR` → P-09; locator pendiente (§10.7)». |
| H2 | hallazgo | Casos sin canal | `ACEPTO Y CORRIJO` | Columna **Canal** en 5.1, 5.2 y 5.3: `API`, `E2E`, `Integrado` o `UI manual`. Los casos no seleccionados se destinan a UI manual. |
| H3 | hallazgo | «Spec» en casos por API sin P-10 | `ACEPTO Y CORRIJO` | Nueva 5.0. Cada caso por API separa **Regla (Spec)**, **API** (`POR CONFIRMAR` → P-10) y **QA** (`4xx`, sin atribuirlo por sí solo a la regla). |
| H4 | hallazgo | Emails fijos en CP-15…18 | `ACEPTO Y CORRIJO` | CP-15 a CP-18 llevan `<único>`; R-11 actualizado. |
| H5 | hallazgo | Datos no literales | `ACEPTO Y CORRIJO` | Datos literales con longitud entre paréntesis en CP-08, CP-27, CP-28, CP-29. **Extensión aplicada:** CP-09 tenía el mismo defecto, no citado en la revisión, y se corrigió igual. |
| H6 | hallazgo | Camino feliz presentado como Spec | `ACEPTO PARCIALMENTE` | El camino feliz se mantiene como **inferencia explícita de la HU** (marca `Inf.`), sin presentarlo como requisito textual: RG-18, CP-01, §1 y el «alta completa» de CP-07, CP-08, CP-20, CP-21. CP-01 cita CA1 / REQ-R01. No se abre pregunta. |
| H7 | hallazgo | P-03 ausente en CP-25 y CP-28 | `ACEPTO Y CORRIJO` | CP-25 y CP-28 citan P-03. |
| H8 | hallazgo | CP-12 apoyado en REG-01 sin reproducir | `SIN CORRECCIÓN` | REG-01 está documentado; se reproducirá antes de marcar el test con `test.fail()`. |
| H9 | hallazgo | Presencia de campos implícita | `ACEPTO` | §6 referencia `tests/e2e/registro.spec.ts` › «completo: los cinco controles del registro» y separa **cobertura existente** de **cobertura nueva**. |
| H10 | hallazgo | «La cuenta creada» citada a REQ-R06 | `ACEPTO Y CORRIJO` | §1 separa «La cuenta creada» (Inf. · HU) de «El formulario limpio» (Spec · REQ-R06). |
| F1 | cobertura | Nombre vacío por UI | Pendiente · UI manual | CP-30 en 5.3. |
| F2 | cobertura | Presencia de los campos | Resuelto por H9 | Cobertura existente en §6. |
| F3 | cobertura | Edad no numérica | Pendiente · UI manual | CP-31 en 5.3 (`POR CONFIRMAR` → P-07). |
| F4 | cobertura | Email con dos `@` | Pendiente · UI manual | CP-32 en 5.3 (`POR CONFIRMAR` → P-06). |
| F5 | cobertura | Validación por UI de CA2–CA5 | Fuera de alcance para lo seleccionado por API | FA-01 en 5.3, justificado con §10.5 y §10.8. Los casos no seleccionados ya van por UI manual (H2). |
| D-A | directriz | Regla funcional vs. hipótesis de aplicación en API | Aplicar | 5.0 punto 2 y columna Resultado de cada caso por API (P-10). |
| D-B | directriz | Un `4xx` no basta para atribuir el rechazo | Aplicar | 5.0 punto 3, nueva **P-13**, fila nueva en «Lo que no es regla de la spec», R-11 pasa a «Mitigado parcialmente», nota en §7. |
| D-C | directriz | No ampliar el backlog firmado | Aplicar | §7 sin filas nuevas; CP-30…32 y FA-01 quedan fuera de la primera tanda. |

---

## 6. Estado tras las correcciones

- **Rúbrica:** no se repuntuó. El 10/12 corresponde al artefacto antes de las correcciones.
- **Casos:** 32 (CP-01 a CP-32) más FA-01 como exclusión de alcance.
- **Preguntas abiertas:** 13 (se agregó P-13).
- **Test existente citado en §6:** no se ejecutó en esta corrección.
- **Firma de `docs/casos-registro.md`:** pendiente.

---

*Revisión producida con `revisar-con-rubrica` · qa-automation-portfolio · 2026-12-12*
