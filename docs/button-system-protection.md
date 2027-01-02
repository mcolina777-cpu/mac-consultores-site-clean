# Protección del Sistema Visual de Botones

> **Estado visual actual:** El usuario confirmó la aprobación visual **local** de los botones actuales (sin que ello constituya verificación en producción ni prueba táctil automatizada). Este documento protege el **proceso de trabajo** y los **cambios compartidos** del sistema de botones.

## 1. Reglas de trabajo protegidas (obligatorias)

1. **Alcance estricto:** Las tareas ajenas al sistema de botones —menú de navegación, nuevas secciones, contenido, imágenes, traducciones o maquetación— **no autorizan** cambios en sus estilos ni en su lógica compartidos.
2. **Autorización explícita:** Modificar tokens globales (`:root`), selectores compartidos (`.btn`, `.btn-primary`, `.btn-secondary`, `.btn-outline`, `.footer-cta-btn`, `.hero-audio-btn`, etc.), estados `:hover` / `:active` / `:focus` / `:focus-visible`, la clase `.is-touch-active` o `src/components/TouchActiveEnabler.tsx` requiere autorización explícita y específica del usuario.
3. **Sin uniformación no autorizada:** No se puede uniformar el aspecto de `primary`, `secondary`, `outline`, el CTA del footer u otros controles sin autorización. Cada variante conserva su tratamiento propio.
4. **Análisis previo obligatorio:** Antes de proponer un cambio compartido se debe identificar su alcance real, las variantes afectadas, los `@media` queries involucrados, el orden de cascada y el comportamiento de interacción (ratón, teclado y táctil).
5. **Declaraciones exactas antes de editar:** Antes de modificar código, deben presentarse las declaraciones CSS o lógicas exactas que se cambiarán y sus efectos previstos.
6. **Preservación de cambios locales:** Los cambios locales previos del usuario deben conservarse intactos y distinguirse claramente del trabajo nuevo.
7. **Sin cambios «de paso»:** Ninguna tarea justifica ajustes visuales «de paso», limpiezas ni refactorizaciones no solicitadas en botones o en su hoja de estilos compartida.
8. **Auditoría del diff final:** La revisión final del `git diff` debe comprobar y reportar explícitamente cualquier modificación fuera del alcance autorizado.
9. **Rigor en la evidencia:** Una deducción a partir del código nunca debe presentarse como estilo computado (`getComputedStyle`) ni como prueba táctil real en dispositivo.
10. **Control de publicación:** No se realizará `git commit`, `git push` ni despliegue sin autorización explícita del usuario.

## 2. Separación entre reglas protegidas y criterios visuales

| Elemento | Estado |
| :--- | :--- |
| Reglas de gobernanza y alcance de este documento | **Protegidas (vigentes)** |
| Botones principales (`.btn-primary`, `.page-servicios .bg-soft .btn-primary`, `.form-card .btn`): conservar `var(--primary)` (`#003865`) en reposo e interacción (`:hover`, `:active`, `:focus`, `.is-touch-active`), texto blanco e indicadores dorados | **Aprobado visualmente en local (no verificado en producción ni con prueba táctil automatizada)** |
| `.btn-outline` y `.btn-secondary`: conservar sus diferencias de reposo y usar relleno azul translúcido `rgba(0, 56, 101, 0.28)`, texto `var(--primary-dark)` y borde `var(--primary-dark)` en interacción sobre fondos claros sin fondo sólido casi negro | **Aprobado visualmente en local (no verificado en producción ni con prueba táctil automatizada)** |
| `.hero .btn-outline` (y todo `outline` sobre fondos oscuros): durante la interacción debe conservar texto (`var(--text-white)`) y borde (`var(--accent-light)`) claros; no se le puede aplicar automáticamente el texto oscuro usado sobre fondos claros | **Aprobado visualmente en local (no verificado en producción ni con prueba táctil automatizada)** |
| `.footer-cta-btn` y `.hero-audio-btn` en `≤1024px` | **Aprobado visualmente en local (no verificado en producción ni con prueba táctil automatizada)** |
| Uso de `src/components/TouchActiveEnabler.tsx` | **Sin cambios por defecto** (requiere autorización) |

## 3. Archivos y zonas cubiertas por esta protección

- `src/app/globals.css`:
  - Tokens de marca en `:root` (`--primary`, `--primary-dark`, `--accent`, `--accent-light`).
  - Sistema base de botones (`.btn`, `.btn-primary`, `.btn-outline`, `.btn-secondary` y sus pseudoestados).
  - Bloque `@media (max-width: 1024px)` de respuesta táctil y neutralización de `:hover` / `:focus` (incluida `.is-touch-active`).
- `src/components/TouchActiveEnabler.tsx` y su montaje en `src/app/[locale]/layout.tsx`.
- Variantes contextuales que reutilicen estas clases en `src/components/` y `src/app/`.
