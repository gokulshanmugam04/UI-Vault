import { Component, ElementRef, afterRenderEffect, computed, input, model, viewChild } from '@angular/core';

@Component({
  selector: 'ui-chip-tabs',
  standalone: true,
  templateUrl: './chip-tabs.component.html',
  styleUrl: './chip-tabs.component.scss',
})
export class ChipTabsComponent {
  readonly tabs = input<readonly string[]>(['Home', 'Search', 'About', 'FAQ']);
  readonly label = input('Section');
  readonly selected = model(0);
  readonly active = computed(() => {
    const index = this.selected();
    return Number.isInteger(index) && index >= 0 && index < this.tabs().length ? index : 0;
  });
  private readonly group = viewChild.required<ElementRef<HTMLElement>>('group');

  constructor() {
    afterRenderEffect(cleanup => {
      this.tabs();
      const group = this.group().nativeElement;
      const buttons = group.querySelectorAll('button');
      const current = buttons[this.active()];
      if (!current) {
        group.style.removeProperty('--chip-width');
        return;
      }
      const place = () => {
        group.style.setProperty('--chip-left', current.offsetLeft + 'px');
        group.style.setProperty('--chip-width', current.offsetWidth + 'px');
      };
      place();
      const observer = new ResizeObserver(place);
      buttons.forEach(button => observer.observe(button));
      cleanup(() => observer.disconnect());
    });
  }

  navigate(event: KeyboardEvent, index: number) {
    const group = this.group().nativeElement;
    const count = this.tabs().length;
    const right = getComputedStyle(group).direction === 'rtl' ? -1 : 1;
    let next: number;
    switch (event.key) {
      case 'Home': next = 0; break;
      case 'End': next = count - 1; break;
      case 'ArrowLeft': next = index - right; break;
      case 'ArrowRight': next = index + right; break;
      case 'ArrowUp': next = index - 1; break;
      case 'ArrowDown': next = index + 1; break;
      default: return;
    }
    event.preventDefault();
    next = (next + count) % count;
    this.selected.set(next);
    group.querySelectorAll('button')[next].focus();
  }
}
