import { Component, model } from '@angular/core';

@Component({
  selector: 'ui-slider-toggle',
  standalone: true,
  templateUrl: './slider-toggle.component.html',
  styleUrl: './slider-toggle.component.scss'
})
export class SliderToggleComponent {
  readonly dark = model(false);
}
