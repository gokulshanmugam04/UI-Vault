import { TestBed } from '@angular/core/testing';
import { SliderToggleComponent } from './slider-toggle.component';

describe('SliderToggleComponent', () => {
  it('updates the view on selection', () => {
    const fixture = TestBed.createComponent(SliderToggleComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    root.querySelectorAll('button')[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.dark()).toBeTrue();
    expect(root.querySelectorAll('button')[1].getAttribute('aria-pressed')).toBe('true');
  });
});
