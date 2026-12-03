# @caeher/ui-native

Librería de componentes **React Native / Expo** del design system [Caeher](https://caeher.github.io/caeher-ui/), alineada visual y en API con [@caeher/ui](https://www.npmjs.com/package/@caeher/ui) (web).

- **Stack:** Expo, NativeWind (Tailwind), `class-variance-authority`, `@rn-primitives`, `lucide-react-native`, Reanimated.
- **Tema:** solo oscuro; tokens equivalentes a `theme.css` de `@caeher/ui`.
- **Monorepo:** `packages/ui` (librería) y `apps/example` (catálogo en dispositivo).

## Desarrollo local

Requisitos: **Node.js 20+**, npm 10+.

```bash
# Desde la raíz del repo
npm install
npm run typecheck
npm run lint
```

### Checks antes de merge

En **pull requests** (y en cada push a `main`) corre el workflow de GitHub Actions **[CI](.github/workflows/ci.yml)**. Todos los jobs deben estar en verde antes de fusionar:

| Job | Qué valida |
| --- | --- |
| **typecheck** | `npm run typecheck` en la raíz (workspaces `packages/ui` y `apps/example`) |
| **lint** | `npm run lint` (ESLint sobre `packages/ui` y `apps/example`) |
| **example export** | `npx expo export --platform android` y `npx expo export --platform ios` en `apps/example` (sin dispositivo ni secretos) |

App de ejemplo (catálogo en dispositivo):

```bash
npm run example
# o: npm run start -w @caeher/example
```

Abre **Expo Go** (SDK 58) o un emulador con `a` / `i` en la terminal de Metro. La app usa tema oscuro, **NativeWind v5** (RC) y consume el paquete `@caeher/ui-native` vía workspaces.

Validar bundles sin dispositivo (desde `apps/example`):

```bash
npx expo export --platform android
npx expo export --platform ios
```

## Estado

Monorepo **Expo SDK 58** con `packages/ui` (stub) y `apps/example` (scaffold del catálogo). El resto del [backlog](https://github.com/caeher/caeher-ui-native/issues) (**46 issues**, milestones **M0–M6**) sigue abierto hasta cerrar **M0 Fundaciones**.

| Milestone | Enfoque |
| --- | --- |
| [M0 Fundaciones](https://github.com/caeher/caeher-ui-native/milestone/1) | Monorepo, tokens, tipografía, catálogo, a11y, CI |
| [M1 Átomos](https://github.com/caeher/caeher-ui-native/milestone/2) | Button, Badge, Card, feedback |
| [M2 Formularios](https://github.com/caeher/caeher-ui-native/milestone/3) | Controles y campos compuestos |
| [M3 Capas](https://github.com/caeher/caeher-ui-native/milestone/4) | Overlays, toast, command |
| [M4 Caeher](https://github.com/caeher/caeher-ui-native/milestone/5) | Portafolio, motion, charts |
| [M5 IA](https://github.com/caeher/caeher-ui-native/milestone/6) | UI de chat (sin SDK) |
| [M6 Release](https://github.com/caeher/caeher-ui-native/milestone/7) | Paridad, catálogo, npm |

Definición de issues en [`scripts/backlog-issues.json`](scripts/backlog-issues.json). Para reproducir en un repo vacío: `scripts/create-backlog-issues.ps1`.

## Referencia web

Documentación y catálogo de paridad: [caeher-ui](https://github.com/caeher/caeher-ui) · [docs](https://caeher.github.io/caeher-ui/)

## Licencia

MIT — ver [LICENSE](LICENSE).