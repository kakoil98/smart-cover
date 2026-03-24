import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NgClass } from '@angular/common';
import { SeoService } from '../../../services/seo.service';
import { QuoteStateService } from '../../../services/quote-state.service';
import { LeadService } from '../../../services/lead.service';
import { StepBarComponent } from '../../shared/step-bar/step-bar.component';

const COVERAGE_LABELS: Record<string, string> = {
  auto: 'Auto', home: 'Homeowners', condo: 'Condo',
  renters: 'Renters', business: 'Business', life: 'Life',
  pet: 'Pet', health: 'Health',
};

@Component({
  standalone: true,
  selector: 'app-contact',
  imports: [FormsModule, NgClass, StepBarComponent],
  templateUrl: './contact.component.html',
  styles: []
})
export class ContactComponent implements OnInit {
  private seo = inject(SeoService);
  private router = inject(Router);
  private leadService = inject(LeadService);
  qs = inject(QuoteStateService);

  consent = signal(false);
  loading = signal(false);
  errorMsg = signal('');

  contactMethods = [
    { value: 'phone' as const, label: 'Phone', icon: '<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.82 19a19.5 19.5 0 0 1-5-5 19.79 19.79 0 0 1-2.93-8.7A2 2 0 0 1 5.89 3h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L10 10.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 24 18"/></svg>' },
    { value: 'email' as const, label: 'Email', icon: '<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>' },
    { value: 'text' as const, label: 'Text', icon: '<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' },
  ];

  timeMethods = [
    { value: 'morning' as const, label: 'Morning (8–12pm)' },
    { value: 'afternoon' as const, label: 'Afternoon (12–5pm)' },
    { value: 'evening' as const, label: 'Evening (5–8pm)' },
  ];

  ngOnInit(): void {
    this.seo.updateMeta({
      title: 'Contact Info | SmartCover Insurance Quote',
      description: 'Almost done! Tell us how to reach you for your personalized insurance quote.',
    });
  }

  covLabel(id: string): string {
    return COVERAGE_LABELS[id] ?? id;
  }

  submit(): void {
    if (!this.qs.email().trim() || !this.qs.phone().trim()) {
      this.errorMsg.set('Please provide your email and phone number.');
      return;
    }
    if (!this.consent()) {
      this.errorMsg.set('Please agree to the terms to continue.');
      return;
    }
    this.loading.set(true);
    this.errorMsg.set('');

    this.leadService.submitLead({
      firstName: this.qs.firstName(),
      lastName: this.qs.lastName(),
      email: this.qs.email(),
      phone: this.qs.phone(),
      zipCode: this.qs.zipCode(),
      dateOfBirth: this.qs.dateOfBirth(),
      state: this.qs.state(),
      maritalStatus: this.qs.maritalStatus(),
      coverages: this.qs.coverages(),
      contactMethod: this.qs.contactMethod(),
      bestTime: this.qs.bestTime(),
    }).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/quote/thank-you']);
      },
      error: () => {
        this.loading.set(false);
        this.errorMsg.set('Something went wrong. Please try again.');
      },
    });
  }
}
