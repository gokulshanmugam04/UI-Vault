import { SupportInboxComponent } from './support-inbox.component';

describe('SupportInboxComponent', () => {
  it('filters tickets and resets paging when searching', () => {
    const inbox = new SupportInboxComponent();
    expect(inbox.visible.length).toBe(4);
    inbox.choose('All open');
    expect(inbox.results.length).toBe(37);
    inbox.page=1;
    inbox.search('#4821');
    expect(inbox.page).toBe(0);
    expect(inbox.visible[0].requester).toBe('Marcus Boyle');
    inbox.search('');
    inbox.filter('Closed');
    expect(inbox.visible.every(t=>t.status==='Closed')).toBeTrue();
  });
});
