import { ChangeDetectionStrategy, Component, computed, input, model, output } from '@angular/core';

@Component({
  selector: 'ui-morph-progress',
  standalone: true,
  templateUrl: './morph-progress.component.html',
  styleUrl: './morph-progress.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MorphProgressComponent {
  readonly steps = input(4);
  readonly completed = model(0);
  readonly label = input('Progress');
  readonly showControls = input(true);
  readonly finished = output<void>();
  readonly count = computed(() => Number.isFinite(this.steps()) ?
    Math.max(1, Math.min(12, Math.trunc(this.steps()))) : 4);
  readonly indices = computed(() => Array.from({length: this.count()}, (_, i) => i));
  readonly value = computed(() => Number.isFinite(this.completed()) ?
    Math.max(0, Math.min(this.count(), Math.trunc(this.completed()))) : 0);

  back(): void {
    this.completed.set(Math.max(0, this.value() - 1));
  }

  advance(): void {
    const next = this.value() === this.count() ? 0 : this.value() + 1;
    this.completed.set(next);
    if (next === this.count()) this.finished.emit();
  }
}
