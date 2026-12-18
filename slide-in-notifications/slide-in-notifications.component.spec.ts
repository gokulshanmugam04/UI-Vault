import { fakeAsync, tick } from '@angular/core/testing';
import { SlideInNotificationsComponent } from './slide-in-notifications.component';

describe('SlideInNotificationsComponent', () => {
  it('expires timed notifications independently of persistent ones', fakeAsync(() => {
    const stack = new SlideInNotificationsComponent();
    const first = stack.show('Saved', 0);
    stack.show('Copied', 1000);
    tick(1200);
    expect(stack.items().map(item => item.id)).toEqual([first]);
    stack.dismiss(first);
    tick(200);
    expect(stack.items()).toEqual([]);
    stack.ngOnDestroy();
  }));
});
