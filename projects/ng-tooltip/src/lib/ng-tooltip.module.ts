import { NgModule } from '@angular/core';
import { NgTooltipDirective } from './tooltip.directive';
import { TooltipOverlayComponent } from './tooltip-overlay.component';

/**
 * Module that bundles the ng-tooltip directive and overlay component.
 * Import this module in your AppModule or standalone component imports.
 */
@NgModule({
  imports: [NgTooltipDirective, TooltipOverlayComponent],
  exports: [NgTooltipDirective],
})
export class NgTooltipModule {}
