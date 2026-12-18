import { Component, OnDestroy, signal } from '@angular/core';

@Component({
  selector: 'ui-slide-in-notifications',
  standalone: true,
  templateUrl: './slide-in-notifications.component.html',
  styleUrl: './slide-in-notifications.component.scss'
})
export class SlideInNotificationsComponent implements OnDestroy {
  readonly items = signal<{id: number; message: string; leaving: boolean}[]>([]);
  private sequence = 0;
  private timers = new Map<number, ReturnType<typeof setTimeout>>();

  show(message: string, duration = 5000): number {
    const id = ++this.sequence;
    this.items.update(items => [{id, message, leaving: false}, ...items]);
    if (duration > 0) this.timers.set(id, setTimeout(() => this.dismiss(id), duration));
    return id;
  }

  dismiss(id: number): void {
    if (!this.items().some(item => item.id === id && !item.leaving)) return;
    clearTimeout(this.timers.get(id));
    this.items.update(items => items.map(item => item.id === id ? {...item, leaving: true} : item));
    this.timers.set(id, setTimeout(() => {
      this.items.update(items => items.filter(item => item.id !== id));
      this.timers.delete(id);
    }, 200));
  }

  ngOnDestroy(): void {
    this.timers.forEach(timer => clearTimeout(timer));
    this.timers.clear();
  }
}
