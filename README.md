# ng-tooltip

An Angular library that extends tooltip functionality to support rendering **Angular templates** (as well as plain text) inside a tooltip overlay. Powered by the Angular CDK Overlay.

## Features

- Render any Angular `TemplateRef` inside a tooltip
- Plain string support
- Pass template context data
- Four configurable positions: `above`, `below`, `left`, `right` (with automatic fallback)
- Enable / disable tooltip dynamically
- Accessible: shows on `focusin`, hides on `focusout`
- Standalone directive (also ships an `NgTooltipModule` for module-based apps)

## Installation

```bash
npm install ng-tooltip
```

**Peer dependencies** (must be installed separately):

```bash
npm install @angular/cdk @angular/material
```

## Setup

### Standalone components (Angular 14+)

Import `NgTooltipModule` or the directive directly:

```typescript
import { NgTooltipModule } from 'ng-tooltip';

@Component({
  standalone: true,
  imports: [NgTooltipModule],
  // ...
})
export class MyComponent {}
```

Or import only the directive:

```typescript
import { NgTooltipDirective } from 'ng-tooltip';

@Component({
  standalone: true,
  imports: [NgTooltipDirective],
  // ...
})
export class MyComponent {}
```

> **Note:** The directive relies on Angular CDK's overlay infrastructure. Ensure `provideAnimations()` (or `provideNoopAnimations()`) is included in your application's root providers when bootstrapping.

```typescript
import { provideAnimations } from '@angular/platform-browser/animations';

bootstrapApplication(AppComponent, {
  providers: [provideAnimations()],
});
```

### Module-based apps

```typescript
import { NgTooltipModule } from 'ng-tooltip';

@NgModule({
  imports: [NgTooltipModule],
})
export class AppModule {}
```

## Usage

### Plain text tooltip

```html
<button [ngTooltip]="'Hello, I am a tooltip!'">Hover me</button>
```

### Template tooltip

```html
<ng-template #richTpl>
  <strong>Rich</strong> tooltip with <em>HTML</em> content!
</ng-template>

<button [ngTooltip]="richTpl">Hover me</button>
```

### Template tooltip with context

```html
<ng-template #greetTpl let-name>
  Hello, <strong>{{ name }}</strong>!
</ng-template>

<button [ngTooltip]="greetTpl" [tooltipContext]="{ $implicit: 'World' }">
  Hover me
</button>
```

### Tooltip position

```html
<button [ngTooltip]="'Above'" tooltipPosition="above">above</button>
<button [ngTooltip]="'Below'" tooltipPosition="below">below</button>
<button [ngTooltip]="'Left'"  tooltipPosition="left">left</button>
<button [ngTooltip]="'Right'" tooltipPosition="right">right</button>
```

### Disabled tooltip

```html
<button [ngTooltip]="'Hidden'" [tooltipDisabled]="true">No tooltip</button>
```

## API Reference

### `NgTooltipDirective` (`[ngTooltip]`)

| Input             | Type                              | Default   | Description                                        |
|-------------------|-----------------------------------|-----------|----------------------------------------------------|
| `ngTooltip`       | `string \| TemplateRef<unknown>`  | `''`      | Tooltip content: plain text or a template ref      |
| `tooltipContext`  | `Record<string, unknown>`         | `{}`      | Context object passed to the template              |
| `tooltipPosition` | `'above' \| 'below' \| 'left' \| 'right'` | `'below'` | Preferred placement of the tooltip  |
| `tooltipDisabled` | `boolean`                         | `false`   | When `true`, the tooltip is not shown              |

## Development

```bash
# Install dependencies
npm install

# Build the library
ng build ng-tooltip

# Run tests
ng test ng-tooltip

# Serve the demo app (requires the library to be built first)
ng serve demo
```
