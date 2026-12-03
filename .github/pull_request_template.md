## Descripción

<!-- Qué cambia este PR y por qué -->

## Tipo de cambio

- [ ] Componente nuevo o cambio en `packages/ui`
- [ ] Documentación / tooling
- [ ] App de ejemplo
- [ ] Otro

---

## Componentes en `packages/ui`

Si este PR añade o modifica un componente nativo, confirma la [checklist de accesibilidad](../docs/accessibility.md):

- [ ] **Rol** — `accessibilityRole` acorde al control
- [ ] **Nombre** — `accessibilityLabel` solo cuando hace falta; sin duplicar el texto del hijo
- [ ] **Estado** — `accessibilityState` (`disabled`, `selected`, `checked`, `expanded`, `busy`) cuando aplique
- [ ] **Foco** — control alcanzable; en modales el foco no cae al fondo
- [ ] **Contraste** — texto normal ≥ 4.5:1 sobre el tema oscuro; sin cuerpo en `text-dim` / tonos tenues sin verificar
- [ ] **44 pt** — área táctil mínima o `hitSlop` documentado
- [ ] **Movimiento** — animaciones respetan preferencia de movimiento reducido (si hay animación)

## Pruebas

<!-- Cómo verificaste el cambio (dispositivo, lector de pantalla, etc.) -->