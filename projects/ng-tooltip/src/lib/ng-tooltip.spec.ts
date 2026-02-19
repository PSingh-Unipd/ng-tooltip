import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, TemplateRef, viewChild } from '@angular/core';
import { By } from '@angular/platform-browser';
import { OverlayContainer } from '@angular/cdk/overlay';
import { TooltipDirective } from './tooltip.directive';

// ---------------------------------------------------------------------------
// Helper host components
// ---------------------------------------------------------------------------

@Component({
  template: `<button [ngTooltip]="'Hello world'">Hover</button>`,
  imports: [TooltipDirective],
})
class StringTooltipHost {}

@Component({
  template: `
    <ng-template #tpl let-name>Hi, {{ name }}!</ng-template>
    <button [ngTooltip]="tpl" [ngTooltipContext]="{ $implicit: 'Angular' }">Hover</button>
  `,
  imports: [TooltipDirective],
})
class TemplateTooltipHost {
  tpl = viewChild.required<TemplateRef<unknown>>('tpl');
}

@Component({
  template: `<button [ngTooltip]="'Disabled'" [ngTooltipDisabled]="true">Hover</button>`,
  imports: [TooltipDirective],
})
class DisabledTooltipHost {}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('TooltipDirective', () => {
  let overlayContainer: OverlayContainer;
  let overlayContainerElement: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    overlayContainer = TestBed.inject(OverlayContainer);
    overlayContainerElement = overlayContainer.getContainerElement();
  });

  afterEach(() => overlayContainer.ngOnDestroy());

  it('shows a string tooltip on mouseenter', () => {
    const fixture: ComponentFixture<StringTooltipHost> = TestBed.createComponent(StringTooltipHost);
    fixture.detectChanges();

    const btn = fixture.debugElement.query(By.css('button')).nativeElement as HTMLElement;
    btn.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();

    expect(overlayContainerElement.textContent).toContain('Hello world');
  });

  it('hides the tooltip on mouseleave', () => {
    const fixture: ComponentFixture<StringTooltipHost> = TestBed.createComponent(StringTooltipHost);
    fixture.detectChanges();

    const btn = fixture.debugElement.query(By.css('button')).nativeElement as HTMLElement;
    btn.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    btn.dispatchEvent(new MouseEvent('mouseleave'));
    fixture.detectChanges();

    expect(overlayContainerElement.textContent?.trim()).toBe('');
  });

  it('renders a TemplateRef inside the tooltip', () => {
    const fixture: ComponentFixture<TemplateTooltipHost> = TestBed.createComponent(TemplateTooltipHost);
    fixture.detectChanges();

    const btn = fixture.debugElement.query(By.css('button')).nativeElement as HTMLElement;
    btn.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();

    expect(overlayContainerElement.textContent).toContain('Hi, Angular!');
  });

  it('does not show the tooltip when disabled', () => {
    const fixture: ComponentFixture<DisabledTooltipHost> = TestBed.createComponent(DisabledTooltipHost);
    fixture.detectChanges();

    const btn = fixture.debugElement.query(By.css('button')).nativeElement as HTMLElement;
    btn.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();

    expect(overlayContainerElement.textContent?.trim()).toBe('');
  });
});
