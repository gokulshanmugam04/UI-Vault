import { TestBed } from '@angular/core/testing';
import { ShuffleSortTableComponent } from './shuffle-sort-table.component';

describe('ShuffleSortTableComponent', () => {
  it('updates the view on selection', () => {
    const fixture = TestBed.createComponent(ShuffleSortTableComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    root.querySelectorAll('button')[1].click();
    fixture.detectChanges();
    expect(root.querySelector('tbody td:nth-child(2)')?.textContent).toBe('5');
  });
});
