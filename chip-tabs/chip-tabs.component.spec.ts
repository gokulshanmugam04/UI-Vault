import { TestBed } from '@angular/core/testing';
import { ChipTabsComponent } from './chip-tabs.component';

describe('ChipTabsComponent', () => {
  it('selects by click and wraps with the keyboard', () => {
    const fixture = TestBed.createComponent(ChipTabsComponent);
    fixture.detectChanges();
    const buttons: NodeListOf<HTMLButtonElement> = fixture.nativeElement.querySelectorAll('button');
    buttons[3].click();
    fixture.detectChanges();
    expect(buttons[3].getAttribute('aria-checked')).toBe('true');
    buttons[3].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    fixture.detectChanges();
    expect(fixture.componentInstance.selected()).toBe(0);
    expect(buttons[0].tabIndex).toBe(0);
  });

  it('handles empty and replacement lists', () => {
    const fixture = TestBed.createComponent(ChipTabsComponent);
    fixture.componentRef.setInput('tabs', []);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('button')).toBeNull();
    fixture.componentRef.setInput('tabs', ['One']);
    fixture.componentRef.setInput('selected', 4);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('button').tabIndex).toBe(0);
  });
});
