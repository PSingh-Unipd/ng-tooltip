import { NgModule } from '@angular/core';
import { OverlayModule } from '@angular/cdk/overlay';
import { TooltipComponent } from './tooltip.component';
import { TooltipDirective } from './tooltip.directive';

/** Convenience NgModule that imports and exports `TooltipDirective` and `TooltipComponent`. */
@NgModule({
  imports: [OverlayModule, TooltipComponent, TooltipDirective],
  exports: [TooltipDirective, TooltipComponent],
})
export class TooltipModule {}
