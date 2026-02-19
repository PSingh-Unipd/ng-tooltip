import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  TemplateRef,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

/**
 * Internal component rendered inside the CDK overlay when a template tooltip is shown.
 */
@Component({
  selector: 'ng-tooltip-overlay',
  standalone: true,
  imports: [NgTemplateOutlet],
  template: `
    <div class="ng-tooltip-container" role="tooltip">
      @if (template) {
        <ng-container *ngTemplateOutlet="template; context: templateContext" />
      } @else {
        <span>{{ text }}</span>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
    }

    .ng-tooltip-container {
      background-color: rgba(0, 0, 0, 0.78);
      border-radius: 4px;
      box-sizing: border-box;
      color: #fff;
      font-family: Roboto, 'Helvetica Neue', sans-serif;
      font-size: 12px;
      max-width: 250px;
      overflow: hidden;
      padding: 6px 8px;
      word-break: normal;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TooltipOverlayComponent {
  text: string | null = null;
  template: TemplateRef<unknown> | null = null;
  templateContext: Record<string, unknown> = {};

  private readonly cdr = inject(ChangeDetectorRef);

  /** Called by the directive after changing inputs to trigger re-render. */
  markForCheck(): void {
    this.cdr.markForCheck();
  }
}
