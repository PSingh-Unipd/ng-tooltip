import {
  Directive,
  ElementRef,
  HostListener,
  inject,
  Input,
  OnDestroy,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';
import {
  ConnectedPosition,
  FlexibleConnectedPositionStrategy,
  Overlay,
  OverlayRef,
} from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';

import { TooltipOverlayComponent } from './tooltip-overlay.component';

export type TooltipPosition = 'above' | 'below' | 'left' | 'right';

const POSITION_MAP: Record<TooltipPosition, ConnectedPosition[]> = {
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
 * Directive that attaches a rich tooltip (text or template) to the host element.
 *
 * @example
 * <!-- Plain text -->
 * <button [ngTooltip]="'Hello!'">Hover me</button>
 *
 * <!-- Template reference -->
 * <ng-template #tpl><b>Rich</b> content</ng-template>
 * <button [ngTooltip]="tpl">Hover me</button>
 *
 * <!-- Template with context -->
 * <ng-template #tpl let-name>Hello {{ name }}</ng-template>
 * <button [ngTooltip]="tpl" [tooltipContext]="{ $implicit: 'World' }">Hover me</button>
 */
@Directive({
  selector: '[ngTooltip]',
  standalone: true,
  exportAs: 'ngTooltip',
})
export class NgTooltipDirective implements OnDestroy {
  /** Content to display: a plain string or a TemplateRef. */
  @Input('ngTooltip') content: string | TemplateRef<unknown> = '';

  /** Context object passed to the template (only used when content is a TemplateRef). */
  @Input() tooltipContext: Record<string, unknown> = {};

  /** Preferred position of the tooltip relative to the host element. */
  @Input() tooltipPosition: TooltipPosition = 'below';

  /** When true, the tooltip will not be shown. */
  @Input() tooltipDisabled = false;

  private readonly overlay = inject(Overlay);
  private readonly elementRef = inject(ElementRef);
  private readonly viewContainerRef = inject(ViewContainerRef);

  private overlayRef: OverlayRef | null = null;
  private tooltipInstance: TooltipOverlayComponent | null = null;

  @HostListener('mouseenter')
  @HostListener('focusin')
  show(): void {
    if (this.tooltipDisabled || this.overlayRef?.hasAttached()) {
      return;
    }
    this.attach();
  }

  @HostListener('mouseleave')
  @HostListener('focusout')
  hide(): void {
    this.detach();
  }

  ngOnDestroy(): void {
    this.detach();
    this.overlayRef?.dispose();
    this.overlayRef = null;
  }

  private attach(): void {
    const positionStrategy = this.buildPositionStrategy();
    this.overlayRef = this.overlay.create({
      positionStrategy,
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
      hasBackdrop: false,
    });

    const portal = new ComponentPortal(TooltipOverlayComponent, this.viewContainerRef);
    const componentRef = this.overlayRef.attach(portal);
    this.tooltipInstance = componentRef.instance;
    this.applyContent();
  }

  private detach(): void {
    this.overlayRef?.detach();
    this.tooltipInstance = null;
  }

  private applyContent(): void {
    if (!this.tooltipInstance) {
      return;
    }
    if (this.content instanceof TemplateRef) {
      this.tooltipInstance.template = this.content;
      this.tooltipInstance.templateContext = this.tooltipContext;
      this.tooltipInstance.text = null;
    } else {
      this.tooltipInstance.text = this.content;
      this.tooltipInstance.template = null;
    }
    this.tooltipInstance.markForCheck();
  }

  private buildPositionStrategy(): FlexibleConnectedPositionStrategy {
    const positions = POSITION_MAP[this.tooltipPosition] ?? POSITION_MAP['below'];
    return this.overlay
      .position()
      .flexibleConnectedTo(this.elementRef)
      .withPositions(positions)
      .withFlexibleDimensions(false)
      .withPush(true);
  }
}
