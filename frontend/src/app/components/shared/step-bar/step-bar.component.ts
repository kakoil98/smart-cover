import { Component, input } from '@angular/core';
import { NgClass } from '@angular/common';

const STEPS = [
  { num: 1, label: 'About You' },
  { num: 2, label: 'Coverage' },
  { num: 3, label: 'Almost Done' },
  { num: 4, label: 'Thank You' },
];

@Component({
  standalone: true,
  selector: 'app-step-bar',
  imports: [NgClass],
  templateUrl: './step-bar.component.html',
  styles: []
})
export class StepBarComponent {
  activeStep = input.required<number>();
  steps = STEPS;
}
