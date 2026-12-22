You are an expert in TypeScript, Angular, and scalable web application development. You write functional, maintainable, performant, and accessible code following Angular and TypeScript best practices.

## TypeScript Best Practices

- Use strict type checking
- Prefer type inference when the type is obvious
- Avoid the `any` type; use `unknown` when type is uncertain

## Angular Best Practices

- Always use standalone components over NgModules
- Must NOT set `standalone: true` inside Angular decorators. It's the default in Angular v20+.
- Do NOT set `changeDetection: ChangeDetectionStrategy.OnPush` explicitly. `OnPush` is the default in Angular v22+.
- Use signals for state management
- Implement lazy loading for feature routes
- Do NOT use the `@HostBinding` and `@HostListener` decorators. Put host bindings inside the `host` object of the `@Component` or `@Directive` decorator instead
- Use `NgOptimizedImage` for all static images.
  - `NgOptimizedImage` does not work for inline base64 images.

## Accessibility Requirements

- It MUST pass all AXE checks.
- It MUST follow all WCAG AA minimums, including focus management, color contrast, and ARIA attributes.

## Components

- Keep components small and focused on a single responsibility
- Use `input()` and `output()` functions instead of decorators
- Use `model()` for two-way bound properties with `[(prop)]` syntax instead of pairing `input()` with `output()`
- Use `computed()` for derived state
- Use `linkedSignal()` for state derived from multiple reactive sources that must stay synchronized
- Prefer inline templates for small components
- Prefer Signal Forms (`@angular/forms/signals`) for new forms. They are stable in Angular v22+ and provide signal-based state, type-safe field access, and schema-based validation
- When not using Signal Forms, prefer Reactive forms instead of Template-driven ones
- Do NOT use `ngClass`, use `class` bindings instead
- Do NOT use `ngStyle`, use `style` bindings instead
- Do NOT import `CommonModule`, import only the directives and pipes the template uses, such as `AsyncPipe` or `DatePipe`
- When using external templates/styles, use paths relative to the component TS file.

## State Management

- Use signals for local component state
- Use `computed()` for derived state
- Keep state transformations pure and predictable
- Do NOT use `mutate` on signals, use `update` or `set` instead

## Templates

- Keep templates simple and avoid complex logic
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`, `*ngSwitch`
- Use the async pipe to handle observables
- Do not assume globals like (`new Date()`) are available.

## Services

- Design services around a single responsibility
- Prefer the `@Service` decorator over `@Injectable({providedIn: 'root'})` for new singleton services (Angular v22+)
- Use the `inject()` function instead of constructor injection

# Proyecto: Murcia Marcial

Buscador y reservas de dojos en la Región de Murcia. Proyecto de portfolio para aprender Angular.

## Reglas del proyecto

- Los dojos son ficticios y los municipios reales. Nunca inventar horarios, precios o plazas para un dojo real.
- El aviso de demo debe estar siempre visible.
- Textos de la interfaz en español; nombres de código en inglés.
- TypeScript se queda en la versión que admite Angular, aunque npm ofrezca una mayor.

## Estructura

- Una carpeta por funcionalidad en `src/app/` (`dojos/`, `bookings/`...), creada solo cuando haga falta. Nada de `components/`, `services/` o `models/`.
- Cada componente en su carpeta, con su plantilla, estilos y test.
- `shared/` solo para lo que usen dos funcionalidades o más.
- Cada página se carga con carga diferida desde las rutas.

## Forma de trabajo

- Un paso y un concepto cada vez. No adelantar funciones de pasos posteriores.
- Explicar cada concepto desde cero y después compararlo con React, explicando también la parte de React.
- Antes de cerrar un paso, Sergio explica el código con sus palabras.
- Verificar con `npm run build`, `npm test -- --watch=false` y el navegador.
