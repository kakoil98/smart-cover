import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SeoService } from '../../../services/seo.service';
import { QuoteStateService } from '../../../services/quote-state.service';
import { StepBarComponent } from '../../shared/step-bar/step-bar.component';

const US_STATES = ['AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY'];

@Component({
  standalone: true,
  selector: 'app-about-you',
  imports: [FormsModule, StepBarComponent],
  templateUrl: './about-you.component.html',
  styles: []
})
export class AboutYouComponent implements OnInit {
  private seo = inject(SeoService);
  private router = inject(Router);
  qs = inject(QuoteStateService);

  states = US_STATES;
  showError = signal(false);

  ngOnInit(): void {
    this.seo.updateMeta({
      title: 'About You | SmartCover Insurance Quote',
      description: 'Tell us about yourself to get a personalized insurance quote in New Jersey.',
    });
  }

  continue(): void {
    if (!this.qs.firstName().trim() || !this.qs.lastName().trim() || !this.qs.zipCode().trim()) {
      this.showError.set(true);
      return;
    }
    this.router.navigate(['/quote/coverage']);
  }
}
