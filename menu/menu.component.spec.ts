import { TestBed } from '@angular/core/testing';
import { MenuComponent, workspaceMenu } from './menu.component';

describe('MenuComponent', () => {
  it('selects a child and ignores disabled items', () => {
    const fixture = TestBed.createComponent(MenuComponent);
    fixture.componentRef.setInput('items', workspaceMenu);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    root.querySelector<HTMLButtonElement>('details button')!.click();
    root.querySelector<HTMLButtonElement>('button:disabled')!.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.selected()).toBe('recent');
    expect(root.querySelector('details button')?.getAttribute('aria-pressed')).toBe('true');
  });
});
