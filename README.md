# ng-tooltip

An Angular library that lets you render **plain strings or Angular `TemplateRef`s** inside a tooltip overlay, powered by [Angular CDK Overlay](https://material.angular.io/cdk/overlay/overview).

---

## Features

- 📝 Plain-string tooltips
- 🖼️ Rich template tooltips via `TemplateRef` + optional context object
- 📍 Four positions: `above` (default), `below`, `left`, `right` — with automatic fallback
- 🚫 Disable individual tooltips via `[ngTooltipDisabled]`
- ♿ Keyboard-accessible (shows on `focusin`, hides on `focusout`)
- 🏗️ Standalone directive — no NgModule required (though `TooltipModule` is also available)

---

## Installation

```bash
npm install ng-tooltip @angular/cdk
```

---

## Usage

### String tooltip (standalone import)

```typescript
// app.ts
import { TooltipDirective } from 'ng-tooltip';

@Component({
  imports: [TooltipDirective],
  template: `<button [ngTooltip]="'Hello world!'">Hover me</button>`,
})
export class AppComponent {}
```

### Template tooltip

```html
<ng-template #richTpl let-user>
  <strong>{{ user.name }}</strong> — {{ user.role }}
</ng-template>

<button
  [ngTooltip]="richTpl"
  [ngTooltipContext]="{ $implicit: { name: 'Ada', role: 'Engineer' } }"
>
  Hover for rich tooltip
</button>
```

### All inputs

| Input | Type | Default | Description |
|---|---|---|---|
| `[ngTooltip]` | `string \| TemplateRef<unknown>` | *(required)* | Tooltip content |
| `[ngTooltipContext]` | `Record<string, any>` | `{}` | Context passed to the template |
| `[ngTooltipPosition]` | `'above' \| 'below' \| 'left' \| 'right'` | `'above'` | Preferred position |
| `[ngTooltipDisabled]` | `boolean` | `false` | Disable the tooltip |

---

## Demo

```bash
# Build the library
ng build ng-tooltip

# Run the demo app
ng serve demo
```

---

## Project structure

```
projects/
├── ng-tooltip/            # The library
│   └── src/lib/
│       ├── tooltip.component.ts   # Tooltip overlay content
│       ├── tooltip.directive.ts   # Host directive ([ngTooltip])
│       └── tooltip.module.ts      # Optional NgModule
└── demo/                  # Demo application
```
