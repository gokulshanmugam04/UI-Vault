import { Component, computed, ElementRef, inject, input, signal } from '@angular/core';

export interface TeamMember {
  name: string;
  email: string;
  rank: number;
  max: number;
  status: 'online' | 'pending' | 'offline';
}
type Column = 'name' | 'rank' | 'max' | 'status';
const sample: TeamMember[] = [
  {
    "name": "Maya Patel",
    "email": "maya.patel@example.com",
    "rank": 1,
    "max": 12,
    "status": "online"
  },
  {
    "name": "Leo Chen",
    "email": "leo.chen@example.com",
    "rank": 2,
    "max": 41,
    "status": "online"
  },
  {
    "name": "Nora Ali",
    "email": "nora.ali@example.com",
    "rank": 3,
    "max": 9,
    "status": "offline"
  },
  {
    "name": "Theo Evans",
    "email": "theo.evans@example.com",
    "rank": 4,
    "max": 1,
    "status": "online"
  },
  {
    "name": "Iris Torres",
    "email": "iris.torres@example.com",
    "rank": 5,
    "max": 87,
    "status": "pending"
  }
];

@Component({
  selector: 'ui-shuffle-sort-table',
  standalone: true,
  templateUrl: './shuffle-sort-table.component.html',
  styleUrl: './shuffle-sort-table.component.scss'
})
export class ShuffleSortTableComponent {
  readonly members = input<readonly TeamMember[]>(sample);
  readonly columns: {key: Column; label: string}[] = [
    {key:'name', label:'Team Member'}, {key:'rank', label:'Rank'},
    {key:'max', label:'Max Rank'}, {key:'status', label:'Status'}
  ];
  readonly key = signal<Column>('rank');
  readonly direction = signal(1);
  readonly rows = computed(() => {
    const key = this.key(), sign = this.direction();
    return [...this.members()].sort((a,b) => sign * (typeof a[key] === 'number'
      ? Number(a[key]) - Number(b[key]) : String(a[key]).localeCompare(String(b[key]))));
  });
  private host = inject<ElementRef<HTMLElement>>(ElementRef);

  sort(key: Column): void {
    const rows = Array.from(this.host.nativeElement.querySelectorAll('tbody tr'));
    const before = rows.map(row => row.getBoundingClientRect().top);
    this.direction.set(key === this.key() ? -this.direction() : 1);
    this.key.set(key);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    requestAnimationFrame(() => rows.forEach((row,i) => {
      if (!row.isConnected) return;
      row.getAnimations().forEach(animation => animation.cancel());
      const delta = before[i] - row.getBoundingClientRect().top;
      if (delta) row.animate([{transform:'translateY('+delta+'px)'},{transform:'none'}],
        {duration:420, easing:'cubic-bezier(.2,.8,.25,1)'});
    }));
  }
}
