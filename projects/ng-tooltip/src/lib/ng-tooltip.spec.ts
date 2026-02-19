import { Component, TemplateRef, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { OverlayContainer } from '@angular/cdk/overlay';
import { NgTooltipDirective } from './tooltip.directive';
import { NgTooltipModule } from './ng-tooltip.module';

@Component({
  standalone: true,
  imports: [NgTooltipModule],
  template: `
    <button id="text-host" [ngTooltip]="'Hello Tooltip'">Text</button>
    <ng-template #tpl>
      <strong id="tpl-content">Template content</strong>
    </ng-template>
    <button id="tpl-host" [ngTooltip]="tpl">Template</button>
    <button id="disabled-host" [ngTooltip]="'Should not show'" [tooltipDisabled]="true">
      Disabled
    </button>
  `,
})
class TestHostComponent {
  @ViewChild('tpl') tpl!: TemplateRef<unknown>;
}

describe('NgTooltipDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let overlayContainer: OverlayContainer;
  let overlayContainerEl: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    overlayContainer = TestBed.inject(OverlayContainer);
    overlayContainerEl = overlayContainer.getContainerElement();

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    overlayContainer.ngOnDestroy();
  });

  it('should attach directive to host element', () => {
    const dir = fixture.debugElement
      .query(By.css('#text-host'))
      .injector.get(NgTooltipDirective);
    expect(dir).toBeTruthy();
  });

  it('should show text tooltip on mouseenter', async () => {
    const btn = fixture.debugElement.query(By.css('#text-host')).nativeElement as HTMLElement;
    btn.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    await fixture.whenStable();

    const container = overlayContainerEl.querySelector('.ng-tooltip-container');
    expect(container).toBeTruthy();
    expect(container!.textContent?.trim()).toBe('Hello Tooltip');
  });

  it('should hide tooltip on mouseleave', async () => {
    const btn = fixture.debugElement.query(By.css('#text-host')).nativeElement as HTMLElement;
    btn.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    await fixture.whenStable();

    btn.dispatchEvent(new MouseEvent('mouseleave'));
    fixture.detectChanges();
    await fixture.whenStable();

    const container = overlayContainerEl.querySelector('.ng-tooltip-container');
    expect(container).toBeFalsy();
  });

  it('should render template content in the tooltip', async () => {
    const btn = fixture.debugElement.query(By.css('#tpl-host')).nativeElement as HTMLElement;
    btn.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    await fixture.whenStable();

    const tplContent = overlayContainerEl.querySelector('#tpl-content');
    expect(tplContent).toBeTruthy();
    expect(tplContent!.textContent?.trim()).toBe('Template content');
  });

  it('should not show tooltip when disabled', async () => {
    const btn = fixture.debugElement
      .query(By.css('#disabled-host'))
      .nativeElement as HTMLElement;
    btn.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    await fixture.whenStable();

    const container = overlayContainerEl.querySelector('.ng-tooltip-container');
    expect(container).toBeFalsy();
  });

  it('should show tooltip on focusin and hide on focusout', async () => {
    const btn = fixture.debugElement.query(By.css('#text-host')).nativeElement as HTMLElement;
    btn.dispatchEvent(new FocusEvent('focusin'));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(overlayContainerEl.querySelector('.ng-tooltip-container')).toBeTruthy();

    btn.dispatchEvent(new FocusEvent('focusout'));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(overlayContainerEl.querySelector('.ng-tooltip-container')).toBeFalsy();
  });
});
