import { Component, Input } from '@angular/core';

export interface Ticket {
  id: number;
  title: string;
  requester: string;
  status: 'Open' | 'Pending' | 'Closed';
  priority: 'High' | 'Low';
  updated: string;
  tag: 'Billing' | 'Bug' | 'Onboarding';
  owner: 'mine' | 'other' | 'unassigned';
}

const examples: Ticket[] = [
  {id:4821,title:"Can't export invoices as CSV",requester:'Marcus Boyle',status:'Open',priority:'High',updated:'12 minutes ago',tag:'Billing',owner:'mine'},
  {id:4819,title:'Team seats not syncing after upgrade',requester:'Priya Natarajan',status:'Open',priority:'High',updated:'41 minutes ago',tag:'Bug',owner:'mine'},
  {id:4812,title:'Question about annual billing discount',requester:'Owen Baptiste',status:'Pending',priority:'Low',updated:'3 hours ago',tag:'Billing',owner:'mine'},
  {id:4790,title:'Feature request: dark mode for reports',requester:'Freya Lindqvist',status:'Pending',priority:'Low',updated:'1 day ago',tag:'Onboarding',owner:'mine'}
];
const subjects = ['Update billing address','Dashboard fails to load','Invite a new teammate','Request a receipt','Search results missing','Set up a workspace'];
const people = ['Asha Rao','Noah Liu','Mia Jones','Ravi Shah','Ivy Park','Ben Diaz','Lily Chen'];
for (let i=0; i<37; i++) {
  examples.push({
    id:4789-i, title:subjects[i%6], requester:people[i%7],
    status:i>=33?'Closed':i%4===0?'Pending':'Open', priority:i%3===1?'High':'Low',
    updated:(2+Math.floor(i/3))+' days ago', tag:i%3===0?'Billing':i%3===1?'Bug':'Onboarding',
    owner:i<11?'unassigned':i===33?'mine':'other'
  });
}

@Component({
  selector:'ui-support-inbox',
  standalone:true,
  templateUrl:'./support-inbox.component.html',
  styleUrl:'./support-inbox.component.scss'
})
export class SupportInboxComponent {
  @Input() dark = false;
  @Input() set tickets(value: readonly Ticket[]) { this.data = value; this.page = 0; }
  data: readonly Ticket[] = examples;
  queues = ['My tickets','Unassigned','All open','Closed'];
  tags = ['Billing','Bug','Onboarding'];
  filters = ['All','Open','Pending','Closed'];
  queue = 'My tickets';
  status = 'All';
  query = '';
  page = 0;
  size = 4;

  choose(queue: string) {
    this.queue = queue;
    this.status = queue==='Closed'?'Closed':'All';
    this.page = 0;
  }
  filter(status: string) {
    if (this.queue==='Closed' && status!=='Closed') this.queue='All open';
    if (this.queue==='All open' && status==='Closed') this.queue='Closed';
    this.status = status;
    this.page = 0;
  }
  search(text: string) { this.query = text; this.page = 0; }
  matches(t: Ticket, queue: string) {
    if (queue==='Closed') return t.status==='Closed';
    if (queue==='All open') return t.status!=='Closed';
    if (queue==='My tickets') return t.owner==='mine';
    if (queue==='Unassigned') return t.owner==='unassigned';
    return t.tag===queue;
  }
  count(queue: string) {
    return this.data.filter(t=>this.matches(t,queue) && t.status!=='Closed').length;
  }
  get results() {
    const term = this.query.trim().toLowerCase();
    return this.data.filter(t=>this.matches(t,this.queue)
      && (this.status==='All'?t.status!=='Closed':t.status===this.status)
      && [t.title,t.requester,'#'+t.id].join(' ').toLowerCase().includes(term));
  }
  get visible() { return this.results.slice(this.page*this.size,(this.page+1)*this.size); }
  get summary() {
    const total = this.results.length;
    if (!total) return 'No matching tickets';
    if (this.queue==='My tickets' && this.status==='All' && !this.query && total<=this.size)
      return 'Showing '+total+' of '+this.count('All open')+' open tickets';
    return 'Showing '+(this.page*this.size+1)+'–'+Math.min((this.page+1)*this.size,total)+' of '+total+' tickets';
  }
}
