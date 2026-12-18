import { Component, model } from '@angular/core';

export interface BoardCard {
  id: string;
  title: string;
  owner: string;
  progress: number;
}
export interface BoardColumn {
  title: string;
  description: string;
  cards: BoardCard[];
}

export function sampleBoard(): BoardColumn[] {
  return [
    {title:'To do',description:'Ready to start',cards:[
      {id:'01',title:'Map the onboarding flow',owner:'Asha Rao',progress:0},
      {id:'02',title:'Plan usability interviews',owner:'Jon Lee',progress:10},
      {id:'03',title:'Review pricing copy',owner:'Mia Chen',progress:0}
    ]},
    {title:'In progress',description:'Currently being worked on',cards:[
      {id:'04',title:'Build the project dashboard',owner:'Mia Chen',progress:65},
      {id:'05',title:'Refine search filters',owner:'Jon Lee',progress:40}
    ]},
    {title:'Done',description:'Completed and reviewed',cards:[
      {id:'06',title:'Publish design tokens',owner:'Asha Rao',progress:100},
      {id:'07',title:'Test keyboard navigation',owner:'Sam Patel',progress:100}
    ]}
  ];
}

// Index -1 denotes the column itself. A missing destination index appends a card.
export function moveBoard(board: BoardColumn[], from: number, index: number,
                          to: number, position?: number): BoardColumn[] {
  if (!board[from] || !board[to]) return board;
  const copy = board.slice();
  if (index === -1) {
    if (from === to) return board;
    copy.splice(to, 0, ...copy.splice(from, 1));
    return copy;
  }
  if (!board[from].cards[index]) return board;
  copy[from] = {...board[from], cards: board[from].cards.slice()};
  if (to !== from) copy[to] = {...board[to], cards: board[to].cards.slice()};
  const [card] = copy[from].cards.splice(index, 1);
  const dest = copy[to].cards;
  dest.splice(position ?? dest.length, 0, card);
  return copy;
}

@Component({
  selector: 'ui-kanban',
  standalone: true,
  templateUrl: './kanban.component.html',
  styleUrl: './kanban.component.scss'
})
export class KanbanComponent {
  readonly columns = model<BoardColumn[]>(sampleBoard());
  drag?: {from:number; index:number};
  over = -1;

  start(event: DragEvent, from: number, index: number) {
    this.drag = {from,index};
    event.dataTransfer?.setData('text/plain', this.columns()[from].cards[index]?.title ?? this.columns()[from].title);
  }
  end() { this.drag = undefined; this.over = -1; }
  hover(event: DragEvent, to: number) {
    if (this.drag) { event.preventDefault(); this.over = to; }
  }
  drop(event: DragEvent, to: number, position?: number) {
    event.preventDefault();
    event.stopPropagation();
    if (this.drag) this.move(this.drag.from, this.drag.index, to, position);
    this.end();
  }
  move(from: number, index: number, to: number, position?: number) {
    this.columns.update(board => moveBoard(board, from, index, to, position));
  }
  initials(name: string) { return name.trim().split(/s+/).map(word=>word[0]).slice(0,2).join(''); }
}
