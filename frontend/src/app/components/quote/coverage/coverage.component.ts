import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { NgClass } from '@angular/common';
import { SeoService } from '../../../services/seo.service';
import { QuoteStateService } from '../../../services/quote-state.service';
import { StepBarComponent } from '../../shared/step-bar/step-bar.component';

interface CoverageOption {
  id: string;
  label: string;
  desc: string;
  icon: string;
}

const COVERAGE_OPTIONS: CoverageOption[] = [
  { id: 'auto', label: 'Auto', desc: 'Car, truck & motorcycle', icon: '🚗' },
  { id: 'home', label: 'Homeowners', desc: 'House & property', icon: '🏠' },
  { id: 'condo', label: 'Condo', desc: 'Unit & personal property', icon: '🏢' },
  { id: 'renters', label: 'Renters', desc: 'Personal belongings', icon: '🔑' },
  { id: 'business', label: 'Business', desc: 'Commercial coverage', icon: '💼' },
  { id: 'life', label: 'Life', desc: 'Term & whole life', icon: '❤️' },
  { id: 'pet', label: 'Pet', desc: 'Cats & dogs covered', icon: '🐾' },
  { id: 'health', label: 'Health', desc: 'Medical coverage', icon: '🏥' },
];

@Component({
  standalone: true,
  selector: 'app-coverage',
  imports: [NgClass, StepBarComponent],
  templateUrl: './coverage.component.html',
  styles: []
})
export class CoverageComponent implements OnInit {
  private seo = inject(SeoService);
  private router = inject(Router);
  qs = inject(QuoteStateService);

  coverageOptions = COVERAGE_OPTIONS;
  showError = () => false;

  ngOnInit(): void {
    this.seo.updateMeta({
      title: 'Coverage Selection | SmartCover Insurance Quote',
      description: 'Select the insurance coverage types you need — auto, home, life and more.',
    });
  }

  coverageLabel(id: string): string {
    return COVERAGE_OPTIONS.find(o => o.id === id)?.label ?? id;
  }

  continue(): void {
    if (this.qs.coverages().length === 0) {
      this.showError = () => true;
      return;
    }
    this.router.navigate(['/quote/contact']);
  }
}
