import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  input,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

/** Content that can be rendered inside the tooltip: a plain string or an Angular template. */
export type TooltipContent = string | TemplateRef<unknown>;

@Component({
  selector: 'ng-tooltip',
  standalone: true,
  imports: [NgTemplateOutlet],
  template: `
    @if (isTemplate()) {
      <ng-container *ngTemplateOutlet="asTemplate(); context: context()" />
    } @else {
      <span class="ng-tooltip-text">{{ content() }}</span>
    }
  `,
  styles: `
    :host {
      display: block;
      background: rgba(97, 97, 97, 0.9);
      color: #fff;
      border-radius: 4px;
      padding: 6px 8px;
      font-size: 12px;
      max-width: 250px;
      word-break: break-word;
      pointer-events: none;
    }

    .ng-tooltip-text {
      white-space: pre-line;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TooltipComponent {
  /** Content to display – either a plain string or a TemplateRef. */
  content = input.required<TooltipContent>();

  /**
   * Optional context object passed to the template when `content` is a `TemplateRef`.
   * Ignored for plain-string content.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  context = input<Record<string, any>>({});

  /** Returns true when content is a TemplateRef. */
  isTemplate(): boolean {
    return this.content() instanceof TemplateRef;
  }

  /** Casts content to TemplateRef for use in *ngTemplateOutlet. */
  asTemplate(): TemplateRef<unknown> {
    return this.content() as TemplateRef<unknown>;
  }
}
