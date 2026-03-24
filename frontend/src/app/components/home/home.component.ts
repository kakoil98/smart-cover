import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';
import { LeadService } from '../../services/lead.service';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [FormsModule, RouterLink],
  templateUrl: './home.component.html',
  styles: []
})
export class HomeComponent implements OnInit {
  private seo = inject(SeoService);
  private leadService = inject(LeadService);

  phone = signal('');
  email = signal('');
  interest = signal('auto');
  loading = signal(false);
  submitted = signal(false);
  errorMsg = signal('');

  canSubmit = computed(() =>
    this.phone().trim() !== '' &&
    this.email().trim() !== ''
  );

  heroStats = [
    {title: '10,000+', desc: 'Families Trust Us', icon: ''},
    {title: '5-Star Rated', desc: 'Licensed Agents', icon: ''},
    {title: 'NJ, PA & NY', desc: 'Licensed & Local', icon: ''}
  ]

  products = ['Auto', 'Homeowners', 'Condo', 'Renters', 'Business', 'Life', 'Pet'];

  whyCards = [
    {
      title: 'Expert Coverage Analysis',
      desc: "We dive deep into State Farm’s comprehensive lineup to build a custom protection plan that fits your family's budget and timeline.",
      icon: ``
    },
    {
      title: 'Real Support, Locally Based',
      desc: "No 1-800 numbers or chatbots. Work directly with a licensed Closter professional who knows NJ coverage requirements and your neighborhood.",
      icon: ``
    },
    {
      title: 'Maximize Your Savings',
      desc: 'Unlock significant discounts by bundling your auto, home, and life policies. It’s the simplest way to lower your premiums while keeping your coverage in one place.',
      icon: ``
    }
  ];

  stats = [
    { value: '10,000+', label: 'Families Protected' },
    { value: '$600', label: 'Avg. Annual Savings' },
    { value: '4.9/5', label: 'Customer Rating' },
    { value: '9', label: 'Insurance Products Offered' },
  ];

  ngOnInit(): void {
    this.seo.updateMeta({
      title: 'SmartCover Insurance | Local State Farm Agent | North NJ',
      description: 'Get personalized insurance quotes for auto, home, life, and business coverage in NJ. Your trusted State Farm agent serving Closter and North Jersey.',
    });
  }

  submitForm(): void {
    if (!this.canSubmit() || this.loading()) return;
    this.loading.set(true);
    this.errorMsg.set('');

    this.leadService.submitLead({
      firstName: '',
      lastName: '',
      email: this.email(),
      phone: this.phone(),
      zipCode: '',
      coverages: [this.interest()],
    }).subscribe({
      next: () => {
        this.loading.set(false);
        this.submitted.set(true);
      },
      error: () => {
        this.loading.set(false);
        this.errorMsg.set('Something went wrong. Please try again.');
      },
    });
  }
}
