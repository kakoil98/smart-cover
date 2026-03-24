import { Component, OnInit, inject } from '@angular/core';
import { SeoService } from '../../../services/seo.service';
import { QuoteStateService } from '../../../services/quote-state.service';
import { StepBarComponent } from '../../shared/step-bar/step-bar.component';

const COVERAGE_LABELS: Record<string, string> = {
  auto: 'Auto', home: 'Homeowners', condo: 'Condo',
  renters: 'Renters', business: 'Business', life: 'Life',
  pet: 'Pet', health: 'Health',
};

@Component({
  standalone: true,
  selector: 'app-thank-you',
  imports: [StepBarComponent],
  templateUrl: './thank-you.component.html',
  styles: []
})
export class ThankYouComponent implements OnInit {
  private seo = inject(SeoService);
  qs = inject(QuoteStateService);

  nextSteps = [
    {
      num: 1,
      title: 'Your Agent Reaches Out',
      desc: 'A licensed local agent will contact you by phone to introduce themselves, discuss your insurance needs, and gather any additional details.',
      icon: `<svg width="24" height="24" fill="none" stroke="#E8231F" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.82 19a19.5 19.5 0 0 1-5-5 19.79 19.79 0 0 1-2.93-8.7A2 2 0 0 1 5.89 3h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L10 10.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 24 18"/></svg>`
    },
    {
      num: 2,
      title: 'Personalized Consultation',
      desc: 'Together, you and your agent will review your specific coverage requirements, explore options that fit your lifestyle and budget, and identify savings opportunities.',
      icon: `<svg width="24" height="24" fill="none" stroke="#E8231F" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
    },
    {
      num: 3,
      title: 'Receive Your Custom Quote',
      desc: 'After your consultation, your agent will prepare a personalized quote tailored to your exact needs — absolutely no obligation to purchase.',
      icon: `<svg width="24" height="24" fill="none" stroke="#E8231F" stroke-width="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`
    },
  ];

  get selectedCoverages(): string {
    const labels = this.qs.coverages().map(c => COVERAGE_LABELS[c] ?? c);
    return labels.length > 0 ? labels.join(', ') : '—';
  }

  ngOnInit(): void {
    this.seo.updateMeta({
      title: 'Quote Submitted | SmartCover Insurance',
      description: 'Your insurance quote request has been submitted. A licensed NJ agent will contact you within 24 hours.',
    });
  }
}
