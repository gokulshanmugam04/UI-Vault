import { Component, input, model } from '@angular/core';

export interface MenuItem {
  id: string;
  label: string;
  icon?: string; // SVG path in a 24 by 24 viewBox
  badge?: string;
  disabled?: boolean;
  children?: MenuItem[];
}

export const basicMenu: MenuItem[] = [
  {id:'one', label:'Item 1'},
  {id:'two', label:'Item 2'},
  {id:'three', label:'Item 3'}
];

export const workspaceMenu: MenuItem[] = [
  {id:'home',label:'Home',icon:'M3 10 12 3l9 7v11h-6v-7H9v7H3Z'},
  {id:'inbox',label:'Inbox',badge:'12',icon:'M3 5h18v14H3z M3 6l9 7 9-7'},
  {id:'projects',label:'Projects',icon:'M3 5h7l2 3h9v12H3Z',children:[
    {id:'recent',label:'Recent'},
    {id:'starred',label:'Starred',badge:'3'},
    {id:'archive',label:'Archive'}
  ]},
  {id:'team',label:'Team',disabled:true,icon:'M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0M5 20a7 6 0 0 1 14 0Z'}
];

@Component({
  selector: 'ui-menu',
  standalone: true,
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss'
})
export class MenuComponent {
  readonly items = input<readonly MenuItem[]>(basicMenu);
  readonly layout = input<'vertical'|'horizontal'|'responsive'>('vertical');
  readonly size = input<'xs'|'sm'|'md'|'lg'|'xl'>('md');
  readonly label = input('Menu');
  readonly dark = input(false);
  readonly selected = model('');
}
