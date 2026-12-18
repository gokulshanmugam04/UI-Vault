import { TestBed } from '@angular/core/testing';
import { MorphProgressComponent } from './morph-progress.component';

describe('MorphProgressComponent', () => {
  function setup() {
    const f = TestBed.createComponent(MorphProgressComponent);
    f.detectChanges();
    return f;
  }
  it('advances, completes once and resets', () => {
    const f = setup();
    const done = jasmine.createSpy('finished');
    f.componentInstance.finished.subscribe(done);
    const next = f.nativeElement.querySelector('button:last-child');
    for (let i = 0; i < 4; i++) { next.click(); f.detectChanges(); }
    expect(f.nativeElement.querySelectorAll('.mp-dot.done').length).toBe(4);
    expect(done).toHaveBeenCalledTimes(1);
    next.click();
    f.detectChanges();
    expect(f.nativeElement.querySelector('[role=progressbar]').getAttribute('aria-valuenow')).toBe('0');
  });
  it('clamps external progress and allows going back', () => {
    const f = setup();
    f.componentRef.setInput('steps', 3);
    f.componentRef.setInput('completed', 8);
    f.detectChanges();
    expect(f.componentInstance.value()).toBe(3);
    f.nativeElement.querySelector('button').click();
    expect(f.componentInstance.completed()).toBe(2);
  });
  it('supports host-controlled navigation', () => {
    const f = setup();
    f.componentRef.setInput('showControls', false);
    f.detectChanges();
    expect(f.nativeElement.querySelector('button')).toBeNull();
  });
});
