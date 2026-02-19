import {
  ComponentRef,
  Directive,
  ElementRef,
  HostListener,
  Injector,
  OnDestroy,
  TemplateRef,
  input,
} from '@angular/core';
import {
  ConnectedPosition,
  FlexibleConnectedPositionStrategy,
  Overlay,
  OverlayRef,
} from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { TooltipComponent, TooltipContent } from './tooltip.component';

/** Preferred position for the tooltip panel relative to the host element. */
export type TooltipPosition = 'above' | 'below' | 'left' | 'right';

const POSITIONS: Record<TooltipPosition, ConnectedPosition[]> = {
  above: [
    { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -8 },
    { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top', offsetY: 8 },
  ],
  below: [
    { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top', offsetY: 8 },
    { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -8 },
  ],
  left: [
    { originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center', offsetX: -8 },
    { originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center', offsetX: 8 },
  ],
  right: [
    { originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center', offsetX: 8 },
    { originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center', offsetX: -8 },
  ],
};

/**
 * Directive that attaches a tooltip to the host element.
 *
 * **String tooltip:**
 * ```html
 * <button [ngTooltip]="'Hello world'">Hover me</button>
 * ```
 *
 * **Template tooltip:**
 * ```html
 * <ng-template #tpl let-name>Hi, {{ name }}!</ng-template>
 * <button [ngTooltip]="tpl" [ngTooltipContext]="{ $implicit: 'Angular' }">Hover me</button>
 * ```
 */
@Directive({
  selector: '[ngTooltip]',
  standalone: true,
  exportAs: 'ngTooltip',
})
export class TooltipDirective implements OnDestroy {
  /** Content to display in the tooltip (string or TemplateRef). */
  ngTooltip = input.required<TooltipContent>();

  /**
   * Context object forwarded to the template when `ngTooltip` is a `TemplateRef`.
   * Has no effect for plain-string tooltips.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ngTooltipContext = input<Record<string, any>>({});

  /** Preferred position of the tooltip relative to the host element. Defaults to `'above'`. */
  ngTooltipPosition = input<TooltipPosition>('above');

  /** When `true` the tooltip will not be shown. */
  ngTooltipDisabled = input(false);

  private _overlayRef: OverlayRef | null = null;
  private _tooltipRef: ComponentRef<TooltipComponent> | null = null;

  constructor(
    private readonly _overlay: Overlay,
    private readonly _elementRef: ElementRef<HTMLElement>,
    private readonly _injector: Injector,
  ) {}

  @HostListener('mouseenter')
  @HostListener('focusin')
  show(): void {
    if (this.ngTooltipDisabled() || this._overlayRef?.hasAttached()) {
      return;
    }

    const positionStrategy = this._buildPositionStrategy();
    this._overlayRef = this._overlay.create({ positionStrategy, scrollStrategy: this._overlay.scrollStrategies.reposition() });

    const portal = new ComponentPortal(TooltipComponent, null, this._injector);
    this._tooltipRef = this._overlayRef.attach(portal);
    this._tooltipRef.setInput('content', this.ngTooltip());
    this._tooltipRef.setInput('context', this.ngTooltipContext());
  }

  @HostListener('mouseleave')
  @HostListener('focusout')
  hide(): void {
    this._detach();
  }

  ngOnDestroy(): void {
    this._detach();
    this._overlayRef?.dispose();
  }

  private _buildPositionStrategy(): FlexibleConnectedPositionStrategy {
    const positions = POSITIONS[this.ngTooltipPosition()] ?? POSITIONS['above'];
    return this._overlay
      .position()
      .flexibleConnectedTo(this._elementRef)
      .withPositions(positions)
      .withPush(false);
  }

  private _detach(): void {
    if (this._overlayRef?.hasAttached()) {
      this._overlayRef.detach();
    }
    this._tooltipRef = null;
  }
}
